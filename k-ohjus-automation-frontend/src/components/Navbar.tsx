import { NavLink } from 'react-router-dom'
import './Navbar.css'
import logo from '../assets/header.png'

const Navbar = () => {

  return(
    <div className='navbar'>
      <img src={logo} className='logo'/>
      <div className='navbar-links'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/references">References</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </div>
  )
}

export default Navbar