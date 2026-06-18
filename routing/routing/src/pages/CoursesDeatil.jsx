import React from 'react'
import { useParams } from 'react-router-dom'

 const CoursesDeatil = () => {
    const pares=useParams()// dynamic
    console.log(pares);
  return (

    <div>CoursesDeatil</div>
  )
}
export default CoursesDeatil  