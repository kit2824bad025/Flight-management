const express = require('express');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

const router = express.Router();

// @route   GET /api/bookings
// @desc    Get all bookings with flight details
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('flightId')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/bookings
// @desc    Create a new booking
router.post('/', async (req, res) => {
    try {
        const { passengerName, flightId, seatCount } = req.body;

        // Check if flight exists
        const flight = await Flight.findById(flightId);
        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }

        // Check if enough seats available
        if (flight.seats < seatCount) {
            return res.status(400).json({ message: 'Not enough seats available' });
        }

        const booking = new Booking({
            passengerName,
            flightId,
            seatCount
        });

        const savedBooking = await booking.save();

        // Update available seats
        flight.seats -= seatCount;
        await flight.save();

        res.status(201).json(savedBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
