import React, { useState } from 'react';
import { flightService } from '../services/flight.service';
import FlightCard from '../components/FlightCard';

export default function FlightSearchPage() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (e) => {
    if (e) e.preventDefault();
    setLoading(true); setError(null);
    try {
      const params = {};
      if (origin) params.origin = origin;
      if (destination) params.destination = destination;
      if (from) params.from = new Date(from).toISOString();
      if (to) params.to = new Date(to).toISOString();
      const resp = await flightService.getFlights(params);
      setFlights(resp.data);
    } catch (err) {
      setError(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => { search(); /* eslint-disable-next-line */ }, []);

  return (
    <div className="flight-search-container">
      <div className="flight-search-form-card">
        <form onSubmit={search} className="flight-search-form">
          <input
            className="input-box"
            placeholder="Origin"
            value={origin}
            onChange={e => setOrigin(e.target.value)}
          />
          <input
            className="input-box"
            placeholder="Destination"
            value={destination}
            onChange={e => setDestination(e.target.value)}
          />
          <input
            type="datetime-local"
            className="input-box"
            value={from}
            onChange={e => setFrom(e.target.value)}
            placeholder="From"
          />
          <input
            type="datetime-local"
            className="input-box"
            value={to}
            onChange={e => setTo(e.target.value)}
            placeholder="To"
          />
          <button className="btn btn-main search-btn" type="submit">
            Search Flights
          </button>
        </form>
      </div>

      <div className="flight-results-list">
        {loading && <div className="flight-msg">Loading flights...</div>}
        {error && <div className="flight-msg flight-msg-error">{String(error)}</div>}
        {!loading && flights.length === 0 && <div className="flight-msg">No flights found</div>}
        <div className="flight-list-grid">
          {flights.map(f => (
            <FlightCard key={f.id} flight={f} />
          ))}
        </div>
      </div>
    </div>
  );
}