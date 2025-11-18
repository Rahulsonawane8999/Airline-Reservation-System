import api from './api/axios'

export const ticketService = {
  bookTicket: (payload) => api.post('/tickets/book', payload),
  getHistory: () => api.get('/tickets/history'),
  cancelTicket: (ticketNumber) => api.post(`/tickets/cancel/${ticketNumber}`)
}