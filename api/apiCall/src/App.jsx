import './App.css'
function App() {
 
  async function getData(){
    const respose= await fetch("https://jsonplaceholder.typicode.com/users");
    console.log(respose)
  }
  const apiCall= async ()=>{
    const respose= await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await respose.json()
      //respose.json() return promise karta hai ke json hone mein time lagata hai islye code nextr step mein chala jata hai
      // promise resolve hone ke baad mein next step per enter karta hai
      console.log(data)
  }
  apiCall()
 {/**
  let bookPromice = new Promise(function (resolve, regect) {
    setTimeout(() => {
      let bookAvalible = true;
      if (bookAvalible) {
        resolve("book submit")
      }
      else {
        regect("not book submit")
      }
    },2000)
  })


  //bookPromice.catch(resolve => console.log(resolve))
   // .then(regect => console.log(regect))
   const resover = async ()=>{
    let result=await bookPromice;
    try{
      console.log(result)
    }
    catch{
      console.log(result)
    }
   }
   resover();
    */}
  return (
    <>

    </>
  )
}

export default App
