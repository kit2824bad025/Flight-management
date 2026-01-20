const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    passengerName: {
        type: String,
        required: [true, 'Passenger name is required'],
        trim: true
    },
    flightId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flight',
        required: [true, 'Flight ID is required']
    },
    seatCount: {
        type: Number,
        required: [true, 'Seat count is required'],
        min: [1, 'Must book at least 1 seat']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
