import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1contex = (props) => {
  return (
    <div className='py-10 px-10 flex gap-10 h-screen'>
      
      {/* Left Side */}
      <div className='w-1/2'>
        <LeftContent />
      </div>

      {/* Right Side */}
      <div className='w-1/2 overflow-hidden'>
        <RightContent users={props.users} />
      </div>

    </div>
  )
}

export default Page1contex