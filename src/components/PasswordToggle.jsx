
import { useState } from 'react'
import './PasswordToggle.css'

function PasswordToggle() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const togglePassword = () => {
    setShowPassword(!showPassword)
  }

  return (
    <div className="password-card">
      <h1>Show / Hide Password</h1>

      <label>Password</label>

      <div className="password-input">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button
          type="button"
          onClick={togglePassword}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? '🙈' : '👁'}
        </button>
      </div>

      {password === '' && (
        <p className="error-message">
          Password cannot be empty
        </p>
      )}

      <p className="status">
        type = "{showPassword ? 'text' : 'password'}"
        <br />
        showPassword = {String(showPassword)}
      </p>
    </div>
  )
}

export default PasswordToggle
