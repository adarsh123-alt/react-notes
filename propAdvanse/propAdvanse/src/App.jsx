
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
const [theme,setTheme]=useState('light')
  return (
    <>
      <div>
        <h1>theme is{theme}</h1>
      </div>
      <Navbar theme={theme} setTheme={setTheme}/>
    </>
  )
}

export default App
