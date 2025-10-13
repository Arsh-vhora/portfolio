import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import MainLayout from "./components/MainLayout"
import Landing from "./components/Landing"


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Landing/>} />
        </Route>

        {/* <Route>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /></ProtectedRoute>} />
          </Route>
        </Route> */}
      </Routes>
    </BrowserRouter>

  )
}

export default App
