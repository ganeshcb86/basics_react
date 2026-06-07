import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import MyComponent from './components/MyComponent'
import Button from './components/Button'
import Welcome from './components/Welcome'
import CounterApp from './components/CounterApp'
function App() {
  const [namethree, setNamethree]=useState("Shubham");
  const name = "Tech Amplifiers"
  const year = 2019
  const namethreenamea="Ganesh"
  const course="Spring"
  return (
    <div>
      <h1>I am learning React from {name}!!</h1>
      <p>Started in {year}</p>
      <MyComponent />
      <Button/>
      <Welcome namethree={namethree} course={course}/>
      <button onClick={()=>setNamethree("John")}>Update Name </button>
      <CounterApp name={name}/>
    </div>
  )
}

export default App
