const express = require('express');
const Flight = require('../models/Flight');

const router = express.Router();

// @route   GET /api/flights
// @desc    Get all flights
router.get('/', async (req, res) => {
    try {
        const flights = await Flight.find().sort({ date: 1 });
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/flights
// @desc    Add a new flight
router.post('/', async (req, res) => {
    try {
        const { flightNumber, source, destination, date, time, seats, price } = req.body;

        const flight = new Flight({
            flightNumber,
            source,
            destination,
            date,
            time,
            seats,
            price
        });

        const savedFlight = await flight.save();
        res.status(201).json(savedFlight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
