import { use, useState } from 'react';
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [detail, setDetail] = useState('')
  const [notes, setNotes] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
    const copyNotes = [...notes];
    copyNotes.push({
      text,
      detail
    })
    setNotes(copyNotes);
    setText('');
    setDetail('');


  }
  
  const deleteNote=(idx)=>{
    const copyTask=[...notes]
    copyTask.splice(idx,1)

    setNotes(copyTask)
  }
  
  return (
    <div className="p-10 max-w-6xl mx-auto">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">Add Notes</h1>

      {/* Form */}
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className="flex flex-col gap-4 w-full sm:w-96 mb-10">

        <input
        value={text}
        onChange={(e)=>{
          setText(e.target.value)
        }}
          type="text"
          placeholder="Enter Notes Heading"
          className="border border-gray-300 p-2 rounded"
        />

        <textarea
        value={detail}
        onChange={(e)=>{
          setDetail(e.target.value)
        }}
          placeholder="Write Detail"
          className="border border-gray-300 p-2 rounded h-24"
        ></textarea>

        <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded">
          Add Note
        </button>

      </form>

      {/* Notes Section */}
      <h2 className="text-xl font-semibold mb-4">Your Notes</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {notes.map(function(elem,idx){
            return <div key={idx} className="bg-blue-100 p-4 rounded-xl h-52 w-40">
              <h3>{elem.text}</h3>
              <textarea name="" id="">
                {elem.detail}
              </textarea>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full bg-red-500 text-white'>delte note</button>
            </div>
          })}
      </div>

    </div>
  );
}

export default App;