import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import dashboard from './pages/Dashboard'
import heroImg from './assets/hero.png'
import './App.css'
import Dashboard from './pages/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <Dashboard />

    </>
  )
}

export default App
