import React, { createContext } from 'react'
import { useState } from 'react';
export const ThemDataContext=createContext()

 const ThemeContext = (props) => {
const [theme, setTheme] = useState('light');
  return (
    <div>
        {/**{props.children} 
        <ThemDataContext.Provider value='Adarsh'>
            {props.children}
        </ThemDataContext.Provider>
        */}
         <ThemDataContext.Provider value={[theme,setTheme]}>
            {props.children}
         </ThemDataContext.Provider>
        
    </div>
  )
}
export default ThemeContext;