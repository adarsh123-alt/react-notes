import './App.css'
import Page1contex from './components/Section1/Page1contex'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App() {
   const users = [
    {
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
      intro: "Building scalable and modern web applications using the latest frontend technologies.",
      tag: "Full Time",
      color: "#E3F2FD"
    },
    {
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
      intro: "Designing clean, user-focused interfaces with strong attention to detail.",
      tag: "Part Time",
      color: "#FCE4EC"
    },
    {
      img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
      intro: "Passionate about backend systems, APIs, and database optimization.",
      tag: "Remote",
      color: "#E8F5E9"
    },
    {
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
      intro: "Learning advanced programming concepts and building real-world projects.",
      tag: "Intern",
      color: "#FFF3E0"
    },
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      intro: "Focused on writing clean, maintainable, and efficient production-level code.",
      tag: "Mid Level",
      color: "#F3E5F5"
    },
    {
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      intro: "Creating impactful digital solutions that improve user experience.",
      tag: "Full Time",
      color: "#E0F7FA"
    },
    {
      img: "https://images.unsplash.com/photo-1552058544-f2b08422138a",
      intro: "Skilled in cloud infrastructure and continuous deployment systems.",
      tag: "Remote",
      color: "#F1F8E9"
    },
    {
      img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      intro: "Turning complex problems into simple, elegant software solutions.",
      tag: "Part Time",
      color: "#FFFDE7"
    }
  ];
  return (
    <>
      <div>
        <Section1 users={users} />
      <Section2 />
      </div>
    </>
    
  )
}

export default App
// atomic structure and 