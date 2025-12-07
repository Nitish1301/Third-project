import { useState, useEffect } from 'react'
import Header from './Components/Header'
import StatsPanel from './Components/StatsPanel'
import TypingBox from './Components/TypingBox'
import ChartSection from './Components/ChartSection'
import ModeSelector from './Components/ModeSelector'

function App() {
  const [gameStatus, setGameStatus] = useState('start') // start, playing, finished
  const [timer, setTimer] = useState(60)
  const [testTime, setTestTime] = useState(60)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [error, setError] = useState(0)
  const [streak, setStreak] = useState(0)
  const [level, setLevel] = useState(1)
  const [history, setHistory] = useState([]) // [{time: 1, wpm: 30, accuracy: 95}, ...]
  const [totalWords, setTotalWords] = useState(0)
  const [totalTime, setTotalTime] = useState(0)

  // Theme and Mode State
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    return savedTheme
  })
  const [mode, setMode] = useState('beginner') // beginner, programming, distraction

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const resetGame = () => {
    setGameStatus('start')
    setTimer(testTime)
    setWpm(0)
    setAccuracy(0)
    setError(0)
    setHistory([])
    setTotalWords(0)
    setTotalTime(0)
  }

  const startGame = () => {
    setGameStatus('playing')
    setTimer(testTime)
    setHistory([])
    setWpm(0)
    setAccuracy(0)
    setError(0)
    setTotalWords(0)
    setTotalTime(0)
  }

  const finishGame = () => {
    setGameStatus('finished')
  }

  const updateStats = (newWpm, newAccuracy, newError, wordsTyped, timeElapsed) => {
    setWpm(newWpm)
    setAccuracy(newAccuracy)
    setError(newError)
    setTotalWords(wordsTyped || 0)
    setTotalTime(timeElapsed || 0)

    // Record history for chart
    setHistory(prev => [...prev, { time: testTime - timer, wpm: newWpm, accuracy: newAccuracy }])
  }

  // Timer Logic
  useEffect(() => {
    let interval = null;
    if (gameStatus === 'playing') {
      interval = setInterval(() => {
        setTimer(prevTimer => {
          if (prevTimer <= 1) {
            clearInterval(interval)
            finishGame()
            return 0
          }
          return prevTimer - 1
        })
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [gameStatus, testTime])

  // Update timer when testTime changes
  useEffect(() => {
    if (gameStatus === 'start') {
      setTimer(testTime)
    }
  }, [testTime])

  return (
    <div className='main'>
      <div className='container'>
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        {gameStatus !== 'finished' ? (
          <>
            <ModeSelector
              setTestTime={setTestTime}
              testTime={testTime}
              mode={mode}
              setMode={setMode}
            />
            <StatsPanel wpm={wpm} accuracy={accuracy} error={error} streak={streak} level={level} timer={timer} testTime={testTime} />
            <TypingBox
              gameStatus={gameStatus}
              startGame={startGame}
              updateStats={updateStats}
              timer={timer}
              resetGame={resetGame}
              finishGame={finishGame}
              mode={mode}
            />
          </>
        ) : (
          <ChartSection
            history={history}
            wpm={wpm}
            accuracy={accuracy}
            error={error}
            totalWords={totalWords}
            totalTime={totalTime}
            testTime={testTime}
            resetGame={resetGame}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        )}
      </div>
    </div>
  )
}

export default App
