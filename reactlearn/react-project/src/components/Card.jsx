import React from 'react'
import { Bookmark } from 'lucide-react'
export const Card = (props) => {
  return (
    /*
    <div className="parent">
      <div className="card">
          <img src={props.img} alt="Profile" />
          <h1>{props.user}</h1>
          <p>Age: {props.age}</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati earum maxime cupiditate illo delectus? Officiis vitae, unde delectus nostrum eligendi corrupti deleniti recusandae repudiandae voluptas sequi expedita soluta, cumque quidem.</p>
          <button> view profile</button>
        </div>
        </div>
         <>
       <div className="parent">
           <div className="card">
             <div className="top">
               <img src="data:image/webp;base64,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" alt="Profile" />
               <button>Save <Bookmark size={20} /></button>
             </div>
             <div className="center">
               <h3>{props.companyName} <span>{props.datePosted}</span></h3>
               <h2> {props.post}</h2>
               <div>
                 <h4> {props.tag1}</h4>
                 <h4> {props.tag2}</h4>
               </div>
             </div>
             <div className="bottom">
               <div>
                 <div>
                   <h3>{props.pay}</h3>
                   <p>{props.location}</p>
                 </div>
                 <button>Apply </button>
               </div>
             </div>
           </div>
           </div>
       </>
        */
       <>
       <h3 className='h-screen w-full bg-red-300'> </h3>
       </>
      
  )
}
export default Card