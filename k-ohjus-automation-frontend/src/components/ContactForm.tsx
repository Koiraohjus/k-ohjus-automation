import './ContactForm.css'
import { useState} from 'react'

const ContactForm = () => {
    const [name, setName] = useState('')
    const [company, setCompany] = useState('')
    const [number, setNumber] = useState('')
    const [email, setEmail] = useState("")
    const [message, setMessage] =useState('')

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault()
        
    }

    return(
    
    <form onSubmit={handleSubmit} className='contact-form'>
        <label>Nimi</label>
        <br/>
        <input type='text' value={name} onChange={({target}) => setName(target.value)}></input>
        <label>Yritys</label>
        <br/>
        <input type='text' value={company} onChange={({target}) => setCompany(target.value)}></input>
        <label>Puhelin</label>
        <br/>
        <input type='tel' value={number} onChange={({target}) => setNumber(target.value)}></input>  
        <label>Sähköposti</label>
        <br/>
        <input type='email' value={email} onChange={({target}) => setEmail(target.value)}></input>
        <label>Viesti</label>
        <br/>
        <textarea value={message} onChange={({target}) => setMessage(target.value)}></textarea>
        <button type='submit'>Lähetä</button>
    </form>
    )
}

export default ContactForm