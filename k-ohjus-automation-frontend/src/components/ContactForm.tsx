import './ContactForm.css'
import { useState } from 'react'
import { createContact } from '../services/ContactService'

const ContactForm = () => {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    if (
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      setError('Täytä pakolliset kentät')
      return
    }

    const newContact = {
      name,
      company,
      phone,
      email,
      message
    }

    try {
      setError('')
      setSuccess('')

      await createContact(newContact)

      setSuccess(
        'Kiitos yhteydenotostasi! Palaamme asiaan mahdollisimman pian.'
      )

      setName('')
      setCompany('')
      setPhone('')
      setEmail('')
      setMessage('')
    } catch {
      setError('Viestin lähetys epäonnistui')
    }
  }

  return (
    <div className="contact-form-container">
      <div className="contact-form-header">
        <h2>Pyydä tarjous tai kysy lisää</h2>
        <p>
          Kerro projektistasi tai jätä yhteydenottopyyntö.
          Pyrimme vastaamaan saman työpäivän aikana.
        </p>
      </div>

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

      <form
        onSubmit={handleSubmit}
        className="contact-form"
      >
        <div className="form-group">
          <label>Nimi *</label>
          <input
            type="text"
            value={name}
            onChange={({ target }) =>
              setName(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Yritys</label>
          <input
            type="text"
            value={company}
            onChange={({ target }) =>
              setCompany(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Puhelin</label>
          <input
            type="tel"
            value={phone}
            onChange={({ target }) =>
              setPhone(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Sähköposti *</label>
          <input
            type="email"
            value={email}
            onChange={({ target }) =>
              setEmail(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Viesti *</label>
          <textarea
            value={message}
            onChange={({ target }) =>
              setMessage(target.value)
            }
          />
        </div>

        <button type="submit">
          Lähetä viesti
        </button>
      </form>
    </div>
  )
}

export default ContactForm