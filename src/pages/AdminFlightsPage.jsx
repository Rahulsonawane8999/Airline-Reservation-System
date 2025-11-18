import React, { useEffect, useState } from 'react'
import { flightService } from '../services/flight.service'

export default function AdminFlightsPage() {
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const resp = await flightService.getFlights()
        setFlights(resp.data)
      } catch (err) {
        setError(err.response?.data || err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this flight?')) return
    try {
      await flightService.deleteFlight(id)
      setFlights(prev => prev.filter(f => f.id !== id))
    } catch (err) {
      alert(err.response?.data || err.message)
    }
  }

  return (
    <div className="app-container">
      <div className="form-card">
        <h3>Admin - Flights</h3>
        {loading && <div className="app-card">Loading...</div>}
        {error && <div className="app-card" style={{ color:'red' }}>{String(error)}</div>}
        <div style={{ marginTop:12 }}>
          {flights.map(f => (
            <div key={f.id} className="app-card" style={{ marginBottom: 10, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div>
                <div style={{ fontWeight:700 }}>{f.flightNumber} — {f.origin} → {f.destination}</div>
                <div className="small-text">Departs: {new Date(f.departureTime).toLocaleString()}</div>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn-ghost" onClick={()=>alert('Edit UI not implemented')}>Edit</button>
                <button className="btn-main" onClick={()=>handleDelete(f.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
