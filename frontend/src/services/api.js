import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8081',
  timeout: 300000, // 5 minutes
})

export const uploadDocument = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/api/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 120000
  })
}

export const sendMessage = (question) =>
  api.post('/api/chat', { question }, { timeout: 300000 })