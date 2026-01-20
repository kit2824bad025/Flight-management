import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">✈️ Flight Booking</Link>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                        Flights
                    </Link>
                </li>
                <li>
                    <Link to="/add-flight" className={location.pathname === '/add-flight' ? 'active' : ''}>
                        Add Flight
                    </Link>
                </li>
                <li>
                    <Link to="/book-flight" className={location.pathname === '/book-flight' ? 'active' : ''}>
                        Book Flight
                    </Link>
                </li>
                <li>
                    <Link to="/bookings" className={location.pathname === '/bookings' ? 'active' : ''}>
                        Bookings
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
