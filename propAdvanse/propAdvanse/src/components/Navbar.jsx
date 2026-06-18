import React from 'react'

 const Navbar = (props) => {
    function change(){
        props.setTheme('Dark')
    }
  return (
    <div>
        <button onClick={change}>  Change them</button>
    </div>
  )
}
export default Navbar
