import './Services.css'

const Services = () => {
  return (
    <div>
      <h1>Palvelut</h1>
      <p>K-Ohjus Automation tarjoaa automaatio- ja ohjelmistopalveluita teollisuuden
        , kiinteistöautomaation ja digitaalisten järjestelmien tarpeisiin.
         Tavoitteena on toimittaa luotettavia, ylläpidettäviä ja asiakkaan vaatimuksia vastaavia
          ratkaisuja suunnittelusta käyttöönottoon.</p>
      <div className='services-grid'>
        <div className="service-card">
          <h2>Automaatiosuunnittelu</h2>
          <p>Automaatiojärjestelmien suunnittelu teollisuuden ja kiinteistöjen tarpeisiin.
             Suunnittelu toteutetaan huomioiden käytettävyys, laajennettavuus
              sekä järjestelmän elinkaaren aikainen ylläpidettävyys.</p>
        </div>
        <div className="service-card">
          <h2>PLC-ohjelmointi</h2>
          <p>PLC-ohjelmistojen kehitys, testaus ja käyttöönotto eri automaatioympäristöihin.
             Ratkaisut toteutetaan asiakkaan prosessivaatimusten mukaisesti turvallisuus ja luotettavuus huomioiden.</p>
        </div>
      <div className="service-card">
          <h2>HMI / SCADA</h2>
          <p>Käyttöliittymien, visualisointien ja valvomoratkaisujen suunnittelu.
             Selkeät ja käyttäjäystävälliset näkymät helpottavat prosessien hallintaa, valvontaa ja vianetsintää.</p>
        </div>
      <div className="service-card">
          <h2>Fullstack-kehitys</h2>
          <p>Modernien web-sovellusten ja rajapintojen kehitys React-, Node.js- ja tietokantateknologioilla.
             Ratkaisut voidaan toteuttaa aina käyttöliittymästä backend-järjestelmiin asti.</p>
        </div>  
      </div> 
    </div>
  )
}

export default Services