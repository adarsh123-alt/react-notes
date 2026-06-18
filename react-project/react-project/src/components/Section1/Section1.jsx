import React from 'react'
import Navbar from './Navbar'
import Page1contex from './Page1contex'

 const Section1 = (props) => {
  return (
    <div className=' w-full'>
      <Navbar/>
      <Page1contex users={props.users}/>
    </div>
  )
}
export default Section1
