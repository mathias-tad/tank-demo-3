import { useMemo, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { ridgelineData, tankLevelData } from '../mockData'
import { ACCENT } from '../theme'

const ROW_SCALE = 1.45

const RIDGE_PALETTE = [
  { line: '#bae6fd', fill: 'rgba(186,230,253,0.55)' },
  { line: '#7dd3fc', fill: 'rgba(125,211,252,0.60)' },
  { line: '#38bdf8', fill: 'rgba(56,189,248,0.63)' },
  { line: '#0ea5e9', fill: 'rgba(14,165,233,0.65)' },
  { line: '#0284c7', fill: 'rgba(2,132,199,0.67)' },
  { line: '#0369a1', fill: 'rgba(3,105,161,0.68)' },
  { line: '#075985', fill: 'rgba(7,89,133,0.69)' },
  { line: '#0c4a6e', fill: 'rgba(12,74,110,0.70)' },
  { line: '#082f49', fill: 'rgba(8,47,73,0.71)' },
  { line: '#075985', fill: 'rgba(7,89,133,0.65)' },
  { line: '#0369a1', fill: 'rgba(3,105,161,0.63)' },
  { line: '#0284c7', fill: 'rgba(2,132,199,0.61)' },
  { line: '#0ea5e9', fill: 'rgba(14,165,233,0.59)' },
  { line: '#38bdf8', fill: 'rgba(56,189,248,0.57)' },
  { line: '#7dd3fc', fill: 'rgba(125,211,252,0.54)' },
  { line: '#bae6fd', fill: 'rgba(186,230,253,0.52)' },
  { line: '#e0f2fe', fill: 'rgba(224,242,254,0.50)' },
]

export default function GraphSection({ tank }) {
  const [mode, setMode] = useState('ridgeline')
  const [domain, setDomain] = useState(() => localStorage.getItem('ee_saved_duration') || '7D')
  const [promptDuration, setPromptDuration] = useState(null)

  const handleSelectDuration = (d) => {
    setDomain(d)
    setPromptDuration(d)
  }

  const saveDuration = () => {
    if (promptDuration) localStorage.setItem('ee_saved_duration', promptDuration)
    setPromptDuration(null)
  }

  const highSet = tank ? +(tank.height * 0.85).toFixed(2) : 52
  const lowSet  = tank ? +(tank.height * 0.65).toFixed(2) : 35
  const yMax    = tank ? Math.ceil(tank.height * 1.08) : 60
  const yMin    = tank ? Math.floor(tank.height * 0.4) : 30

  const displayData = useMemo(() => {
    if (domain === '1D') return tankLevelData.slice(-24)
    if (domain === '3D') return tankLevelData.slice(-72)
    if (domain === '7D') return tankLevelData
    const extended = [...tankLevelData]
    while (extended.length < 720) {
      extended.push(...tankLevelData.slice(0, Math.min(24, 720 - extended.length)))
    }
    return extended.slice(0, 720)
  }, [domain])

  const normalOption = useMemo(() => {
    const times  = displayData.map((d) => d.timestamp || d.time || '')
    const scale  = tank ? tank.height / 57 : 1
    const values = displayData.map((d) => Number((d.value * scale).toFixed(2)))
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
      visualMap: {
        show: false,
        dimension: 1,
        pieces: [
          { lte: lowSet, color: '#1e3a8a' },
          { gt: lowSet, lte: highSet, color: '#0284c7' },
          { gt: highSet, color: '#38bdf8' },
        ],
      },
      series: [{
        name: 'Tank Level',
        type: 'line',
        step: 'middle',
        showSymbol: true,
        symbol: 'circle',
        symbolSize: 4,
        data: values,
        lineStyle: { width: 2.5 },
        areaStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(14, 165, 233, 0.35)' },
              { offset: 1, color: 'rgba(14, 165, 233, 0.04)' },
            ],
          },
        },
        markLine: {
          silent: true, symbol: 'none',
          label: { fontSize: 10, fontFamily: 'JetBrains Mono, Consolas, monospace' },
          data: [
            { yAxis: highSet, lineStyle: { color: 'rgba(220,38,38,.45)', type: 'dashed' }, label: { formatter: `HIGH ${highSet} ft`, color: '#dc2626' } },
            { yAxis: lowSet,  lineStyle: { color: ACCENT + '77', type: 'dashed' }, label: { formatter: `LOW ${lowSet} ft`,  color: ACCENT } },
          ],
        },
      }],
    }
  }, [displayData, yMin, yMax, highSet, lowSet, domain])

  const ridgelineOption = useMemo(() => {
    const days =
      domain === '1D'
        ? ridgelineData.slice(-1)
        : domain === '3D'
        ? ridgelineData.slice(-3)
        : domain === '7D'
        ? ridgelineData.slice(-7)
        : ridgelineData.slice(0, 17)
    const N = days.length
    const scale = tank ? tank.height / 57 : 1
    const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`)
    const ROW_H = N === 1 ? 280 : N <= 3 ? 120 : N <= 7 ? 60 : 30
    const STEP = N === 1 ? 0 : N <= 3 ? 95 : N <= 7 ? 46 : 24
    const LEFT = 72
    const RIGHT = 18
    const TOP_PAD = N === 1 ? 40 : N <= 3 ? 24 : N <= 7 ? 16 : 10

    const grids = days.map((_, i) => ({
      left: LEFT,
      right: RIGHT,
      top: TOP_PAD + i * STEP,
      height: ROW_H,
      show: false,
    }))

    const xAxes = days.map((_, i) => ({
      type: 'category',
      gridIndex: i,
      data: hours,
      boundaryGap: false,
      axisLabel: i === N - 1 ? { color: '#475569', fontSize: 10, interval: 3 } : { show: false },
      axisLine: i === N - 1 ? { lineStyle: { color: '#cbd5e1' } } : { show: false },
      axisTick: { show: false },
      splitLine: { show: i === N - 1, interval: 3, lineStyle: { color: '#e2e8f0', type: 'solid' } },
    }))

    const yAxes = days.map((dayObj) => {
      const rowVals = dayObj.values.map((v) => v * scale)
      const rowMin = Math.min(...rowVals)
      const rowMax = Math.max(...rowVals)
      return {
        type: 'value',
        gridIndex: days.indexOf(dayObj),
        min: Number((rowMin - 0.1).toFixed(2)),
        max: Number((rowMax + (rowMax - rowMin) * 0.15).toFixed(2)),
        axisLabel: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
      }
    })

    const ridgeFill = {
      type: 'linear',
      x: 0,
      y: 0,
      x2: 1,
      y2: 0,
      colorStops: [
        { offset: 0, color: '#3b0764' },
        { offset: 0.25, color: '#86198f' },
        { offset: 0.5, color: '#e11d48' },
        { offset: 0.78, color: '#f97316' },
        { offset: 1, color: '#facc15' },
      ],
    }

    const series = days.map((dayObj, i) => ({
      name: dayObj.date,
      type: 'line',
      xAxisIndex: i,
      yAxisIndex: i,
      z: i + 2,
      smooth: 0.48,
      showSymbol: false,
      data: dayObj.values.map((v) => Number((v * scale).toFixed(2))),
      lineStyle: { color: '#0f172a', width: 1.25 },
      areaStyle: { color: ridgeFill, opacity: 0.96 },
    }))

    const graphic = days.map((dayObj, i) => ({
      type: 'text',
      left: 6,
      top: TOP_PAD + i * STEP + ROW_H * 0.52,
      style: {
        text: dayObj.date,
        fontSize: 10,
        fontWeight: 600,
        fill: '#475569',
      },
      silent: true,
    }))

    return {
      backgroundColor: 'transparent',
      animationDuration: 450,
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#ffffff',
        borderColor: ACCENT,
        borderWidth: 1,
        textStyle: { color: '#0f172a', fontSize: 12 },
        formatter: (params) => {
          const p = params?.[0]
          if (!p) return ''
          return `<div style="padding:2px 4px"><strong>${p.seriesName} @ ${p.axisValue}</strong><br/>Level: <strong style="color:${ACCENT}">${p.value} ft</strong></div>`
        },
      },
      grid: grids,
      xAxis: xAxes,
      yAxis: yAxes,
      series,
      graphic,
    }
  }, [tank, domain])

  const domainLabel = domain === '1D' ? '24 hr' : domain === '3D' ? '3-Day' : domain === '7D' ? '7-Day' : '30-Day'

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">{mode === 'normal' ? `Tank Level (${domainLabel})` : 'Daily Fill Cycle Ridgeline (17-Day)'}</h2>
          <p className="card-sub">{mode === 'normal' ? `${displayData.length} readings · operating band` : '24-hr stacked profiles · 11/01-11/17/26'}</p>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <div className="toggle-group" role="group" aria-label="Time range">
            {['1D', '3D', '7D', '30D'].map((d) => (
              <button key={d} type="button" className={`toggle-btn${domain === d ? ' active' : ''}`} onClick={() => handleSelectDuration(d)}>{d}</button>
            ))}
          </div>
          <div className="toggle-group" role="tablist">
            <button type="button" role="tab" className={`toggle-btn${mode === 'normal' ? ' active' : ''}`} onClick={() => setMode('normal')}>Level Graph</button>
            <button type="button" role="tab" className={`toggle-btn${mode === 'ridgeline' ? ' active' : ''}`} onClick={() => setMode('ridgeline')}>Ridgeline</button>
          </div>
        </div>
      </div>
      {promptDuration && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '6px 12px', marginBottom: 8, borderRadius: 8, background: '#eff6ff', border: '1px solid #bfdbfe', fontSize: 12, color: '#1e3a8a' }}>
          <span>Set <strong>{promptDuration}</strong> duration for the next time you open the program?</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" onClick={saveDuration} style={{ background: '#0284c7', color: '#fff', border: 'none', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Yes</button>
            <button type="button" onClick={() => setPromptDuration(null)} style={{ background: '#fff', color: '#475569', border: '1px solid #cbd5e1', borderRadius: 6, padding: '3px 9px', fontSize: 11, cursor: 'pointer' }}>No</button>
          </div>
        </div>
      )}
      <div className="graph-wrap" style={{ height: mode === 'ridgeline' ? 450 : 340 }}>
        <ReactECharts
          key={`${mode}-${domain}-${tank?.id || 't'}`}
          option={mode === 'normal' ? normalOption : ridgelineOption}
          notMerge
          lazyUpdate
          style={{ height: mode === 'ridgeline' ? '450px' : '340px', width: '100%' }}
        />
      </div>
    </section>
  )
}
