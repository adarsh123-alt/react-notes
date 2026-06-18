import axios from "axios"
import './App.css'
import { useEffect, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
function App() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1)
  const getData = async () => {
    //https://picsum.photos/v2/list?page=2&limit=100

    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setUserData(response.data)
  }
  useEffect(function () {
    getData()  
  }, [index])

  let printUserData = <h3 className="text-gray-400 text-xs">no user avialble</h3>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx}>
        <a href={elem.url} target="_black">
          <div
            className="bg-white text-black w-56 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          > <LazyLoadImage    
              className="h-40 w-full object-cover"
              src={elem.download_url}
              alt="image"
              effect="blur"
            
          />

            <div className="p-3">
              <h2 className="font-semibold text-lg">
                {elem.author}
              </h2>
            </div>

          </div>
        </a>
      </div>
    })
  }

  return (
    <>
      <div className="bg-black min-h-screen p-6 text-white">
        <div className="flex flex-wrap gap-6">
          {printUserData}
        </div>
        <div className="flex justify-center items-center py-4 gap-6">
          <button
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1)
            }}}
            className="bg-amber-400 cursor-pointer text-sm h-7 active:scale-95 text-black rounded px-4">Previous</button>
          <h4>{index}</h4>
          <button
            onClick={() => {
              setIndex(index + 1)
            }}
            className="bg-amber-400 cursor-pointer text-sm h-7 active:scale-95 text-black rounded px-4">Next</button>
        </div>
      </div>
    </>
  )
}

export default App

