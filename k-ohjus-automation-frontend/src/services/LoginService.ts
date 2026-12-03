import axios from 'axios'
const baseUrl = 'https://k-ohjus-automation-backend.onrender.com/api/contact'

export const login = async (credentials: {
  username: string
  password: string
}) => {
  const response = await axios.post(
    `${baseUrl}/login`,
    credentials
  )
  return response.data
}