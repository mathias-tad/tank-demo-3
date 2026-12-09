import { useState, useEffect } from 'react';
import './App.css';
import ScadaMap from './components/ScadaMap';
import TankCardsView from './components/TankCardsView';
import TankConfigModal from './components/TankConfigModal';
import GraphSection from './components/GraphSection';
import TankGraphic from './components/TankGraphic';
import CommStats from './components/CommStats';
import CycleDiagnostics from './components/CycleDiagnostics';
import AlarmHistory from './components/AlarmHistory';

export default function App() {
  const [activeTab, setActiveTab] = useState('levels'); // 'levels' (Map) | 'tanks' (Image 3 Cards)
  const [selectedTank, setSelectedTank] = useState(null);
  const [showConfig, setShowConfig] = useState(false);
  const [lastRefresh, setLastRefresh] = useState('11/29/2026, 2:45:08 PM');
  const [learningState, setLearningState] = useState('prompt');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (showConfig) setShowConfig(false);
        else setSelectedTank(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showConfig]);

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleString());
  };

  const levelPct = selectedTank
    ? ((selectedTank.level / selectedTank.height) * 100).toFixed(1)
    : '0.0';

  return (
    <>
      {activeTab === 'levels' ? (
        <ScadaMap
          onSelectTank={(tank) => setSelectedTank(tank)}
          lastRefresh={lastRefresh}
          onRefresh={handleRefresh}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
        />
      ) : (
        <div className="scada-page">
          <nav className="scada-nav">
            <div className="nav-inner">
              <div className="nav-left">
                <button type="button" className="nav-btn" onClick={() => setActiveTab('levels')}>
                  Levels
                </button>
                <button type="button" className="nav-btn active" onClick={() => setActiveTab('tanks')}>
                  Tanks
                </button>
                <button type="button" className="nav-btn">Processes</button>
                <button type="button" className="nav-btn">Data</button>
                <button type="button" className="nav-btn">Users</button>
              </div>
              <div className="nav-right">
                <span className="nav-greeting">Hi <strong>Travis!</strong></span>
                <button type="button" className="nav-logout">↪ Logout</button>
              </div>
            </div>
          </nav>
          <TankCardsView onSelectTank={(tank) => setSelectedTank(tank)} />
        </div>
      )}

      {/* Aqua-Sky Tank Detail Modal (Image 1 Look + SOW Analytics) */}
      {selectedTank && (
        <div
          className="modal-backdrop-aqua"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-tank-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedTank(null);
          }}
        >
          <div className="aqua-modal-dialog compact-modal">
            <div className="aqua-modal-inner">
              {/* Top Header matching Image 1 */}
              <header className="aqua-header">
                <div className="aqua-header-left">
                  <div className="aqua-droplet-badge" aria-hidden="true">💧</div>
                  <div>
                    <h1 id="modal-tank-detail-title" className="aqua-tank-title">
                      {selectedTank.name}
                    </h1>
                    <div className="aqua-tank-sub">Automated Water Management SCADA</div>
                  </div>
                </div>

                <div className="aqua-header-center">
                  <span className="aqua-check-circle" aria-hidden="true">✓</span>
                  <div>
                    <div className="aqua-online-text">System Online</div>
                    <div className="aqua-last-sync">Last Update: {lastRefresh} ↻</div>
                  </div>
                </div>

                <div className="aqua-header-right">
                  <div className="aqua-header-pill">
                    <div className="aqua-pill-item">
                      <span className="aqua-pill-icon">🛢️</span>
                      <div>
                        <div className="aqua-pill-lbl">Tank Level</div>
                        <div className="aqua-pill-val">{selectedTank.level.toFixed(1)} ft</div>
                      </div>
                    </div>
                    <div className="aqua-pill-sep" />
                    <div className="aqua-pill-item">
                      <span className="aqua-pill-icon">🔋</span>
                      <div>
                        <div className="aqua-pill-lbl">Battery</div>
                        <div className="aqua-pill-val">{selectedTank.voltage} V</div>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="aqua-config-btn"
                    title="Tank Configuration"
                    onClick={() => setShowConfig(true)}
                    aria-label="Tank Configuration"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="aqua-close-x"
                    onClick={() => setSelectedTank(null)}
                    aria-label="Close"
                  >
                    &times;
                  </button>
                </div>
              </header>

              {/* 4 KPI Cards Row matching Image 1 (using real tank specs) */}
              <section className="aqua-kpi-row" aria-label="Tank Summary">
                <div className="aqua-kpi-card">
                  <span className="aqua-kpi-icon">💧</span>
                  <div>
                    <div className="aqua-kpi-label">Water Level</div>
                    <div className="aqua-kpi-val">{levelPct} %</div>
                  </div>
                </div>
                <div className="aqua-kpi-card">
                  <span className="aqua-kpi-icon">📏</span>
                  <div>
                    <div className="aqua-kpi-label">Height / Diameter</div>
                    <div className="aqua-kpi-val">{selectedTank.height} ft / {selectedTank.diameter} ft</div>
                  </div>
                </div>
                <div className="aqua-kpi-card">
                  <span className="aqua-kpi-icon">🌊</span>
                  <div>
                    <div className="aqua-kpi-label">Total Gallons</div>
                    <div className="aqua-kpi-val">{selectedTank.gallons.toLocaleString()}</div>
                  </div>
                </div>
                <div className="aqua-kpi-card">
                  <span className="aqua-kpi-icon">🛢️</span>
                  <div>
                    <div className="aqua-kpi-label">Gallons per Foot</div>
                    <div className="aqua-kpi-val">{selectedTank.gpf.toLocaleString()}</div>
                  </div>
                </div>
              </section>

              {/* SOW Task 4: Automated Tank Cycle Learning Prompt */}
              {learningState === 'prompt' && (
                <div className="aqua-learning-banner">
                  <span>
                    &ldquo;I&apos;m going to start learning the rise, fill, and discharge times of your tanks. Is that okay?&rdquo;
                  </span>
                  <div className="aqua-learning-actions">
                    <button type="button" className="btn-aqua-yes" onClick={() => setLearningState('accepted')}>
                      Yes
                    </button>
                    <button type="button" className="btn-aqua-no" onClick={() => setLearningState('dismissed')}>
                      No
                    </button>
                  </div>
                </div>
              )}
              {learningState === 'accepted' && (
                <div className="aqua-learning-banner accepted">
                  <span>Baseline learning active for {selectedTank.name}.</span>
                </div>
              )}

              {/* Main 60/40 Split: Graph + Original Buttons | Right Tank Graphic */}
              <div className="aqua-main-grid">
                <div className="aqua-graph-col">
                  <GraphSection tank={selectedTank} />
                  <div className="aqua-legacy-actions">
                    <button type="button" className="aqua-action-btn" onClick={() => setShowConfig(true)}>
                      Options
                    </button>
                    <button type="button" className="aqua-action-btn">Download Data</button>
                    <button type="button" className="aqua-action-btn">Export Image</button>
                  </div>
                </div>
                <TankGraphic tank={selectedTank} />
              </div>

              {/* Bottom 3 SOW Analytics Cards */}
              <div className="aqua-bottom-grid">
                <CommStats tank={selectedTank} />
                <CycleDiagnostics />
                <AlarmHistory />
              </div>

              {/* Alarms & Messages Table matching Image 1 + Original Eemacs Messages */}
              <section className="aqua-alarms-panel">
                <div className="aqua-alarms-head">
                  <span>🔔 Alarms &amp; Messages</span>
                  <button type="button" className="aqua-close-pill" onClick={() => setSelectedTank(null)}>
                    &times; Close
                  </button>
                </div>
                <div className="aqua-table-wrap">
                  <table className="aqua-alarms-table">
                    <thead>
                      <tr>
                        <th>Time</th>
                        <th>Message</th>
                        <th>Priority</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>11/29/2026, 1:42:30 AM</td>
                        <td>Stopped Filling {selectedTank.name} because {selectedTank.name} Level is above {(selectedTank.height * 0.85).toFixed(2)}</td>
                        <td><span className="pill-prio info">Info</span></td>
                        <td><span className="pill-stat active">Active</span></td>
                      </tr>
                      <tr>
                        <td>11/28/2026, 11:41:00 PM</td>
                        <td>Started Filling {selectedTank.name} because {selectedTank.name} Level is below {(selectedTank.height * 0.65).toFixed(2)}</td>
                        <td><span className="pill-prio info">Info</span></td>
                        <td><span className="pill-stat ack">Acknowledged</span></td>
                      </tr>
                      {selectedTank.activeAlarm && (
                        <tr>
                          <td>11/29/2026, 1:30:00 PM</td>
                          <td>{selectedTank.activeAlarm}</td>
                          <td><span className="pill-prio warn">Warning</span></td>
                          <td><span className="pill-stat active">Active</span></td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Tank Configuration Modal matching Image 2 */}
      {selectedTank && showConfig && (
        <TankConfigModal tank={selectedTank} onClose={() => setShowConfig(false)} />
      )}
    </>
  );
}
