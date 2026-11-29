import './Contact.css'

const Contact = () => {
    return(
      <div className="contact-page">
        <h1>Yhteystiedot</h1>
        <div className='contact-grid'>
          <div className='contact-card'>
            <p>K-Ohjus Automation</p>
            <p>Espoo</p>
            <p>+35840 7964447</p>
            <p>laitinentee@gmail.com</p>
            <a href='https://github.com/Koiraohjus'>GitHub</a>
          </div>
          <div className='contact-card'>
            <p>Yhteistyö</p>
            <p>Tarjoan palveluita automaatio- ja ohjelmistokehitykseen liittyen</p>
          </div>
        </div>
      </div>
    )
}

export default Contact