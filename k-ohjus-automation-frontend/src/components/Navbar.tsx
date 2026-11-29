import { NavLink } from 'react-router-dom'
import './Navbar.css'
import logo from '../assets/header.png'

const Navbar = () => {

  return(
    <div className='navbar'>
      <img src={logo} className='logo'/>
      <div className='navbar-links'>
        <NavLink to="/">Koti</NavLink>
        <NavLink to="/services">Palvelut</NavLink>
        <NavLink to="/references">Referenssit</NavLink>
        <NavLink to="/contact">Yhteys</NavLink>
      </div>
    </div>
  )
}

export default Navbar