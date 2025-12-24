import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar/Navbar'
import Footer from './component/Footer/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import About from './component/About/About'
import Contact from './component/Contact/Contact'
import Portfolio from './component/Portfolio/Portfolio'

let route= createBrowserRouter([
  {path:'/startFramework/',element:<Layout/>,children:[
    {index:true,element:<About/>},
    {path:'about',element:<About/>},
    {path:'contact',element:<Contact/>},
    {path:'portfolio',element:<Portfolio/>},
  ]}
])
function App() {
  

  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
