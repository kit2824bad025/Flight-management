# Flight Booking and Management System

A simple MERN stack project for flight booking and management.

## Features

- **Add Flights** - Create new flights with number, source, destination, date, time, seats, and price
- **View Flights** - See all available flights in a card layout
- **Book Flights** - Book seats on available flights
- **View Bookings** - See all bookings with flight details

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB

## Project Structure

```
flight-booking-system/
├── backend/
│   ├── config/db.js         # MongoDB connection
│   ├── models/
│   │   ├── Flight.js        # Flight schema
│   │   └── Booking.js       # Booking schema
│   ├── routes/
│   │   ├── flightRoutes.js  # Flight API routes
│   │   └── bookingRoutes.js # Booking API routes
│   ├── server.js            # Express server
│   └── .env                 # Environment variables
│
└── frontend/
    └── src/
        ├── components/Navbar.jsx
        └── pages/
            ├── FlightList.jsx
            ├── AddFlight.jsx
            ├── BookFlight.jsx
            └── BookingList.jsx
```

## Prerequisites

- Node.js v18+
- MongoDB (local installation or MongoDB Atlas)

## Setup Instructions

### 1. Clone & Navigate

```bash
cd "d:\Project for Balamurugan\flight-booking-system"
```

### 2. Configure Database

Edit `backend/.env` file with your MongoDB connection string:

```
MONGO_URI=mongodb://localhost:27017/flight-booking
PORT=5000
```

For MongoDB Atlas:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster.xxxxx.mongodb.net/flight-booking
```

### 3. Start Backend

```bash
cd backend
npm install
npm run dev
```

Server runs at: `http://localhost:5000`

### 4. Start Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

## API Endpoints

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flights` | Get all flights |
| POST | `/api/flights` | Add a new flight |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get all bookings |
| POST | `/api/bookings` | Create a booking |

## Usage

1. **Add a Flight**: Go to "Add Flight" and fill in the flight details
2. **View Flights**: The home page shows all available flights
3. **Book a Flight**: Go to "Book Flight", select a flight, enter passenger details
4. **View Bookings**: Go to "Bookings" to see all reservations

## Notes

- No authentication required
- Uses functional components with React hooks
- Simple validation on both frontend and backend
- Seats are automatically reduced when booking is made
