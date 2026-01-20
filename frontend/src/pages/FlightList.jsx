import { useState, useEffect } from 'react';
import './FlightList.css';

const API_URL = 'http://localhost:5000/api';

function FlightList() {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFlights();
    }, []);

    const fetchFlights = async () => {
        try {
            const response = await fetch(`${API_URL}/flights`);
            if (!response.ok) throw new Error('Failed to fetch flights');
            const data = await response.json();
            setFlights(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading flights...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="flight-list">
            <h1>Available Flights</h1>
            {flights.length === 0 ? (
                <p className="no-flights">No flights available. Add some flights first!</p>
            ) : (
                <div className="flights-grid">
                    {flights.map((flight) => (
                        <div key={flight._id} className="flight-card">
                            <div className="flight-header">
                                <span className="flight-number">{flight.flightNumber}</span>
                                <span className="flight-price">₹{flight.price}</span>
                            </div>
                            <div className="flight-route">
                                <span className="source">{flight.source}</span>
                                <span className="arrow">→</span>
                                <span className="destination">{flight.destination}</span>
                            </div>
                            <div className="flight-details">
                                <div className="detail">
                                    <span className="label">Date</span>
                                    <span className="value">{flight.date}</span>
                                </div>
                                <div className="detail">
                                    <span className="label">Time</span>
                                    <span className="value">{flight.time}</span>
                                </div>
                                <div className="detail">
                                    <span className="label">Seats</span>
                                    <span className="value">{flight.seats}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FlightList;
