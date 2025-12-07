import React from 'react'
import './DifficultySelector.css'

const ModeSelector = ({ setTestTime, testTime, mode, setMode }) => {
  const modes = [
    { value: 'beginner', label: 'Beginner', icon: '🌱' },
    { value: 'distraction', label: 'Distraction', icon: '🌀' },
    { value: 'programming', label: 'Programming', icon: '💻' }
  ]

  return (
    <div className='difficulty-main' style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
      {/* Mode Selector */}
      <div className="mode-selector-container">
        {modes.map((m) => (
          <button
            key={m.value}
            className={`mode-button ${mode === m.value ? 'active-mode-button' : ''}`}
            onClick={() => setMode(m.value)}
          >
            <span className="mode-icon">{m.icon}</span>
            <span className="mode-label">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Time Selector */}
      <div className='difficulty-child'>
        <button className={testTime === 15 ? 'active-mode' : ''} onClick={() => setTestTime(15)}>15s</button>
        <button className={testTime === 30 ? 'active-mode' : ''} onClick={() => setTestTime(30)}>30s</button>
        <button className={testTime === 50 ? 'active-mode' : ''} onClick={() => setTestTime(50)}>50s</button>
        <button className={testTime === 60 ? 'active-mode' : ''} onClick={() => setTestTime(60)}>60s</button>
      </div>
    </div>
  )
}

export default ModeSelector
