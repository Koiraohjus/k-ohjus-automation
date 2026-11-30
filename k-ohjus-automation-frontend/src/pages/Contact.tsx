import './Contact.css'
import ContactForm from '../components/ContactForm'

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
            <p>Ota yhteyttä</p>
            <ContactForm/>
          </div>
        </div>
      </div>
    )
}

export default Contact