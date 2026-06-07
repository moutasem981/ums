import React from 'react'
import Navbar from '../components/navbar/Navbar'
import { Outlet } from 'react-router'

export default function Mainlayout() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}
