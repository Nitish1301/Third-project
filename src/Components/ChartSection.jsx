import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'
import './StatsPanel.css'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
)

const ChartSection = ({ history, wpm, accuracy, error, totalWords, totalTime, testTime, resetGame, theme, toggleTheme }) => {
    const [animatedWpm, setAnimatedWpm] = useState(0)
    const [animatedAccuracy, setAnimatedAccuracy] = useState(0)
    const [animatedWords, setAnimatedWords] = useState(0)

    useEffect(() => {
        // Animate numbers
        const animateValue = (setter, target, duration = 1000) => {
            let start = 0
            const increment = target / (duration / 16)
            const timer = setInterval(() => {
                start += increment
                if (start >= target) {
                    setter(target)
                    clearInterval(timer)
                } else {
                    setter(Math.floor(start))
                }
            }, 16)
        }

        animateValue(setAnimatedWpm, Math.round(wpm), 1500)
        animateValue(setAnimatedAccuracy, Math.round(accuracy), 1500)
        animateValue(setAnimatedWords, totalWords, 1500)
    }, [wpm, accuracy, totalWords])

    const wpmData = {
        labels: history.map((h, i) => i + 1),
        datasets: [
            {
                label: 'WPM',
                data: history.map(h => h.wpm),
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    }

    const accuracyData = {
        labels: history.map((h, i) => i + 1),
        datasets: [
            {
                label: 'Accuracy %',
                data: history.map(h => h.accuracy || 0),
                borderColor: 'rgb(34, 197, 94)',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: { 
                    color: 'var(--text-color)',
                    font: { size: 12, family: 'Poppins' }
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { 
                    color: 'var(--secondary-color)',
                    font: { size: 11 }
                },
                grid: { 
                    color: 'var(--border-color)',
                    borderDash: [5, 5]
                }
            },
            x: {
                ticks: { 
                    color: 'var(--secondary-color)',
                    font: { size: 11 }
                },
                grid: { 
                    color: 'var(--border-color)',
                    borderDash: [5, 5]
                }
            }
        },
        animation: {
            duration: 1500,
            easing: 'easeInOutQuart'
        }
    }

    const getLevel = () => {
        if (wpm >= 80 && accuracy >= 95) return { level: 'Expert', color: '#8b5cf6', icon: '⭐' }
        if (wpm >= 60 && accuracy >= 90) return { level: 'Advanced', color: '#3b82f6', icon: '🚀' }
        if (wpm >= 40 && accuracy >= 85) return { level: 'Intermediate', color: '#22c55e', icon: '📈' }
        if (wpm >= 20 && accuracy >= 80) return { level: 'Beginner', color: '#f59e0b', icon: '🌱' }
        return { level: 'Novice', color: '#ef4444', icon: '📚' }
    }

    const levelInfo = getLevel()

    return (
        <div className="results-page">
            <div className="chart-section">
                <h1 className="results-title">Test Results</h1>

                <div className="result-stats">
                    <div className="result-card stat-card-1">
                        <div className="stat-icon">⚡</div>
                        <h2 className="stat-value">{animatedWpm}</h2>
                        <p className="stat-label">Words Per Minute</p>
                    </div>
                    <div className="result-card stat-card-2">
                        <div className="stat-icon">🎯</div>
                        <h2 className="stat-value">{animatedAccuracy}%</h2>
                        <p className="stat-label">Accuracy</p>
                    </div>
                    <div className="result-card stat-card-3">
                        <div className="stat-icon">📝</div>
                        <h2 className="stat-value">{animatedWords}</h2>
                        <p className="stat-label">Total Words</p>
                    </div>
                    <div className="result-card stat-card-4">
                        <div className="stat-icon">⏱️</div>
                        <h2 className="stat-value">{Math.round(totalTime)}s</h2>
                        <p className="stat-label">Total Time</p>
                    </div>
                    <div className="result-card stat-card-5">
                        <div className="stat-icon">❌</div>
                        <h2 className="stat-value">{error}</h2>
                        <p className="stat-label">Errors</p>
                    </div>
                    <div className="result-card stat-card-level" style={{ borderColor: levelInfo.color }}>
                        <div className="stat-icon">{levelInfo.icon}</div>
                        <h2 className="stat-value" style={{ color: levelInfo.color }}>{levelInfo.level}</h2>
                        <p className="stat-label">Level Reached</p>
                    </div>
                </div>

                {history.length > 0 && (
                    <div className="charts-container">
                        <div className="chart-wrapper">
                            <h3 className="chart-title">WPM Over Time</h3>
                            <div className="chart-container">
                                <Line options={chartOptions} data={wpmData} />
                            </div>
                        </div>
                        <div className="chart-wrapper">
                            <h3 className="chart-title">Accuracy Over Time</h3>
                            <div className="chart-container">
                                <Line options={chartOptions} data={accuracyData} />
                            </div>
                        </div>
                    </div>
                )}

                <button className="restart-button" onClick={resetGame}>
                    <span>🔄</span>
                    <span>Restart Test</span>
                </button>
            </div>
        </div>
    )
}

export default ChartSection

