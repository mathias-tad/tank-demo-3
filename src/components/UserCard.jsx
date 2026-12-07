import { useState } from 'react'
import { isWaterRole, isActiveLast20Mins } from '../usersData'

const ROLE_COLORS = {
  Administrator: { bg: '#ede9fe', color: '#5b21b6' },
  Operator:      { bg: '#e0f2fe', color: '#0369a1' },
  Control:       { bg: '#cffafe', color: '#0e7490' },
  Monitor:       { bg: '#d1fae5', color: '#065f46' },
  Auditor:       { bg: '#fef3c7', color: '#92400e' },
  None:          { bg: '#f1f5f9', color: '#64748b' },
}

export default function UserCard({ user, onOpenDetail, onQuickTestAlert }) {
  const [favored, setFavored] = useState(false)
  const isWater = isWaterRole(user.selectedRole)
  const activeNow = isActiveLast20Mins(user.lastActivity)
  const roleStyle = ROLE_COLORS[user.selectedRole] || ROLE_COLORS.None

  return (
    <div
      className="ua-card"
      onClick={() => onOpenDetail(user)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpenDetail(user)}
    >
      <div className="ua-cover" style={{ backgroundImage: `url(${user.avatar})` }}>
        <button
          type="button"
          className={`ua-fav ${favored ? 'ua-fav-on' : ''}`}
          onClick={e => { e.stopPropagation(); setFavored(f => !f) }}
          aria-label="Favorite"
        >
          ♥
        </button>
        <span className={`ua-dept-pill ${isWater ? 'ua-dept-water' : 'ua-dept-tech'}`}>
          {isWater ? 'Water Ops' : 'Tech & Gov'}
        </span>
      </div>

      <div className="ua-body">
        <div className="ua-avatar-wrap">
          <img src={user.avatar} alt={user.firstName} className="ua-avatar" />
          <span className={`ua-online-dot ${activeNow ? 'ua-dot-on' : ''}`} />
        </div>

        <div className="ua-info">
          <div className="ua-name-row">
            <span className="ua-name">{user.firstName} {user.lastName}</span>
            <span className="ua-check">✓</span>
            <span className="ua-rating">5.0</span>
          </div>
          <div className="ua-role-row">
            <span className="ua-role-pill" style={{ background: roleStyle.bg, color: roleStyle.color }}>
              {user.selectedRole}
            </span>
            <span className={`ua-status-text ${activeNow ? 'ua-status-on' : ''}`}>
              {activeNow ? 'Active now' : 'Standby'}
            </span>
          </div>
          <div className="ua-org">{user.organization}</div>
        </div>

        <div className="ua-channels">
          <span className={`ua-ch ${(user.alarmMessagesText || user.nodeMessagesText) ? 'on' : 'off'}`}>SMS</span>
          <span className={`ua-ch ${(user.alarmMessagesEmail || user.nodeMessagesEmail) ? 'on' : 'off'}`}>Email</span>
          <span className={`ua-ch ${(user.alarmMessagesScreen || user.nodeMessagesScreen) ? 'on' : 'off'}`}>Screen</span>
          <button
            type="button"
            className="ua-ping-btn"
            onClick={e => { e.stopPropagation(); onQuickTestAlert(user) }}
          >
            Ping
          </button>
        </div>
      </div>
    </div>
  )
}
