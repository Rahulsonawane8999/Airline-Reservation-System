import React, { useEffect, useState } from 'react';
import { ticketService } from '../services/ticket.service';

function formatINR(amount) {
  if (amount == null) return '-';
  return Number(amount).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  });
}

export default function BookingHistoryPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      try {
        const resp = await ticketService.getHistory();
        setTickets(resp.data);
      } catch (err) {
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  const handleCancel = async (ticketNumber) => {
    const confirmCancel = window.confirm('Are you sure you want to cancel this ticket?');
    if (!confirmCancel) return;

    try {
      await ticketService.cancelTicket(ticketNumber);
      setTickets(prev =>
        prev.map(t =>
          t.ticketNumber === ticketNumber ? { ...t, canceled: true } : t
        )
      );
    } catch (err) {
      alert(err.response?.data || err.message);
    }
  };

  return (
    <div className="booking-history-container">
      <div className="booking-history-card">
        <h2 className="booking-history-heading">My Bookings</h2>
        {loading && <div className="app-card">Loading...</div>}
        {error && <div className="app-card error-text">{String(error)}</div>}
        {!loading && tickets.length === 0 && <div className="app-card">No bookings found</div>}
        <div className="booking-history-table-wrap">
          <table className="booking-history-table">
            <thead>
              <tr>
                <th>Ticket #</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Time</th>
                <th>Passengers</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.ticketNumber}>
                  <td>
                    <div className="badge-booking">{t.ticketNumber}</div>
                  </td>
                  <td>{t.flight?.flightNumber}</td>
                  <td>{t.flight?.origin} → {t.flight?.destination}</td>
                  <td>
                    <span className="small-text">
                      {new Date(t.bookingTime).toLocaleString()}
                    </span>
                  </td>
                  <td>
                    <span className="small-text">{t.passengers?.length || 0}</span>
                  </td>
                  <td>
                    <span className="price-rupee">{formatINR(t.totalPrice)}</span>
                  </td>
                  <td>
                    <span className={t.canceled ? "badge-canceled" : "badge-active"}>
                      {t.canceled ? "Canceled" : "Active"}
                    </span>
                  </td>
                  <td>
                    {!t.canceled && (
                      <button className="btn btn-cancel" onClick={() => handleCancel(t.ticketNumber)}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}