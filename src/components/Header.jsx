
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className="header">
      <h2>My App</h2>

      <span className="component-badge">
        &lt;Header/&gt;
      </span>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
      </button>
    </header>
  )
}

export default Header
