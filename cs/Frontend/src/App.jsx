import { useState } from 'react'
import './App.css'
import Login from './components/login'
import { Route, Routes,Navigate} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
  <Route path="/" element={<Navigate to="/login" />} />
  <Route path="/login" element={<Login />} />
</Routes>

    </>
  )
}

export default App
