import './ContactForm.css'
import { useState } from 'react'
import { createContact } from '../services/ContactService'
import { useTranslation } from "react-i18next"

const ContactForm = () => {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const { t } = useTranslation()

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    if (
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      setError(t("contact.requiredFields"))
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
        t("contact.success")
      )

      setName('')
      setCompany('')
      setPhone('')
      setEmail('')
      setMessage('')
    } catch {
      setError(t("contact.error"))
    }
  }

  return (
    <div className="contact-form-container">
      <div className="contact-form-header">
        <h2>{t("contact.header")}</h2>
        <p>
          {t("contact.description")}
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
          <label>{t("contact.title")} *</label>
          <input
            type="text"
            value={name}
            onChange={({ target }) =>
              setName(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>{t("contact.company")}</label>
          <input
            type="text"
            value={company}
            onChange={({ target }) =>
              setCompany(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>{t("contact.phone")}</label>
          <input
            type="tel"
            value={phone}
            onChange={({ target }) =>
              setPhone(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>{t("contact.email")} *</label>
          <input
            type="email"
            value={email}
            onChange={({ target }) =>
              setEmail(target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>{t("contact.message")} *</label>
          <textarea
            value={message}
            onChange={({ target }) =>
              setMessage(target.value)
            }
          />
        </div>

        <button type="submit">
          {t("contact.send")}
        </button>
      </form>
    </div>
  )
}

export default ContactForm