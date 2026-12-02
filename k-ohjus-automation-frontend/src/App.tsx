import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Admin from './pages/Admin'

import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import References from './pages/References'
import Contact from './pages/Contact'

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
            <Route path="/Admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
