import React, { useContext } from 'react'
import { ThemDataContext } from '../context/ThemeContext'

 const Nav2 = () => {
  // const data = useContext(ThemDataContext)
  const [theme, setTheme] = useContext(ThemDataContext)
     console.log(theme)
   
  return (
    <div>
        <h4>Home</h4>
        <h4>About</h4>
        <h4>Contact</h4>
        <h4>Product</h4>
     {/**   <h4>{data}</h4> */}
    </div>
  )
}
export default Nav2
