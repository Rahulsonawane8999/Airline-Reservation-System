import api from './api/axios'

export const flightService = {
  getFlights: (params) => api.get('/flights', { params }),
  getFlightById: (id) => api.get(`/flights/${id}`),
  // Admin operations (require token)
  createFlight: (data) => api.post('/flights/admin', data),
  updateFlight: (id, data) => api.put(`/flights/admin/${id}`, data),
  deleteFlight: (id) => api.delete(`/flights/admin/${id}`)
}