
import './App.css'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Navigation from './pages/Navigation'
import Home from './pages/Home'
import Footer from './pages/Footer'
import Login from './pages/Login'
import Register from './pages/Register'
import Favourites from './pages/Favourites'
import About from './pages/About'




function App() {


  return (
    <>
   


        <Header />
        <Navigation />
        
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Register/>} />
          <Route path="/favourites" element={<Favourites/>} />
        </Routes>

        <Footer />
       
    </>
  )
}

export default App
