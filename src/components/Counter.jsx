
import { useState } from 'react'
import './Counter.css'

function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  const increase = () => {
    setCount(count + step)
  }

  const decrease = () => {
    setCount(Math.max(0, count - step))
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="counter-card">
      <h1>Counter</h1>

      <h2 className="count">{count}</h2>

      <div className="buttons">
        <button
          onClick={decrease}
          disabled={count === 0}
        >
          Decrease
        </button>

        <button onClick={reset}>
          Reset
        </button>

        <button onClick={increase}>
          Increase
        </button>
      </div>

      <div className="step-selector">
        <span>Step:</span>

        <button
          className={step === 1 ? 'active' : ''}
          onClick={() => setStep(1)}
        >
          1
        </button>

        <button
          className={step === 5 ? 'active' : ''}
          onClick={() => setStep(5)}
        >
          5
        </button>
      </div>
    </div>
  )
}

export default Counter
