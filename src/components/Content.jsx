
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

function Content() {
  const { theme } = useContext(ThemeContext)

  return (
    <main className="content">
      <h1>Welcome!</h1>

      <p>
        This content area also changes colour when the theme is toggled.
      </p>

      <span className="component-badge">
        &lt;Content/&gt;
      </span>
    </main>
  )
}

export default Content
