import { useState } from 'react'

const ALARM_EVENTS = [
  { id: 1, time: 'Nov 29, 2026 11:15 AM', alarm: 'Battery Low Warning', message: 'Battery voltage 11.8V below threshold 12.0V', acked: false, sev: 'WARN' },
  { id: 2, time: 'Nov 28, 2026 3:42 PM', alarm: 'High Level Warning', message: 'Level 25.3 ft exceeded high setpoint 24.5 ft', acked: true, sev: 'HIGH' },
  { id: 3, time: 'Nov 27, 2026 8:17 AM', alarm: 'Comm Timeout', message: 'No response from RTU after 5 retries', acked: true, sev: 'CRIT' },
]
const NODE_EVENTS = [
  { id: 4, time: 'Nov 29, 2026 10:00 AM', device: 'RTU-01', message: 'Firmware updated to v3.4.1 successfully', acked: false },
  { id: 5, time: 'Nov 28, 2026 6:30 PM', device: 'SN-Controller', message: 'Comms reconnected after 4-min dropout', acked: true },
  { id: 6, time: 'Nov 27, 2026 2:15 PM', device: 'Level Sensor', message: 'Radar calibration offset applied: +0.12 ft', acked: true },
]
const PROCESS_EVENTS = [
  { id: 7, time: 'Nov 29, 2026 9:45 AM', event: 'Fill cycle started — P1 enabled by SCADA process' },
  { id: 8, time: 'Nov 29, 2026 7:20 AM', event: 'Fill cycle completed — target level 24.5 ft reached' },
  { id: 9, time: 'Nov 28, 2026 11:00 PM', event: 'Fill cycle started — P2 enabled by SCADA process' },
  { id: 10, time: 'Nov 28, 2026 8:40 PM', event: 'Fill cycle completed — target level 24.5 ft reached' },
  { id: 11, time: 'Nov 28, 2026 6:10 AM', event: 'Low level alert sent — P1 start command issued' },
]

function AccordionSection({ title, count, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="accordion-section">
      <button type="button" className={`accordion-trigger${open ? ' open' : ''}`} onClick={() => setOpen(o => !o)}>
        <span className="accordion-title">{title}</span>
        {badge != null && <span className="accordion-badge-warn">{badge}</span>}
        <span className="accordion-count">{count}</span>
        <span className="accordion-chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  )
}

export default function EventsLog() {
  const [localAcked, setLocalAcked] = useState({})
  const isAcked = (ev) => localAcked[ev.id] || ev.acked
  const ackEvent = (id) => setLocalAcked(prev => ({ ...prev, [id]: true }))
  const unacked = ALARM_EVENTS.filter(e => !e.acked && !localAcked[e.id]).length

  return (
    <section className="card events-card">
      <div className="card-header" style={{ marginBottom: 8 }}>
        <h2 className="card-title">Events Log</h2>
        <span className="chip">Live</span>
      </div>
      <div className="accordion-list">
        <AccordionSection title="Alarm Events" count={ALARM_EVENTS.length} badge={unacked > 0 ? unacked : null} defaultOpen>
          {ALARM_EVENTS.map(ev => (
            <div key={ev.id} className={`event-row event-alarm${isAcked(ev) ? ' acked' : ''}`}>
              <span className={`sev-pill sev-${ev.sev.toLowerCase()}`}>{ev.sev}</span>
              <div className="event-info">
                <span className="event-name">{ev.alarm}</span>
                <span className="event-msg">{ev.message}</span>
              </div>
              <span className="event-time">{ev.time}</span>
              {!isAcked(ev)
                ? <button type="button" className="ack-btn" onClick={() => ackEvent(ev.id)}>✓ Ack</button>
                : <span className="ack-done">Ack'd</span>
              }
            </div>
          ))}
        </AccordionSection>

        <AccordionSection title="Node Events" count={NODE_EVENTS.length}>
          {NODE_EVENTS.map(ev => (
            <div key={ev.id} className={`event-row event-node${isAcked(ev) ? ' acked' : ''}`}>
              <span className="sev-pill sev-node">{ev.device}</span>
              <div className="event-info">
                <span className="event-msg">{ev.message}</span>
              </div>
              <span className="event-time">{ev.time}</span>
              {!isAcked(ev)
                ? <button type="button" className="ack-btn" onClick={() => ackEvent(ev.id)}>✓ Ack</button>
                : <span className="ack-done">Ack'd</span>
              }
            </div>
          ))}
        </AccordionSection>

        <AccordionSection title="Process Events" count={PROCESS_EVENTS.length}>
          {PROCESS_EVENTS.map(ev => (
            <div key={ev.id} className="event-row event-process">
              <span className="event-process-dot" />
              <div className="event-info">
                <span className="event-msg">{ev.event}</span>
              </div>
              <span className="event-time">{ev.time}</span>
            </div>
          ))}
        </AccordionSection>
      </div>
    </section>
  )
}
