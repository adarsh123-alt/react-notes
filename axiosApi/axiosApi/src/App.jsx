import './App.css'
import axios from 'axios'
import { useState } from 'react'
function App() {
  const [data, setdata] = useState([])

  const getdata = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    console.log(response)
    setdata(response.data)
  }
  return (
    <>
      <div>
        <button onClick={getdata}> Click me</button>
        <div>
          {data.map(function (elem,index) {
            return <h3 key={index}> userId: {elem.id}   Name:{elem.author} WIDTH MAN {elem.width} and height{elem.height}</h3>
          })}
        </div>
      </div>
    </>
  )
}

export default App
