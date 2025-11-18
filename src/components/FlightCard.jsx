import React from 'react'
import { Link } from 'react-router-dom'

function formatINR(amount) {
  if (amount == null) return '-'
  // ensure number
  const n = Number(amount)
  return n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
}

export default function FlightCard({ flight }) {
  return (
    <div className="flight-result-card">
      <div className="flight-img-box">
        <img src={flight.image || '/assets/airplane-small.jpg'} alt={`${flight.flightNumber} image`} />
      </div>
      <div className="flight-details-box">
        <div className="flight-row-top">
          <span className="flight-id">{flight.flightNumber}</span>
          <span className="flight-price">{formatINR(flight.price)}</span>
        </div>
        <div className="flight-route">
          <span>{flight.origin}</span>
          <span className="route-arrow">→</span>
          <span>{flight.destination}</span>
        </div>
        <div className="flight-row-times">
          <span className="flight-label">Departs:</span>
          <span>{new Date(flight.departureTime).toLocaleString()}</span>
        </div>
        <div className="flight-row-times">
          <span className="flight-label">Arrives:</span>
          <span>{new Date(flight.arrivalTime).toLocaleString()}</span>
        </div>
        <div className="flight-row-seats">
          <div className="seat-badge">
            <span className="flight-id2">{flight.flightNumber}</span>
            <span className="seats-green">{flight.availableSeats} seats</span>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <Link to={`/flights/${flight.id}`} className="btn btn-main flight-book-btn">
            View &amp; Book
          </Link>
        </div>
      </div>
    </div>
  )
}