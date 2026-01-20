import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FlightList from './pages/FlightList';
import AddFlight from './pages/AddFlight';
import BookFlight from './pages/BookFlight';
import BookingList from './pages/BookingList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<FlightList />} />
            <Route path="/add-flight" element={<AddFlight />} />
            <Route path="/book-flight" element={<BookFlight />} />
            <Route path="/bookings" element={<BookingList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
