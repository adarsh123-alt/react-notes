import React from 'react'
import { Link } from 'react-router-dom';
 const Navbar = () => {
  return (
    <div className='nav'>
      <h2>Adarsh</h2>
      <div>
        {/** 
        <a href='/'>Home</a>
        <a href='/About'>About</a>
        <a href='/Contact'>contact</a>
        reacrt aap ko href ke jaga link tag provide karta hai 
        */}
        <Link to='/'>Home</Link>
        <Link to='/About'>About</Link>
        <Link to='/Contact'>Contact</Link>
        <Link to='/Product'>Product</Link>
      </div>
      </div>
  )
}
 export default Navbar;
