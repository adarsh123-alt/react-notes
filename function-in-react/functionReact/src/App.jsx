import './App.css'
import { useState } from 'react';
// use async chata hai linee by line nahi chalata hai
// useState ek hook hai jo functional component me state manage karne ke liye use hota hai
function App() {
  const [num, setA] = useState(0);
  const inc=()=>{
    setA(num+1);
  }
  const dec=()=>{
    if(num>0){
      setA(num-1);
    }
  }
  const [user, setUser] = useState({ name: "John", age: 30 });

  const btnClick = () => {
    const newUser={...user};
    newUser.name="Smith"; 
    newUser.age=25;
    setUser(newUser);
  };

  const [number,setUsers]=useState([10,20,30,40])
  const btn=()=>{
    const newArray=[...number];
    newArray.push(66);
    setUsers(newArray)
  }
  const [Num,setNumbers]=useState({username:"John",age:30});
  // batch updating
  const botton=()=>{
    setNumbers(prev=>({...prev,username:"Smith"}));
    setNumbers(prev=>({...prev,age:25}));
  }
  const [count,setNum]=useState(10);
  const bt =()=>{
  //  setNum(count+1);
   // setNum(count+1);
   //  setNum(count+1);
   setNum(prev=>prev+1);
   setNum(prev=>prev+1);
   setNum(prev=>prev+1);
  }
 

  return (
    <><div>
      <button onClick={bt}>Batch Update</button>
      <h1> this is value of {count}</h1>
      <button onClick={botton}>Batch Update</button>
      <h1>{Num.username}</h1>
      <h2>{Num.age}</h2>
      <button onClick={btn}>click </button>
      <h3>{number}</h3>
      <button onClick={btnClick}>Update User</button>
      <h2>Name: {user.name}</h2>
      <p>Age: {user.age}</p>
    </div>

    <h1 className='bg-black text-white py-10 px-10 my-10 mx-10'> vale is {num}</h1>
    <button className='bg-black text-white py-10 px-10 my-10 mx-10' onClick={inc}>increment</button>
    <button className='bg-black text-white py-10 px-10 my-10 mx-10' onClick={dec}>decrement</button>
    </>
  )
}

export default App
