import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right'
      className='h-full flex gap-10 rounded-4xl w-full p-6 overflow-x-auto scroll-smooth
        snap-x snap-mandatory'
    >
      {props.users.map((elem, idx) => (
        <RightCard
          key={idx}
          id={idx + 1}
          img={elem.img}
          tag={elem.tag}
          intro={elem.intro}
          color={elem.color}
          className='snap-center hover:scale-105 hover:shadow-xl transition-transform duration-300'
        />
      ))}
    </div>
  )
}
export default RightContent
