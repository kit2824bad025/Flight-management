import { useState } from 'react';
import './AddFlight.css';

const API_URL = 'http://localhost:5000/api';

function AddFlight() {
    const [formData, setFormData] = useState({
        flightNumber: '',
        source: '',
        destination: '',
        date: '',
        time: '',
        seats: '',
        price: ''
    });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const response = await fetch(`${API_URL}/flights`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    seats: parseInt(formData.seats),
                    price: parseFloat(formData.price)
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to add flight');
            }

            setMessage({ text: 'Flight added successfully!', type: 'success' });
            setFormData({
                flightNumber: '',
                source: '',
                destination: '',
                date: '',
                time: '',
                seats: '',
                price: ''
            });
        } catch (err) {
            setMessage({ text: err.message, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-flight">
            <h1>Add New Flight</h1>
            <form onSubmit={handleSubmit} className="flight-form">
                {message.text && (
                    <div className={`message ${message.type}`}>{message.text}</div>
                )}

                <div className="form-group">
                    <label htmlFor="flightNumber">Flight Number</label>
                    <input
                        type="text"
                        id="flightNumber"
                        name="flightNumber"
                        value={formData.flightNumber}
                        onChange={handleChange}
                        placeholder="e.g., AI-101"
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="source">Source</label>
                        <input
                            type="text"
                            id="source"
                            name="source"
                            value={formData.source}
                            onChange={handleChange}
                            placeholder="e.g., Mumbai"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="destination">Destination</label>
                        <input
                            type="text"
                            id="destination"
                            name="destination"
                            value={formData.destination}
                            onChange={handleChange}
                            placeholder="e.g., Delhi"
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Date</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="time">Time</label>
                        <input
                            type="time"
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="seats">Available Seats</label>
                        <input
                            type="number"
                            id="seats"
                            name="seats"
                            value={formData.seats}
                            onChange={handleChange}
                            placeholder="e.g., 150"
                            min="1"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="price">Price (₹)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="e.g., 5000"
                            min="0"
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Flight'}
                </button>
            </form>
        </div>
    );
}

export default AddFlight;
