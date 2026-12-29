
import { useState } from 'react'
import DigitalClock from './components/DigitalClock'
import './App.css'

function App() {
  const [showClock, setShowClock] = useState(true)

  const toggleClock = () => {
    setShowClock(!showClock)
  }

  return (
    <div className="app">
      <h1>Digital Clock</h1>

      {showClock && <DigitalClock />}

      <button className="toggle-btn" onClick={toggleClock}>
        {showClock ? 'Hide Clock' : 'Show Clock'}
      </button>

      <p className="helper-note">
        Hiding the clock unmounts the component, so the interval
        must be cleared in the cleanup function.
      </p>
    </div>
  )
}

export default App
