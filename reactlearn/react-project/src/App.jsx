import React from 'react'
import './App.css'
import Card from './components/card'
 const App = () => {
  /** 
   
    <Card user="Adarsh Pandey" age={25} img="https://images.unsplash.com/photo-1768815021727-dbed2f7d6aed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDc0fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D"/>
    <Card user="John Doe" age={30} img="https://images.unsplash.com/photo-1769116404486-9cb6ed1c444b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwMHw2c01WalRMU2tlUXx8ZW58MHx8fHx8"/>
    <Card user="Jane Smith" age={28} img="https://plus.unsplash.com/premium_photo-1767647884886-5b7edc82bef3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE0MXw2c01WalRMU2tlUXx8ZW58MHx8fHx8"/>
 const Array = [
  {
    name:"Adarsh Pandey",
    age:25
  },
  {
    name:"John Doe",
    age:30
  },
  {
    name:"Jane Smith",
    age:28
  },
  {
    name:"Alice Johnson",
    age:32
  },
  {
    name:"Bob Brown",
    age:27
  }
  ]
   Array.forEach(function(item){
    console.log(item.name,item.age)
  })
  Array.map(function(item){
    console.log(item.name,item.age)
  })
  
<div className="parent">
      {Array.map(function(item){
        return <User name={item.name} age={item.age}/>
      })}
    </div>
    {Array.map(function(item){
    return <Card />
  })}
  
 
  const jobopening = [
  {
    companyName: "TechSpark",
    brandLogo: "https://logo.clearbit.com/spotify.com",
    datePosted: "2026-02-10",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$25/hour",
    location: "Remote"
  },
  {
    companyName: "CodeNest",
    brandLogo: "https://logo.clearbit.com/github.com",
    datePosted: "2026-02-11",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$30/hour",
    location: "Mumbai"
  },
  {
    companyName: "InnoSoft",
    brandLogo: "https://logo.clearbit.com/google.com",
    datePosted: "2026-02-12",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$28/hour",
    location: "Bangalore"
  },
  {
    companyName: "NextGen Labs",
    brandLogo: "https://logo.clearbit.com/airbnb.com",
    datePosted: "2026-02-13",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$22/hour",
    location: "Delhi"
  },
  {
    companyName: "Cloudify",
    brandLogo: "https://logo.clearbit.com/amazon.com",
    datePosted: "2026-02-14",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$35/hour",
    location: "Hyderabad"
  },
  {
    companyName: "DataBridge",
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    datePosted: "2026-02-15",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$26/hour",
    location: "Pune"
  },
  {
    companyName: "AppWave",
    brandLogo: "https://logo.clearbit.com/facebook.com",
    datePosted: "2026-02-16",
    post: "Mobile App Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$27/hour",
    location: "Chennai"
  },
  {
    companyName: "CyberCore",
    brandLogo: "https://logo.clearbit.com/tesla.com",
    datePosted: "2026-02-17",
    post: "Cyber Security Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$32/hour",
    location: "Noida"
  },
  {
    companyName: "BrightTech",
    brandLogo: "https://logo.clearbit.com/netflix.com",
    datePosted: "2026-02-18",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$29/hour",
    location: "Kolkata"
  },
  {
    companyName: "VisionWare",
    brandLogo: "https://logo.clearbit.com/adobe.com",
    datePosted: "2026-02-19",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$31/hour",
    location: "Ahmedabad"
  }
];
console.log(jobopening)

  return (
    
    <div className="parent">
      {jobopening.map(function(item,index){
        console.log(index);
        return<div key={index}>
         <Card companyName={item.companyName} datePosted={item.datePosted} post={item.post} tag1={item.tag1} tag2={item.tag2} pay={item.pay} location={item.location}/>
         </div>
      })}
    </div>
    */
   return(
   <>
   <Card/>
   
   </>
     
   )
}
export default App
