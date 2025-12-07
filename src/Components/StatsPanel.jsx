import React from 'react'
import './StatsPanel.css'

const CircularProgress = ({ value, maxValue, label, color, unit = '', icon = null }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - ((Math.min(value, maxValue) / maxValue) * circumference);

  // Calculate positions for better alignment
  const centerY = 60;
  const iconY = icon ? 40 : null;
  const valueY = icon ? 70 : centerY;
  const labelY = 100;

  return (
    <div className="stat-item">
      <div className="circular-chart">
        <svg viewBox="0 0 120 120" width="170" height="170" className="stat-svg">
          <path
            className="circle-bg"
            d="M20 60a40 40 0 1 1 80 0 40 40 0 1 1 -80 0"
            fill="none"
            stroke="var(--border-color)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            className="circle"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            d="M20 60a40 40 0 1 1 80 0 40 40 0 1 1 -80 0"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
          {icon && (
            <text 
              x="60" 
              y={iconY} 
              className="stat-icon-text" 
              textAnchor="middle" 
              fontSize="36" 
              fill={color}
              dominantBaseline="middle"
            >
              {icon}
            </text>
          )}
          <text 
            x="60" 
            y={valueY} 
            className="stat-value-text" 
            textAnchor="middle" 
            fontSize="28" 
            fill="var(--text-color)" 
            fontWeight="bold"
            dominantBaseline="middle"
          >
            {Math.round(value)}{unit}
          </text>
          <text 
            x="60" 
            y={labelY} 
            className="stat-label-text" 
            textAnchor="middle" 
            fontSize="13" 
            fill="var(--secondary-color)" 
            fontWeight="600"
            dominantBaseline="middle"
          >
            {label}
          </text>
        </svg>
      </div>
    </div>
  );
};

const StatsPanel = ({ wpm, accuracy, error, streak, level, timer, testTime }) => {
  return (
    <div className='stats-main' style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
      <CircularProgress value={wpm} maxValue={150} label="WPM" color="var(--primary-color)" />
      <CircularProgress value={accuracy} maxValue={100} label="Accuracy" unit="%" color="var(--success-color)" />
      <CircularProgress value={error} maxValue={50} label="Errors" color="var(--error-color)" />
      <CircularProgress value={streak} maxValue={100} label="Streak" color="#f59e0b" icon="🔥" />
      <CircularProgress value={timer} maxValue={testTime} label="Timer" color="var(--accent-color)" unit="s" />
    </div>
  )
}

export default StatsPanel
