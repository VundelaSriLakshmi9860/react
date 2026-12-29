
import { useState, useEffect } from 'react'
import './DigitalClock.css'

function DigitalClock() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [])

  const hours = String(currentTime.getHours()).padStart(2, '0')
  const minutes = String(currentTime.getMinutes()).padStart(2, '0')
  const seconds = String(currentTime.getSeconds()).padStart(2, '0')

  const formattedDate = currentTime.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <div className="clock-card">
      <div className="time-display">
        <span className="hours">{hours}</span>
        <span className="colon">:</span>
        <span className="minutes">{minutes}</span>
        <span className="colon">:</span>
        <span className="seconds">{seconds}</span>
      </div>

      <p className="date-display">{formattedDate}</p>

      <p className="subtitle">Updates every second</p>
    </div>
  )
}

export default DigitalClock
