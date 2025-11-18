import React, { useState } from 'react';
import { ticketService } from '../services/ticket.service';
import { useNavigate } from 'react-router-dom';

function formatINR(amount) {
  if (!amount) return "₹0";
  return Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  });
}

export default function BookingForm({ flight }) {
  const [passengers, setPassengers] = useState([
    { fullName: '', passportNumber: '', age: '', email: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const nav = useNavigate();

  const addPassenger = () =>
    setPassengers([
      ...passengers,
      { fullName: '', passportNumber: '', age: '', email: '' }
    ]);

  const removePassenger = (i) =>
    setPassengers(passengers.filter((_, idx) => idx !== i));

  const updatePassenger = (i, key, value) => {
    const copy = [...passengers];
    copy[i][key] = value;
    setPassengers(copy);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = {
        flightId: flight.id,
        passengers: passengers.map((p) => ({
          fullName: p.fullName,
          passportNumber: p.passportNumber,
          age: parseInt(p.age || '0', 10),
          email: p.email
        }))
      };
      await ticketService.bookTicket(payload);
      nav('/bookings');
    } catch (err) {
      setError(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const total = flight.price * passengers.length;

  return (
    <div className="booking-form-modern">
      <h2 className="booking-heading">
        Passenger Information (<span>{passengers.length}</span>)
      </h2>
      <form onSubmit={submit}>
        <div className="passenger-list">
          {passengers.map((p, i) => (
            <div key={i} className="passenger-card">
              <div className="passenger-title-row">
                <div className="passenger-title">Passenger {i + 1}</div>
                {passengers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePassenger(i)}
                    className="btn-ghost"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="passenger-fields">
                <input
                  className="input"
                  placeholder="Full Name"
                  value={p.fullName}
                  onChange={(e) =>
                    updatePassenger(i, "fullName", e.target.value)
                  }
                  required
                />
                <input
                  className="input"
                  placeholder="Passport Number"
                  value={p.passportNumber}
                  onChange={(e) =>
                    updatePassenger(i, "passportNumber", e.target.value)
                  }
                  required
                />
                <input
                  className="input"
                  placeholder="Age"
                  value={p.age}
                  type="number"
                  min="0"
                  onChange={(e) =>
                    updatePassenger(i, "age", e.target.value)
                  }
                  required
                />
                <input
                  className="input"
                  placeholder="Email"
                  value={p.email}
                  onChange={(e) =>
                    updatePassenger(i, "email", e.target.value)
                  }
                  type="email"
                  required
                />
              </div>
            </div>
          ))}
        </div>
        <div className="booking-footer">
          <button
            type="button"
            onClick={addPassenger}
            className="btn btn-ghost"
          >
            + Add Passenger
          </button>

          <div className="total-info">
            <span className="total-label">Total:</span>
            <span className="total-value">{formatINR(total)}</span>
          </div>
        </div>
        <button
          className="btn btn-pay"
          type="submit"
          disabled={loading}
        >
          {loading ? "Booking..." : `Pay ${formatINR(total)}`}
        </button>
        {error && (
          <div className="error-text">{String(error)}</div>
        )}
      </form>
    </div>
  );
}