
import './App.css'
function App() {
  {/** 
 localStorage.setItem('user','Adarsh')
 localStorage.setItem('age','12')
 localStorage.setItem("friend",JSON.stringify(["Adarsh","Akash","Ankit"]));
 const x=localStorage.getItem("friend");
 let y=JSON.parse(x);
 console.log(y);
const count = {
  username :"Adarsh",
  age:12,
  city:"prayagraj"

}
 localStorage.setItem("user",localStorage.stringify(count))
 localStorage.clear();
 localStorage.removeItem('user')
*/}
const users={
  username:"Adarsh padney",
  age:21,
  city:"prayagraj"
}
localStorage.setItem("user",JSON.stringify(users))
const j=JSON.parse(localStorage.getItem('user'))
console.log(j);
  return (
    <>
       
    </>
  )
}

export default App
