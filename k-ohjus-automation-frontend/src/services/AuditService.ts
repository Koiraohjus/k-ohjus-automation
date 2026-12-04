import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL
const baseUrl = `${apiUrl}/audit`

export const getAuditLog = async () => {
  const token = localStorage.getItem("token")

  const response = await axios.get(
    baseUrl,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}