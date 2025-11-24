import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './Components/Todo'
import Comments from './Components/Comments'

function App() {

  return (
    <>
      <Todo/>
      <Comments/>
    </>
  )
}

export default App
