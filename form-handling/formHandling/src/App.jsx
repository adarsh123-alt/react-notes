import './App.css'
import { useState } from 'react';
function App() {
  {/*
  const  submitHandler=(e)=>{
    e.preventDefault();
    console.log(e.target.name.value);
  }
    
  
   const  submitHandler=(e)=>{
    e.preventDefault();
    console.log("sumit form");
  */}
const [text, setText] = useState('');
const  submitHandler=(e)=>{
    e.preventDefault();
    console.log("sumit form",text);

    setText('');
  }
  
  return (
    <>
      <div>
        {/*
        <form onSubmit={submitHandler} className="flex flex-col items-center justify-center h-screen">
          <input name="name" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder='Enter your name' /> 
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-10" type='submit'>Submit</button> 
        </form> ]
            <form onSubmit={(e)=>{
          submitHandler(e);
        }} className="flex flex-col items-center justify-center h-screen">
          <input name="name" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder='Enter your name' /> 
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-10" type='submit'>Submit</button> 
        </form>
        
        
        */}

  <form onSubmit={(e)=>{
    submitHandler(e);
  }}>
        <input value={text} name="name" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" placeholder='Enter your name' 
        onChange={(e)=>{
          setText(e.target.value)
        }}
        
        /> 
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-10" type='submit'>Submit</button> 
          </form>

        </div>
    </>
  )
}

export default App
  