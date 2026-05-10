import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import AppRoutes from './router/AppRoutes'
import { ToastContainer } from 'react-toastify'

function App() {
  

  return (
     <>
     <ToastContainer></ToastContainer>
        <AppRoutes></AppRoutes>    
    </>
  )
}

export default App
