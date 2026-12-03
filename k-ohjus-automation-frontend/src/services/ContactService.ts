import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL
const baseUrl = `${apiUrl}/contact`

interface NewContact {
  name: string
  company: string
  phone: string
  email: string
  message: string
}

const getToken = () => {
  return localStorage.getItem('token')
}

export const getContacts = async () => {
  const response = await axios.get(baseUrl, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  })
  return response.data
}

export const createContact = async (
  newContact: NewContact
) => {
  console.log(newContact)
  const response= await axios.post(baseUrl, newContact)
  return response.data
}

export const deleteContact = async (
  id: number
) => {
  const response = await axios.delete(
    `${baseUrl}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  )
  return response.data
}

export const toggleHandled = async (
  id: number
) => {
  const response = await axios.patch(
    `${baseUrl}/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  )

  return response.data
}
