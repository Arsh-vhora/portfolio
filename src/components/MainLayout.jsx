import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Team from "../components/Team"
export default function MainLayout() {
  return (

    <div >
      <Navbar/>
      
      <main className=' '>
        <Outlet/>  
      </main>
      <Team/>
      <Footer/>
    </div>
  )
}