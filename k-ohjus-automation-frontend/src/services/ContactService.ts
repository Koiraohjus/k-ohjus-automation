import axios from 'axios'
const baseUrl = 'https://k-ohjus-automation-backend.onrender.com/api/contact'

interface NewContact {
  name: string
  company: string
  phone: string
  email: string
  message: string
}

export const getContacts = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

export const createContact = async (
  newContact: NewContact
) => {
  console.log(newContact)
  const response= await axios.post(baseUrl, newContact)
  return response.data
}

export const toggleHandled = async (id: number) => {
  const response = await axios.patch(
    `${baseUrl}/${id}`
  )
  return response.data
}