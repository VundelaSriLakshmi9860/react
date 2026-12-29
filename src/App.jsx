
import Header from './components/Header'
import Content from './components/Content'
import { ThemeProvider, ThemeContext } from './components/ThemeContext'
import { useContext } from 'react'
import './App.css'

function AppLayout() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <Content />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppLayout />
    </ThemeProvider>
  )
}

export default App
