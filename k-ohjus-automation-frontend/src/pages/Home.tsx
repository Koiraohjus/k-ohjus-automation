import logo from '../assets/logohome.png'
import './Home.css'

const Home = () => {
    return (
      <div className="home">
        <div className="hero-text">
          <h1>K-Ohjus Automation</h1>
          <p className='hero-subtitle'>Älykkäitä automaatio- ja ohjelmistoratkaisuja.</p>
          <p>Yhdistämme automaatiotekniikan ja ohjelmistokehityksen osaamisen tarjotaksemme 
            luotettavia ratkaisuja teollisuuden ja digitaalisten palveluiden tarpeisiin.</p>
          
        </div>
        <div className="hero-image">
          <img src={logo}/>
        </div>
      </div>
    )
}

export default Home