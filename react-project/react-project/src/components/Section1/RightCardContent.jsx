import React from 'react'
import { ArrowRight } from 'lucide-react';

// content overlay for the card; fades in with a backdrop blur on hover
const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between
                    bg-black bg-opacity-40 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300'>
      <h2 className='bg-white rounded-full text-2xl font-bold h-12 w-12 flex justify-center items-center'>
        {props.id}
      </h2>
      <p className='text-lg leading-normal text-white py-10'>{props.intro}</p>
      <div className='flex justify-between'>
        <button style={{backgroundColor:props.color}} className=' text-black font-semibold px-7 py-3 rounded-full  '>{props.tag}</button>
        <button className='bg-blue-600 text-white font-semibold px-4 py-3 rounded-full'>
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}
export default RightCardContent