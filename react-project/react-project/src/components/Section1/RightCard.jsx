import React from 'react'
import RightCardContent from './RightCardContent';
const RightCard = (props) => {
  return (
    <div className=' shrink-0 overflow-hidden h-full w-80 relative rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img} alt='' />
      <RightCardContent tag={props.tag} id={props.id} intro={props.intro} color={props.color} />
    </div>
  )
}
export default RightCard
