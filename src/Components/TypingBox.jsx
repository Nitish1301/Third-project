import React, { useState, useEffect, useRef } from 'react'
import './TypingBox.css'

const TypingBox = ({ gameStatus, startGame, updateStats, timer, resetGame, finishGame, mode }) => {
  const [sentence, setSentence] = useState('')
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const fetchContent = async () => {
    let content = "";
    try {
      if (mode === 'programming') {
        const snippets = [
          "const [count, setCount] = useState(0); useEffect(() => { document.title = count; }, [count]);",
          "function binarySearch(arr, x) { let l = 0, r = arr.length - 1; while (l <= r) { let m = l + Math.floor((r - l) / 2); if (arr[m] == x) return m; if (arr[m] < x) l = m + 1; else r = m - 1; } return -1; }",
          "import React from 'react'; const App = () => { return ( <div>Hello World</div> ); }; export default App;",
          "for (let i = 0; i < 10; i++) { console.log(i); } if (true) { return false; } else { return true; }",
          "class Rectangle { constructor(height, width) { this.height = height; this.width = width; } get area() { return this.calcArea(); } calcArea() { return this.height * this.width; } }"
        ];
        content = snippets[Math.floor(Math.random() * snippets.length)];
      } else if (mode === 'distraction') {
        const resp = await fetch('https://api.quotable.io/random?minLength=100');
        const data = await resp.json();
        // Add random symbols and distractions
        content = data.content.split('').map(char => {
          if (Math.random() > 0.85) {
            const distractions = ['#', '@', '$', '%', '&', '*'];
            return char + distractions[Math.floor(Math.random() * distractions.length)];
          }
          return char;
        }).join('');
      } else {
        // Beginner mode - simple, easy sentences
        const beginnerSentences = [
          "The quick brown fox jumps over the lazy dog. This is a simple sentence for beginners.",
          "I love to code and learn new things every day. Practice makes perfect.",
          "The sun shines bright in the blue sky. Birds fly high above the clouds.",
          "Learning to type is fun and useful. Keep practicing to get better.",
          "Hello world! This is a beginner typing test. Take your time and be accurate.",
          "The cat sat on the mat. The dog ran in the park. Simple words are easy to type.",
          "Type slowly at first. Speed will come with practice. Focus on accuracy.",
          "Good typing skills help you work faster. Start slow and build your speed."
        ];
        content = beginnerSentences[Math.floor(Math.random() * beginnerSentences.length)];
      }
      setSentence(content);
    } catch (error) {
      console.error("Failed to fetch content", error);
      setSentence("The quick brown fox jumps over the lazy dog. Typing is fun and practice makes perfect.");
    }
  }

  useEffect(() => {
    if (gameStatus === 'start') {
      fetchContent()
      setText('')
      inputRef.current?.focus()
    }
  }, [gameStatus, mode])

  // Revised Handle Change with WPM calculation
  const startTimeRef = useRef(null)

  const handleInput = (e) => {
    const val = e.target.value
    setText(val)

    if (gameStatus === 'start') {
      startGame()
      startTimeRef.current = Date.now()
    }

    if (!startTimeRef.current) startTimeRef.current = Date.now()

    const timeElapsedSec = (Date.now() - startTimeRef.current) / 1000
    const timeElapsedMin = timeElapsedSec / 60

    let correct = 0
    let errs = 0
    for (let i = 0; i < val.length; i++) {
      if (val[i] === sentence[i]) correct++
      else errs++
    }

    const wordsTyped = val.trim().split(/\s+/).filter(w => w.length > 0).length
    const currWpm = timeElapsedMin > 0 ? wordsTyped / timeElapsedMin : 0
    const currAcc = val.length > 0 ? (correct / val.length) * 100 : 0

    updateStats(currWpm, currAcc, errs, wordsTyped, timeElapsedSec)
  }

  return (
    <div className='typing-main' style={{ position: 'relative' }}>
      <div className="sentence-display" style={{
        fontFamily: mode === 'programming' ? 'monospace' : 'inherit',
        filter: mode === 'distraction' ? 'blur(0.5px)' : 'none'
      }}>
        {sentence.split('').map((char, index) => {
          let color = ''
          if (index < text.length) {
            color = text[index] === char ? 'correct' : 'incorrect'
          }
          return <span key={index} className={color}>{char}</span>
        })}
      </div>

      <div className="input-area">
        <textarea
          ref={inputRef}
          value={text}
          onChange={handleInput}
          placeholder="Click start to begin the test..."
          disabled={gameStatus === 'finished'}
          className="typing-textarea"
          style={{ fontFamily: mode === 'programming' ? 'monospace' : 'inherit' }}
        />
        <div className='timer-circle'>
          <span>{timer}</span>
        </div>
      </div>

       <div className='typing-button'>
        <button className='start-btn' onClick={startGame} disabled={gameStatus === 'playing'}>Start Test</button>
        <button className='submit-btn' onClick={finishGame} disabled={gameStatus !== 'playing'}>Submit</button>
        <button className='reset-btn' onClick={resetGame}>Reset</button>
       </div>
    </div>
  )
}
export default TypingBox
