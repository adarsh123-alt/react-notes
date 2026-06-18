import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFund from './pages/NotFund'
import Men from './pages/Men'
import Woman from './pages/Woman'
import Kids from './pages/Kids'
import Courses from './pages/Courses'
import CoursesDeatil from './pages/CoursesDeatil'
import Navbar2 from './components/Navbar2'

function App() {
  
  return (
    <>
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:id' element={<CoursesDeatil/>}/>
        <Route path='/contact' element={<Contact/>}>
        <Route path='men' element={<Men/>}/>
        <Route path='woman' element={<Woman/>}/>
        <Route path='kids' element={<Kids/>}/>
        </Route>
        
        <Route path='*' element={<NotFund/>}/>
      </Routes>
      <Footer/>
    </div>
    </>
  )
}

export default App
