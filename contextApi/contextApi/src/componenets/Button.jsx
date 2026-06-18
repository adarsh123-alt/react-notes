import React, { useContext } from 'react'
import { ThemDataContext } from '../context/ThemeContext'

 const Button = () => {
    const [theme,setTheme] = useContext(ThemDataContext)
    const changeTheme=()=>{
       setTheme('dark')
    }
  return (
    <div>
        <button onClick={changeTheme}
        className='bg-black text-white py-2 px-5 text-xl'>click</button>
    </div>
  )
}
export default Button