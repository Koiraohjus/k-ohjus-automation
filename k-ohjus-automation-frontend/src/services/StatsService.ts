import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL
const statsUrl = `${apiUrl}/stats`

export const getStats = async () => {
  const response = await axios.get(statsUrl)
  return response.data
}