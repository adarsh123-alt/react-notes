import React, { useContext } from 'react'
import { ThemDataContext } from '../context/ThemeContext'

 const Navbar = () => {
  const [theme, setTheme]  = useContext(ThemDataContext)
   console.log(theme)
   // const data = useContext(ThemDataContext)
  return (
    <div className='text-red-700 bg-black '>
        <h1>Adarsh pandey</h1>
        <h1>{theme}</h1>
    </div>
  )
}
export default Navbar