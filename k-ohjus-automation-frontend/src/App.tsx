import { BrowserRouter, Routes, Route} from 'react-router-dom'
const x: string = 123
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import References from './pages/References'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import Login from './pages/Login'

const App = () => {

  return(
    <div className="app">
      <BrowserRouter>
        <Navbar />
        <main className='main'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/references" element={<References />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
