import {useState, useEffect} from 'react'
import { deleteContact, getContacts, toggleHandled } from '../services/ContactService'
import { getStats } from '../services/StatsService'
import { getAuditLog} from '../services/AuditService'
import { useNavigate } from 'react-router-dom'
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

interface Stats {
  created: number
  deleted: number     
} 

interface AuditLog {
  id: number
  action: string
  details: string
  created_at: string
}

const Admin = () => {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [filter, setFilter] = useState('all')
  const [stats, setStats] = useState<Stats>({
    created: 0,
    deleted: 0
  })
  const [auditLog, setAuditLog] = useState<AuditLog[]>([])

  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [token, navigate])

  const totalCount = contacts.length
  const openCount = contacts.filter(
  contact => !contact.handled
).length

const handledCount = contacts.filter(
  contact => contact.handled
).length

  useEffect(() => {
    const fetchContacs = async() => {
      const data = await getContacts()
      setContacts(data)
    } 
    fetchContacs()
  }, [])

  useEffect(() => {
    const fetchStats = async() => {
      const data = await getStats()
      setStats(data)
    }
    fetchStats()
  }, []) 

  useEffect(() => {
  const fetchAuditLog = async () => {
    const data = await getAuditLog()
    setAuditLog(data)
  }

  fetchAuditLog()
}, [])

  const handleToggle = async (id: number) => {
    await toggleHandled(id)

    const data = await getContacts()
    setContacts(data)
  }

  const handleDelete = async (id: number) => {
    if (
    window.confirm(
      'Poistetaanko yhteydenotto pysyvästi?'
    )
  ) {
    await deleteContact(id)

    const data = await getContacts()

    setContacts(data)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const filteredContacts = contacts.filter(contact => {
    if(filter === 'open'){
      return !contact.handled
    }
    if(filter === "handled"){
      return contact.handled
    }
    return true
  })

  const actionLabels: Record<string, string> = {
    ADMIN_LOGIN: "🔐 Admin logged in",
    CONTACT_CREATED: "📧 New contact form submitted",
    CONTACT_DELETED: "🗑️ Contact deleted"
  }

  return(
        <div className="admin-page">
      <div className="admin-header">
        <h1>Yhteydenotot</h1>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Kirjaudu ulos
        </button>
      </div>
      <div className='dashboard'>
        <div className='dashboard-card'>
          <h2>Yhteensä</h2>
          <div className='total-card'>
            <p>{totalCount}</p>
          </div>
        </div>
        <div className='dashboard-card'>
          <h2>Avoinna</h2>
          <div className='open-card'>
            <p>{openCount}</p>
          </div>
        </div>
        <div className='dashboard-card'>
          <h2>Käsitelty</h2>
          <div className='handled-card'>
            <p>{handledCount}</p>
          </div>
        </div>
        <div className='dashboard-card'>
          <h2>Poistettu</h2>
          <div className='deleted-card'>
            <p>{stats?.deleted}</p>
          </div>
        </div>

      </div>
      <div className="filter-buttons">
        <button
        className={
          filter === 'all'
          ? 'active-filter'
          : ''
        }
          onClick={() => setFilter('all')}>
          Kaikki ({totalCount})
        </button>

        <button
          className={
            filter === 'open'
            ? 'active-filter'
            : ''
          }
          onClick={() => setFilter('open')}>
          Käsittelemättömät ({openCount})
        </button>

        <button
          className={
            filter === 'handled'
            ? 'active-filter'
            : ''
          }
          onClick={() => setFilter('handled')}>
          Käsitellyt ({handledCount})
        </button>
      </div>

      {filteredContacts.map(contact => (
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
          <button 
            className={
              contact.handled
                ? 'handled-button'
                : 'unhandled-button'
            }
            onClick={() => handleToggle(contact.id)}>
            {contact.handled
              ? 'Palauta käsittelemättömäksi'
              : 'Merkitse käsitellyksi'}
          </button>
          {contact.handled && 
          <button
            className='delete-button'
            onClick={() => handleDelete(contact.id)}>
              Poista
            </button>}
        </div>
      ))}
      <div className="audit-log">
        <h3>Recent Activity</h3>

        {auditLog.map(log => (
          <div
            key={log.id}
            className="audit-item"
          >
            <div className="audit-action">
              {actionLabels[log.action] || log.action}
            </div>

            <div className="audit-details">
              {log.details}
            </div>

            <div className="audit-date">
              {new Date(
                log.created_at
              ).toLocaleString("fi-FI")}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Admin