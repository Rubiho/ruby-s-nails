import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import "./App.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h1 id="Heading">Ruby's Nails Booking</h1>
        <p id="Paragraph">
          Welcome to Ruby's Nails Design! Your one-stop solution for chic nails and relaxing vibes.
        </p>
        <p id="Next">Book your appointment today and pamper yourself!</p>
      </div>

      {/* Booking Form */}
      <div className="booking-form">
        <h2>Book Your Appointment</h2>
        <form>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Enter your name" />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Enter your email" />

          <label htmlFor="date">Preferred Date</label>
          <input type="date" id="date" />

          <label htmlFor="service">Service</label>
          <select id="service">
            <option value="manicure">Manicure</option>
            <option value="pedicure">Pedicure</option>
            <option value="gel-nails">Gel Nails</option>
            <option value="acrylic-nails">Acrylic Nails</option>
          </select>

          <button type="submit">Book Now</button>
        </form>
      </div>
    </>
  );
}

export default Home;