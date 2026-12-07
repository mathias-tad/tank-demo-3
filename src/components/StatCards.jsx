import { ACCENT } from '../theme'

const CARDS = (tank) => [
  {
    id: 'level',
    abbr: 'LVL',
    label: 'Level',
    value: `${tank.level} ft`,
    sub: `${Math.round((tank.level / tank.height) * 100)}% of capacity`,
    alert: tank.level / tank.height < 0.3 || tank.level / tank.height > 0.9,
  },
  {
    id: 'gallons',
    abbr: 'VOL',
    label: 'Volume',
    value: tank.gpf && tank.level ? `${Math.round(tank.gpf * tank.level / 1000).toFixed(0)}K gal` : '—',
    sub: `of ${(tank.gallons / 1000).toFixed(0)}K gal capacity`,
    alert: false,
  },
  {
    id: 'voltage',
    abbr: 'BAT',
    label: 'Battery',
    value: `${tank.voltage} V`,
    sub: tank.voltage >= 12.5 ? 'Float charging' : 'Discharging',
    alert: tank.voltage < 12.0,
  },
  {
    id: 'uptime',
    abbr: 'UPT',
    label: 'Uptime',
    value: `${tank.uptime}%`,
    sub: '30-day comm uptime',
    alert: tank.uptime < 95,
  },
  {
    id: 'rssi',
    abbr: 'SIG',
    label: 'Signal',
    value: `${tank.rssi} dBm`,
    sub: tank.rssi >= -60 ? 'Strong signal' : tank.rssi >= -75 ? 'Good signal' : 'Weak signal',
    alert: tank.rssi < -80,
  },
]

export default function StatCards({ tank }) {
  const cards = CARDS(tank)
  return (
    <div className="stat-cards-row">
      {cards.map(c => (
        <div key={c.id} className={`stat-card${c.alert ? ' stat-card-alert' : ''}`}>
          <div className="stat-card-abbr">{c.abbr}</div>
          <div className="stat-card-body">
            <div className="stat-card-val">{c.value}</div>
            <div className="stat-card-lbl">{c.label}</div>
            <div className="stat-card-sub">{c.sub}</div>
          </div>
          {c.alert && <div className="stat-card-dot" />}
        </div>
      ))}
    </div>
  )
}
