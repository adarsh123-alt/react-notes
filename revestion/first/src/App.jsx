import { useState } from "react";

function App() {
  const [name, setName] = useState({ name: "Adarsh Pandey", age: 20 });
  const [inputValue, setInputValue] = useState("");
  const [ageValue, setAge] = useState("");
  const [img, setImg] = useState("https://randomuser.me/api/portraits/men/10.jpg");

  const change = () => {
    const newName = { ...name };
    newName.name = inputValue;
    newName.age = ageValue;

    setName(newName);

    // random image change
    const random = Math.floor(Math.random() * 90);
    setImg(`https://randomuser.me/api/portraits/men/${random}.jpg`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center">

        {/* Image */}
        <img
          src={img}
          alt="user"
          className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-500"
        />

        {/* Name Age */}
        <h2 className="text-2xl font-bold text-gray-800">{name.name}</h2>
        <p className="text-gray-500 mb-4">Age: {name.age}</p>

        {/* Inputs */}
        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full border p-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          placeholder="Enter Age"
          onChange={(e) => setAge(e.target.value)}
          className="w-full border p-2 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Button */}
        <button
          onClick={change}
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold transition duration-300 hover:bg-blue-700 hover:scale-105"
        >
          Update User
        </button>
      </div>

    </div>
  );
}

export default App;