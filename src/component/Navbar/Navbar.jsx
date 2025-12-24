import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
      <nav >
       <div className='navbar container py-4'>
         <h4 >START FRAMEWORK</h4>
        <ul className='mx-5'>
          <li ><NavLink to='about'>ABOUT</NavLink></li>
          <li className='px-3'><NavLink to='portfolio'>PORTFOLIO</NavLink></li>
          <li><NavLink to='contact'>CONTACT</NavLink></li>
        </ul>
       </div>
      </nav>
    </>
  )
}
