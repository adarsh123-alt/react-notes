import React from 'react'
import { Link } from 'react-router-dom'

 const Navbar = () => {
  return (
     <div className='flex justify-between bg-cyan-900 py-4 px-8 '>
        <h2 className='text-lg font-bold '>Adarsh pandey</h2>
        <div className='flex gap-10 '>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
            <Link to='/courses'>Courses</Link>
            {/**
            <a className='text-lg font-bold ' href='/'>Home</a>
            <a className='text-lg font-bold ' href='/about'>About</a>
            <a className='text-lg font-bold ' href='/contact'>Contact</a>
             */}
        </div>
    </div>
  )
}
export default Navbar