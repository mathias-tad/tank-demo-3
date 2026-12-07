import ReactECharts from 'echarts-for-react'
import { tankLevelData, alarmData, dateLabels30 } from '../mockData'
import { ACCENT } from '../theme'

const P1_DATA = Array.from({ length: 24 }, (_, i) => i >= 10 ? +(13.8 + Math.sin(i * 0.3) * 0.6).toFixed(2) : null)
const P2_DATA = Array.from({ length: 24 }, (_, i) => i >= 14 && i <= 20 ? +(15.0 + Math.sin(i * 0.4) * 0.5).toFixed(2) : null)
const HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`)

export default function MiniCharts() {
  const levelOption = {
    backgroundColor: 'transparent',
    grid: { left: 36, right: 8, top: 8, bottom: 24 },
    tooltip: { trigger: 'axis', backgroundColor: '#fff', borderColor: '#e2e8f0', textStyle: { color: '#1e293b', fontSize: 11 } },
    xAxis: {
      type: 'category',
      data: tankLevelData.slice(-48).map(d => d.time),
      axisLabel: { color: '#94a3b8', fontSize: 9, interval: 11 },
      axisLine: { lineStyle: { color: '#e2e8f0' } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#94a3b8', fontSize: 9, formatter: '{value}' },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [{
      type: 'line',
      data: tankLevelData.slice(-48).map(d => d.value),
      smooth: true,
      symbol: 'none',
      lineStyle: { color: ACCENT, width: 2 },
      areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: ACCENT + '35' }, { offset: 1, color: ACCENT + '00' }] } }
    }]
  }

  const pumpOption = {
    backgroundColor: 'transparent',
    grid: { left: 36, right: 8, top: 8, bottom: 24 },
    tooltip: { trigger: 'axis', backgroundColor: '#fff', borderColor: '#e2e8f0', textStyle: { color: '#1e293b', fontSize: 11 } },
    xAxis: {
      type: 'category',
      data: HOURS,
      axisLabel: { color: '#94a3b8', fontSize: 9, interval: 5 },
      axisLine: { lineStyle: { color: '#e2e8f0' } }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 20,
      axisLabel: { color: '#94a3b8', fontSize: 9, formatter: '{value}A' },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [
      {
        type: 'line',
        name: 'P1',
        data: P1_DATA,
        symbol: 'none',
        lineStyle: { color: ACCENT, width: 2 },
        connectNulls: false
      },
      {
        type: 'line',
        name: 'P2',
        data: P2_DATA,
        symbol: 'none',
        lineStyle: { color: '#f59e0b', width: 2 },
        connectNulls: false
      }
    ]
  }

  const alarmOption = {
    backgroundColor: 'transparent',
    grid: { left: 28, right: 8, top: 8, bottom: 24 },
    xAxis: {
      type: 'category',
      data: dateLabels30.slice(-14),
      axisLabel: { color: '#94a3b8', fontSize: 9, interval: 3 },
      axisLine: { lineStyle: { color: '#e2e8f0' } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#94a3b8', fontSize: 9 },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [{
      type: 'bar',
      data: alarmData.slice(-14).map(v => ({
        value: v,
        itemStyle: { color: v > 3 ? '#ef4444' : v > 1 ? '#f59e0b' : ACCENT }
      })),
      barMaxWidth: 14
    }]
  }

  return (
    <div className="mini-charts-col">
      <div className="mini-chart-card">
        <div className="mini-chart-title">Level — 48 hrs</div>
        <ReactECharts option={levelOption} style={{ height: '110px' }} />
      </div>
      <div className="mini-chart-card">
        <div className="mini-chart-title">Pump Amps — Today</div>
        <ReactECharts option={pumpOption} style={{ height: '110px' }} />
      </div>
      <div className="mini-chart-card">
        <div className="mini-chart-title">Alarms — 14 days</div>
        <ReactECharts option={alarmOption} style={{ height: '90px' }} />
      </div>
    </div>
  )
}
