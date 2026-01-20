const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
    flightNumber: {
        type: String,
        required: [true, 'Flight number is required'],
        trim: true
    },
    source: {
        type: String,
        required: [true, 'Source is required'],
        trim: true
    },
    destination: {
        type: String,
        required: [true, 'Destination is required'],
        trim: true
    },
    date: {
        type: String,
        required: [true, 'Date is required']
    },
    time: {
        type: String,
        required: [true, 'Time is required']
    },
    seats: {
        type: Number,
        required: [true, 'Number of seats is required'],
        min: [1, 'Seats must be at least 1']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Flight', flightSchema);
