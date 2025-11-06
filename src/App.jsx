import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import About from "./About";
import InstaIcon from "./assets/insta_icon.jpg"; // Import the image directly
import "./App.css";

function App() {
  const [bookings, setBookings] = useState([]); // Store booking information
  const [viewBookings, setViewBookings] = useState(false); // Toggle for viewing bookings
  const [password, setPassword] = useState(""); // Store admin password input

  // Handle customer booking form submission
  const handleBooking = (e) => {
    e.preventDefault();
    const form = e.target;
    const newBooking = {
      name: form.name.value,
      email: form.email.value,
      date: form.date.value,
      service: form.service.value,
    };
    setBookings([...bookings, newBooking]);
    form.reset();
    alert("Booking saved!");
  };

  // Handle admin password validation
  const handleViewBookings = () => {
    if (password === "Jade2025") {
      setViewBookings(true);
    } else {
      alert("Incorrect password!");
    }
  };

  return (
    <Router>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
          >
            <img src={InstaIcon} alt="Instagram Icon" />
          </a>
        </div>
      </nav>

      {/* Define Routes for Pages */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="booking-form">
                <h2>Book Your Appointment</h2>
                <form onSubmit={handleBooking}>
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Enter your name" required />

                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />

                  <label htmlFor="date">Preferred Date</label>
                  <input type="date" id="date" name="date" required />

                  <label htmlFor="service">Service</label>
                  <select id="service" name="service" required>
                    <option value="manicure">Manicure</option>
                    <option value="pedicure">Pedicure</option>
                    <option value="gel-nails">Gel Nails</option>
                    <option value="acrylic-nails">Acrylic Nails</option>
                  </select>

                  <button type="submit">Book Now</button>
                </form>
              </div>

              {/* Admin Booking View Section */}
              <div className="view-bookings">
                <h2>View Bookings (Admin Only)</h2>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handleViewBookings}>View Bookings</button>
                {viewBookings && (
                  <div className="bookings-list">
                    <h3>All Bookings</h3>
                    <ul>
                      {bookings.map((booking, index) => (
                        <li key={index}>
                          {booking.name} | {booking.email} | {booking.date} | {booking.service}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
