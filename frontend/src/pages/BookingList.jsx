import { useState, useEffect } from 'react';
import './BookingList.css';

const API_URL = 'http://localhost:5000/api';

function BookingList() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await fetch(`${API_URL}/bookings`);
            if (!response.ok) throw new Error('Failed to fetch bookings');
            const data = await response.json();
            setBookings(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading bookings...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="booking-list">
            <h1>All Bookings</h1>
            {bookings.length === 0 ? (
                <p className="no-bookings">No bookings yet. Book a flight to see it here!</p>
            ) : (
                <div className="bookings-table-container">
                    <table className="bookings-table">
                        <thead>
                            <tr>
                                <th>Passenger Name</th>
                                <th>Flight</th>
                                <th>Route</th>
                                <th>Date & Time</th>
                                <th>Seats</th>
                                <th>Total Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td className="passenger-name">{booking.passengerName}</td>
                                    <td>{booking.flightId?.flightNumber || 'N/A'}</td>
                                    <td>
                                        {booking.flightId
                                            ? `${booking.flightId.source} → ${booking.flightId.destination}`
                                            : 'N/A'}
                                    </td>
                                    <td>
                                        {booking.flightId
                                            ? `${booking.flightId.date} at ${booking.flightId.time}`
                                            : 'N/A'}
                                    </td>
                                    <td className="seats">{booking.seatCount}</td>
                                    <td className="price">
                                        ₹{booking.flightId
                                            ? (booking.flightId.price * booking.seatCount).toLocaleString()
                                            : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default BookingList;
