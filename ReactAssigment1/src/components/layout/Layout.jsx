import React from 'react'
import MyNavbar from '../navbar/MyNavbar'
import { Outlet } from 'react-router-dom'
import { Footer } from 'flowbite-react'

export default function Layout() {
  return (
    <div dir='rtl'>
      <MyNavbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
