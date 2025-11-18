// src/pages/FlightDetailsPage.js
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { flightService } from '../services/flight.service'
import BookingForm from '../widgets/BookingForm'
import { useAuth } from '../hooks/useAuth'

function formatINR(amount) {
  if (amount == null) return '-'
  return Number(amount).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
}

export default function FlightDetailsPage(){
  const { id } = useParams()
  const [flight, setFlight] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const load = async () => {
      try {
        const resp = await flightService.getFlightById(id)
        setFlight(resp.data)
      } catch (err) {
        setError(err.response?.data || err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <div className="app-container"><div className="app-card">Loading...</div></div>
  if (error) return <div className="app-container"><div className="app-card" style={{ color:'red' }}>{String(error)}</div></div>
  if (!flight) return <div className="app-container"><div className="app-card">Flight not found</div></div>

  return (
    <div className="app-container">
      <div className="app-card" style={{ padding:22 }}>
        <h2 style={{ marginTop:0, fontSize:28 }}>{flight.flightNumber} — {flight.origin} → {flight.destination}</h2>

        <div style={{ display:'grid', gridTemplateColumns: '1fr auto', gap:12 }}>
          <div>
            <div className="small-text">Departure: {new Date(flight.departureTime).toLocaleString()}</div>
            <div className="small-text">Arrival: {new Date(flight.arrivalTime).toLocaleString()}</div>
            <div className="small-text">Available seats: {flight.availableSeats}</div>
          </div>

          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:22, fontWeight:800 }}>{formatINR(flight.price)}</div>
            <div style={{ marginTop:8 }}>
              <button className="btn-main" disabled={flight.availableSeats <= 0}>Book now</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        {isAuthenticated ? <BookingForm flight={flight} /> : <div className="app-card">Please log in to book this flight.</div>}
      </div>
    </div>
  )
}
