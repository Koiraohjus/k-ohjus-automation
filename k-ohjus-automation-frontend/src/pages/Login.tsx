import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/LoginService'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    try {
      const data = await login({
        username,
        password
      })

      localStorage.setItem(
        'token',
        data.token
      )

      navigate('/admin')

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div>
      <h1>Kirjaudu sisään</h1>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          value={username}
          onChange={e =>
            setUsername(e.target.value)
          }
          placeholder="Käyttäjätunnus"
        />

        <input
          type="password"
          value={password}
          onChange={e =>
            setPassword(e.target.value)
          }
          placeholder="Salasana"
        />

        <button type="submit">
          Kirjaudu
        </button>
      </form>
    </div>
  )
}

export default Login