import { useMemo, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { ridgelineData, tankLevelData } from '../mockData'
import { ACCENT } from '../theme'

const ROW_SCALE = 1.45

const RIDGE_PALETTE = [
  { line: '#d1fae5', fill: 'rgba(209,250,229,0.55)' },
  { line: '#a7f3d0', fill: 'rgba(167,243,208,0.60)' },
  { line: '#6ee7b7', fill: 'rgba(110,231,183,0.63)' },
  { line: '#34d399', fill: 'rgba(52,211,153,0.65)' },
  { line: '#10b981', fill: 'rgba(16,185,129,0.67)' },
  { line: '#059669', fill: 'rgba(5,150,105,0.68)' },
  { line: '#047857', fill: 'rgba(4,120,87,0.69)' },
  { line: '#065f46', fill: 'rgba(6,95,70,0.70)' },
  { line: '#064e3b', fill: 'rgba(6,78,59,0.71)' },
  { line: '#047857', fill: 'rgba(4,120,87,0.65)' },
  { line: '#059669', fill: 'rgba(5,150,105,0.63)' },
  { line: '#10b981', fill: 'rgba(16,185,129,0.61)' },
  { line: '#34d399', fill: 'rgba(52,211,153,0.59)' },
  { line: '#6ee7b7', fill: 'rgba(110,231,183,0.57)' },
  { line: '#a7f3d0', fill: 'rgba(167,243,208,0.54)' },
  { line: '#99f6e4', fill: 'rgba(153,246,228,0.52)' },
  { line: '#5eead4', fill: 'rgba(94,234,212,0.50)' },
]

export default function GraphSection({ tank }) {
  const [mode, setMode] = useState('normal')
  const [domain, setDomain] = useState('7D')

  const highSet = tank ? +(tank.height * 0.85).toFixed(2) : 52
  const lowSet  = tank ? +(tank.height * 0.65).toFixed(2) : 35
  const yMax    = tank ? Math.ceil(tank.height * 1.08) : 60
  const yMin    = tank ? Math.floor(tank.height * 0.4) : 30

  const displayData = useMemo(() => {
    if (domain === '1D') return tankLevelData.slice(-24)
    if (domain === '7D') return tankLevelData
    const extended = [...tankLevelData]
    while (extended.length < 720) {
      extended.push(...tankLevelData.slice(0, Math.min(24, 720 - extended.length)))
    }
    return extended.slice(0, 720)
  }, [domain])

  const normalOption = useMemo(() => {
    const times  = displayData.map((d) => d.time)
    const values = displayData.map((d) => d.value)
    const labelInterval = domain === '1D' ? 5 : domain === '7D' ? 23 : 119
    return {
      backgroundColor: 'transparent',
      animationDuration: 450,
      grid: { top: 28, right: 24, bottom: 36, left: 54 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#ffffff',
        borderColor: ACCENT,
        borderWidth: 1,
        textStyle: { color: '#1e293b', fontSize: 12 },
        axisPointer: { type: 'line', lineStyle: { color: 'rgba(5,150,105,.4)', type: 'dashed' } },
        formatter: (params) => {
          const pt = params?.[0]; if (!pt) return ''
          return `<div style="padding:2px 4px"><div style="color:#94a3b8;margin-bottom:3px">${pt.axisValue}</div><div>Level: <strong style="color:${ACCENT}">${typeof pt.value === 'number' ? pt.value.toFixed(2) : pt.value} ft</strong></div></div>`
        },
      },
      xAxis: {
        type: 'category', data: times, boundaryGap: false,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisTick: { show: false },
        axisLabel: { color: '#94a3b8', fontSize: 11, interval: labelInterval, formatter: (val) => val.split(' ')[0] },
        splitLine: { show: true, interval: labelInterval, lineStyle: { color: '#f1f5f9', type: 'dashed' } },
      },
      yAxis: {
        type: 'value', min: yMin, max: yMax,
        axisLine: { show: false }, axisTick: { show: false },
        axisLabel: { color: '#94a3b8', fontSize: 11, formatter: '{value} ft' },
        splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } },
      },
      series: [{
        name: 'Tank Level', type: 'line', smooth: 0.35, showSymbol: false, data: values,
        lineStyle: { color: ACCENT, width: 2 },
        itemStyle: { color: ACCENT },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: ACCENT + '22' }, { offset: 1, color: ACCENT + '00' }] } },
        markLine: {
          silent: true, symbol: 'none',
          label: { fontSize: 10, fontFamily: 'JetBrains Mono, Consolas, monospace' },
          data: [
            { yAxis: highSet, lineStyle: { color: 'rgba(220,38,38,.4)', type: 'dashed' }, label: { formatter: `HIGH ${highSet} ft`, color: '#dc2626' } },
            { yAxis: lowSet,  lineStyle: { color: ACCENT + '66', type: 'dashed' }, label: { formatter: `LOW ${lowSet} ft`,  color: ACCENT } },
          ],
        },
      }],
    }
  }, [displayData, yMin, yMax, highSet, lowSet, domain])

  const ridgelineOption = useMemo(() => {
    const totalDays = ridgelineData.length
    return {
      backgroundColor: 'transparent', animationDuration: 450,
      grid: { top: 18, right: 24, bottom: 36, left: 82 },
      tooltip: {
        trigger: 'item',
        backgroundColor: '#ffffff', borderColor: ACCENT, borderWidth: 1,
        textStyle: { color: '#1e293b', fontSize: 12 },
        formatter: (params) => {
          const [hr,, rawFt, date] = params.data
          return `<div style="padding:2px 4px"><div style="color:#94a3b8;margin-bottom:3px">${date} @ ${String(hr).padStart(2,'0')}:00</div><div>Level: <strong style="color:${ACCENT}">${Number(rawFt).toFixed(2)} ft</strong></div></div>`
        },
      },
      xAxis: {
        type: 'category',
        data: Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2,'0')}:00`),
        boundaryGap: false,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisTick: { show: false },
        axisLabel: { color: '#94a3b8', fontSize: 11, interval: 3 },
        splitLine: { show: true, interval: 3, lineStyle: { color: 'rgba(241,245,249,.8)' } },
      },
      yAxis: {
        type: 'value', min: 0, max: totalDays + 0.6, interval: 1,
        axisLine: { show: false }, axisTick: { show: false },
        axisLabel: {
          color: '#94a3b8', fontSize: 10,
          formatter: (val) => { const i = totalDays - 1 - val; return ridgelineData[i] ? ridgelineData[i].date : '' },
        },
        splitLine: { lineStyle: { color: 'rgba(241,245,249,.5)' } },
      },
      series: ridgelineData.map((dayObj, idx) => {
        const yOffset = totalDays - 1 - idx
        const palette = RIDGE_PALETTE[idx % RIDGE_PALETTE.length]
        const data = dayObj.values.map((val, hr) => {
          const norm = ((val - 35) / 17) * ROW_SCALE
          return [hr, Number((yOffset + norm).toFixed(3)), val, dayObj.date]
        })
        return {
          name: dayObj.date, type: 'line', smooth: 0.38, showSymbol: false,
          z: idx + 2, encode: { x: 0, y: 1 }, data,
          lineStyle: { color: palette.line, width: idx === totalDays - 1 ? 2 : 1.4 },
          itemStyle: { color: palette.line },
          areaStyle: { color: palette.fill, opacity: 1 },
        }
      }),
    }
  }, [])

  const domainLabel = domain === '1D' ? '24 hr' : domain === '7D' ? '7-Day' : '30-Day'

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">{mode === 'normal' ? `Tank Level Trend (${domainLabel})` : 'Daily Fill Cycle Ridgeline (17-Day)'}</h2>
          <p className="card-sub">{mode === 'normal' ? `${displayData.length} readings · operating band` : '24-hr stacked profiles · 11/01-11/17/26'}</p>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {mode === 'normal' && (
            <div className="toggle-group" role="group" aria-label="Time range">
              {['1D', '7D', '30D'].map((d) => (
                <button key={d} type="button" className={`toggle-btn${domain === d ? ' active' : ''}`} onClick={() => setDomain(d)}>{d}</button>
              ))}
            </div>
          )}
          <div className="toggle-group" role="tablist">
            <button type="button" role="tab" className={`toggle-btn${mode === 'normal' ? ' active' : ''}`} onClick={() => setMode('normal')}>Level</button>
            <button type="button" role="tab" className={`toggle-btn${mode === 'ridgeline' ? ' active' : ''}`} onClick={() => setMode('ridgeline')}>Ridgeline</button>
          </div>
        </div>
      </div>
      <div className="graph-wrap">
        <ReactECharts option={mode === 'normal' ? normalOption : ridgelineOption} notMerge lazyUpdate style={{ height: '100%', width: '100%' }} />
      </div>
    </section>
  )
}
