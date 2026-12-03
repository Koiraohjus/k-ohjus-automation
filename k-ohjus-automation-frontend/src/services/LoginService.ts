import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL
const loginUrl = `${apiUrl}/login`

export const login = async (credentials: {
  username: string
  password: string
}) => {
  const response = await axios.post(
    loginUrl,
    credentials
  )
  return response.data
}