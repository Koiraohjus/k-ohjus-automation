import './Contact.css'
import ContactForm from '../components/ContactForm'
import { useTranslation } from "react-i18next"

const Contact = () => {
  const { t } = useTranslation()
    return(
      <div className="contact-page">
        <h1>{t("contactPage.title")}</h1>
        <div className='contact-grid'>
          <div className='contact-card'>
            <p>K-Ohjus Automation</p>
            <p>Espoo</p>
            <p>+358 41 7964447</p>
            <p>laitinentee@gmail.com</p>
            <a href='https://github.com/Koiraohjus'>GitHub</a>
          </div>
          <div className='contact-card'>
            <p>{t("contactPage.contact")}</p>
            <ContactForm/>
          </div>
        </div>
      </div>
    )
}

export default Contact