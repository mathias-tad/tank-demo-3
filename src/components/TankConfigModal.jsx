import { useState } from 'react';
import './TankConfigModal.css';

export default function TankConfigModal({ tank, onClose }) {
  const [lowSetpoint, setLowSetpoint] = useState('0.0');
  const [highSetpoint, setHighSetpoint] = useState('0.0');
  const [levelOffset, setLevelOffset] = useState('0.0');
  const [alarms, setAlarms] = useState({
    high: { enabled: true, mode: 'all', delay: 0, stopWithMsg: false },
    low: { enabled: true, mode: 'all', delay: 0, stopWithMsg: false },
    deviate: { enabled: true, mode: 'all', delay: 0, stopWithMsg: false },
  });

  const updateAlarm = (key, patch) => {
    setAlarms((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  };

  return (
    <div
      className="config-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tank-config-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="config-modal">
        <div className="config-title-pill" id="tank-config-title">
          <span className="config-pill-icon">🛢️</span>
          <span>{tank.name} Configuration</span>
        </div>

        {/* Tank Configuration */}
        <section className="config-panel">
          <div className="config-panel-head">⚙️ Tank Configuration</div>
          <div className="config-panel-body config-setpoints">
            <div className="config-field">
              <label>▲ Low Setpoint</label>
              <div className="config-input-row">
                <input
                  type="number"
                  step="0.1"
                  value={lowSetpoint}
                  onChange={(e) => setLowSetpoint(e.target.value)}
                />
                <span>ft</span>
              </div>
            </div>
            <div className="config-divider-v" />
            <div className="config-field">
              <label>▲ High Setpoint</label>
              <div className="config-input-row">
                <input
                  type="number"
                  step="0.1"
                  value={highSetpoint}
                  onChange={(e) => setHighSetpoint(e.target.value)}
                />
                <span>ft</span>
              </div>
            </div>
          </div>
        </section>

        {/* Alarm Configuration */}
        <section className="config-panel">
          <div className="config-panel-head">🔔 Alarm Configuration</div>
          <div className="config-panel-body config-alarms-list">
            {[
              { key: 'high', label: 'High Alarm' },
              { key: 'low', label: 'Low Alarm' },
              { key: 'deviate', label: 'Deviate Alarm' },
            ].map(({ key, label }) => {
              const row = alarms[key];
              return (
                <div key={key} className="config-alarm-row">
                  <label className="config-check-label">
                    <input
                      type="checkbox"
                      checked={row.enabled}
                      onChange={(e) => updateAlarm(key, { enabled: e.target.checked })}
                    />
                    <span>{label}</span>
                  </label>
                  <label className="config-radio-label">
                    <input
                      type="radio"
                      name={`mode-${key}`}
                      checked={row.mode === 'all'}
                      onChange={() => updateAlarm(key, { mode: 'all' })}
                    />
                    <span>All Receivers at Once</span>
                  </label>
                  <label className="config-radio-label">
                    <input
                      type="radio"
                      name={`mode-${key}`}
                      checked={row.mode === 'cycle'}
                      onChange={() => updateAlarm(key, { mode: 'cycle' })}
                    />
                    <span>Cycle Between Messages</span>
                  </label>
                  <div className="config-delay-wrap">
                    <input
                      type="number"
                      min="0"
                      value={row.delay}
                      onChange={(e) => updateAlarm(key, { delay: Number(e.target.value) })}
                    />
                    <span>s</span>
                  </div>
                  <label className="config-check-label">
                    <input
                      type="checkbox"
                      checked={row.stopWithMsg}
                      onChange={(e) => updateAlarm(key, { stopWithMsg: e.target.checked })}
                    />
                    <span>Stop With Message</span>
                  </label>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sensor Configuration */}
        <section className="config-panel">
          <div className="config-panel-head">📡 Sensor Configuration</div>
          <div className="config-panel-body">
            <div className="config-field">
              <label>▲ Level Offset</label>
              <div className="config-input-row">
                <input
                  type="number"
                  step="0.1"
                  value={levelOffset}
                  onChange={(e) => setLevelOffset(e.target.value)}
                />
                <span>ft</span>
              </div>
            </div>
          </div>
        </section>

        <div className="config-footer-actions">
          <button type="button" className="config-btn-save" onClick={onClose}>
            ✓ Save Changes
          </button>
          <button type="button" className="config-btn-cancel" onClick={onClose}>
            ⊗ Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
