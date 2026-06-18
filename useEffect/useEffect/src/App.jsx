import './App.css'
import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
function App() {
  {/**  const [num, setnum] = useState(0)
  const [num2, setnum2] = useState(100);
  useEffect(function(){
    console.log("welcome");
  },[num])
   */
  const [a, seta] = useState(0)
  const [b, setb] = useState(0)
  function aChanging(){
    console.log("A")
  }
  function bChanging(){
    console.log("B")
  }
  useEffect(function(){
    aChanging()
    console.log("useEffect")
  },[a])
  return (
    <>
    {/**
    <h1>the value of num:  {num}</h1>
    <br/>
    <h1>the value of num2:   {num2}</h1>
      <button onMouseEnter={()=>{
        setnum(num+1)
      }}
      onMouseLeave={()=>{
        setnum2(num2+10)
      }}
      
      >click</button>
       */}
       <div>
        <h1>A is{a}</h1>
        <h1>B is {b}</h1>
        <button onClick={()=>{
          seta(a+1);
        }}
        > Change A
        </button><br/>
        <button onClick={()=>{
          setb(b-1);
        }}
        > Change B
        </button>
       </div>

    </>
  )
}
}
export default App
