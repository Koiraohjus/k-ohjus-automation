import {useState, useEffect} from 'react'
import { getContacts, toggleHandled } from '../services/ContactService'
import './Admin.css'

interface Contact {
  id: number
  name: string
  company: string
  phone: string
  email: string
  message: string
  created_at: string
  handled: boolean
}

const Admin = () => {
  const [contacts, setContacts] = useState<Contact[]>([])

  useEffect(() => {
    const fetchContacs = async() =>{
      const data = await getContacts()
      setContacts(data)
    } 
    fetchContacs()
  }, [])

  const handleToggle = async (id: number) =>{
    await toggleHandled(id)

    const data = await getContacts()
    setContacts(data)
  }

  return(
        <div className="admin-page">
      <h1>Yhteydenotot</h1>

      {contacts.map(contact => (
        <div key={contact.id} className="contact-card">
          <h3>{contact.name}</h3>

          <p>
            <strong>Yritys:</strong> {contact.company}
          </p>

          <p>
            <strong>Puhelin:</strong> {contact.phone}
          </p>

          <p>
            <strong>Sähköposti:</strong> {contact.email}
          </p>

          <p>
            <strong>Viesti:</strong>
          </p>

          <p>{contact.message}</p>

          <p>
            <strong>Lähetetty:</strong>{' '}
            {new Date(contact.created_at).toLocaleString()}
          </p>

          <p>
            <strong>Käsitelty:</strong>{' '}
            <span
              className={
                contact.handled
                  ? 'handled'
                  : 'not-handled'
              }
            >
              {contact.handled ? 'Kyllä' : 'Ei'}
            </span>
          </p>
          <button onClick={() => handleToggle(contact.id)}>
            {contact.handled
              ? 'Palauta käsittelemättömäksi'
              : 'Merkitse käsitellyksi'}
          </button>
        </div>
      ))}
    </div>
  )
}

export default Admin