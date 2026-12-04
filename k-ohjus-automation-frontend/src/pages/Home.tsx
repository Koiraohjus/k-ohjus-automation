import logo from '../assets/logohome.png'
import './Home.css'
import { useTranslation } from "react-i18next"

const Home = () => {
  const { t } = useTranslation()
    return (
      <div className="home">
        <div className="hero-text">
          <h1>K-Ohjus Automation</h1>
          <p className='hero-subtitle'>{t("hero.subtitle")}</p>
          <p>{t("hero.description")}</p>
        </div>
        <div className="hero-image">
          <img src={logo}/>
        </div>
      </div>
    )
}

export default Home