import { NavLink } from 'react-router-dom'
import './Navbar.css'
import logo from '../assets/header.png'
import { useTranslation } from "react-i18next"
import i18n from '../i18n'

const Navbar = () => {
  const { t } = useTranslation()

  return (
    <div className='navbar'>
      <img src={logo} className='logo' />

      <div className='navbar-links'>
        <NavLink to="/">{t("nav.home")}</NavLink>
        <NavLink to="/services">{t("nav.services")}</NavLink>
        <NavLink to="/references">{t("nav.projects")}</NavLink>
        <NavLink to="/contact">{t("nav.contact")}</NavLink>
      </div>

      <div className="language-selector">
        <button
          onClick={() => i18n.changeLanguage("fi")}
        >
          🇫🇮
        </button>

        <button
          onClick={() => i18n.changeLanguage("en")}
        >
          🇬🇧
        </button>
      </div>
    </div>
  )
}

export default Navbar