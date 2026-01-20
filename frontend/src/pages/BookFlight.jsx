import { useState, useEffect } from 'react';
import './BookFlight.css';

const API_URL = 'http://localhost:5000/api';

function BookFlight() {
    const [flights, setFlights] = useState([]);
    const [formData, setFormData] = useState({
        passengerName: '',
        flightId: '',
        seatCount: '1'
    });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const [fetchingFlights, setFetchingFlights] = useState(true);

    useEffect(() => {
        fetchFlights();
    }, []);

    const fetchFlights = async () => {
        try {
            const response = await fetch(`${API_URL}/flights`);
            if (!response.ok) throw new Error('Failed to fetch flights');
            const data = await response.json();
            setFlights(data.filter(f => f.seats > 0));
        } catch (err) {
            setMessage({ text: err.message, type: 'error' });
        } finally {
            setFetchingFlights(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const response = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    seatCount: parseInt(formData.seatCount)
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to book flight');
            }

            setMessage({ text: 'Booking successful!', type: 'success' });
            setFormData({ passengerName: '', flightId: '', seatCount: '1' });
            fetchFlights(); // Refresh available seats
        } catch (err) {
            setMessage({ text: err.message, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const selectedFlight = flights.find(f => f._id === formData.flightId);

    return (
        <div className="book-flight">
            <h1>Book a Flight</h1>

            {fetchingFlights ? (
                <div className="loading">Loading available flights...</div>
            ) : flights.length === 0 ? (
                <div className="no-flights">No flights available for booking.</div>
            ) : (
                <form onSubmit={handleSubmit} className="booking-form">
                    {message.text && (
                        <div className={`message ${message.type}`}>{message.text}</div>
                    )}

                    <div className="form-group">
                        <label htmlFor="passengerName">Passenger Name</label>
                        <input
                            type="text"
                            id="passengerName"
                            name="passengerName"
                            value={formData.passengerName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="flightId">Select Flight</label>
                        <select
                            id="flightId"
                            name="flightId"
                            value={formData.flightId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select a flight --</option>
                            {flights.map((flight) => (
                                <option key={flight._id} value={flight._id}>
                                    {flight.flightNumber} | {flight.source} → {flight.destination} | {flight.date} | ₹{flight.price} ({flight.seats} seats)
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedFlight && (
                        <div className="selected-flight-info">
                            <h3>Selected Flight Details</h3>
                            <p><strong>Flight:</strong> {selectedFlight.flightNumber}</p>
                            <p><strong>Route:</strong> {selectedFlight.source} → {selectedFlight.destination}</p>
                            <p><strong>Date & Time:</strong> {selectedFlight.date} at {selectedFlight.time}</p>
                            <p><strong>Price per seat:</strong> ₹{selectedFlight.price}</p>
                            <p><strong>Available seats:</strong> {selectedFlight.seats}</p>
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="seatCount">Number of Seats</label>
                        <input
                            type="number"
                            id="seatCount"
                            name="seatCount"
                            value={formData.seatCount}
                            onChange={handleChange}
                            min="1"
                            max={selectedFlight?.seats || 10}
                            required
                        />
                    </div>

                    {selectedFlight && formData.seatCount && (
                        <div className="total-price">
                            Total: ₹{selectedFlight.price * parseInt(formData.seatCount || 0)}
                        </div>
                    )}

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Booking...' : 'Book Now'}
                    </button>
                </form>
            )}
        </div>
    );
}

export default BookFlight;
