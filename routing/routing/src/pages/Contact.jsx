import React from 'react'
import { Link, Outlet } from 'react-router-dom'
const Contact = () => {
  return (
    <div>
      <div className='flex justify-center gap-10 py-4'>
        <Link className='text-xl font-bold' to='/contact/men' >Man</Link>
        <Link to='/contact/woman'>Woman</Link>
        <Link to='/contact/kids'>Kids</Link>
      </div>
      <Outlet/>
    </div>
    
  )
}
export default Contact
