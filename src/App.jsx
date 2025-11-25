import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Base from './pages/Base'
import Primary from './pages/Primary'
import Secondary from './pages/Secondary'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 style={{marginLeft:'500px'}}>HELLO</h1>
    <Routes>
     
      <Route  element={<Base/>} index  />
      <Route  element={<Primary/>} path='/prime'  />
      <Route  element={<Secondary/>} path='/second'  />
    </Routes>
    </>
  )
}

export default App
