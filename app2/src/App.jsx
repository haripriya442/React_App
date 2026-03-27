import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import StateBasics from './components/StateBasics'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Text from './components/Text'
import Counter from './components/Counter'
import DataForm from './components/DataForm'
import FormData from './components/FormData'
import UserData from './components/UserData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<StateBasics/>}/>
      <Route path='/t' element={<Text/>}/>
      <Route path='/c' element={<Counter/>}/>
      <Route path='/d' element={<DataForm/>}/>
      <Route path='/f' element={<FormData/>}/>
      <Route path='/u' element={<UserData/>}/>

    </Routes>
  
  </BrowserRouter>
    </>
  )
}

export default App
