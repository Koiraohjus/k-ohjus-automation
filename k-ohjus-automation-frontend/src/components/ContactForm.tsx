import './ContactForm.css'
import { useState} from 'react'
import { createContact } from '../services/ContactService'

const ContactForm = () => {
    const [name, setName] = useState('')
    const [company, setCompany] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState('')
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
console.log({
  name,
  email,
  success
})
    const handleSubmit = async (event: React.FormEvent) => {
      event.preventDefault()

      if(!name.trim() || !email.trim() || !message.trim() ){
        setError("Täytä pakolliset kentät")
        return
      }

      const newContact = {
        name,
        company,
        phone,
        email,
        message  
      }
      try{
        setError('')
        setSuccess('')
        await createContact(newContact)


  console.log('API OK')

  setSuccess('Viesti lähetetty onnistuneesti')

  console.log('SETTING EMPTY VALUES')

        setSuccess('Viesti lähetetty onnistuneesti')
        setName('')
        setCompany('')
        setPhone('')
        setEmail('')
        setMessage('')
      }catch {
        setError('Viestin lähetys epäonnistui')
      }
    }

    return(
      <div>
        {success && (
          <p className="success-message">
            {success}
          </p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit} className='contact-form'>
          <label>Nimi</label>
          <br/>
          <input type='text' value={name} onChange={({target}) => setName(target.value)}></input>
          <label>Yritys</label>
          <br/>
          <input type='text' value={company} onChange={({target}) => setCompany(target.value)}></input>
          <label>Puhelin</label>
          <br/>
          <input type='tel' value={phone} onChange={({target}) => setPhone(target.value)}></input>  
          <label>Sähköposti</label>
          <br/>
          <input type='email' value={email} onChange={({target}) => setEmail(target.value)}></input>
          <label>Viesti</label>
          <br/>
          <textarea value={message} onChange={({target}) => setMessage(target.value)}></textarea>
          <button type='submit'>Lähetä</button>
        </form>
      </div>
    )
}

export default ContactForm