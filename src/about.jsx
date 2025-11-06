import React from "react";
import "./About.css";

// Import images dynamically
import design1 from "./assets/design1.jpg";
import design2 from "./assets/design2.jpg";
import design3 from "./assets/design3.jpg";
import design4 from "./assets/design4.jpg";

function About() {
  return (
    <div className="about-container">
      {/* Intro Section */}
      <div className="intro-section">
        <h1>Welcome to Ruby's Nails</h1>
        <p>
          Ruby's Nails is a college-focused nail design service dedicated to providing chic and affordable nail art for college girls. Whether you're prepping for a big event or just want to treat yourself, I'm here to make your nails shine with style.
        </p>
      </div>

      {/* Gallery Section */}
      <div className="gallery-section">
        <h2>Our Designs</h2>
        <p>Here are some of our favorite creations:</p>
        <div className="design-gallery">
          <div className="design-item">
            <img src={design1} alt="Design 1" />
          </div>
          <div className="design-item">
            <img src={design2} alt="Design 2" />
          </div>
          <div className="design-item">
            <img src={design3} alt="Design 3" />
          </div>
          <div className="design-item">
            <img src={design4} alt="Design 4" />
          </div>
        </div>
      </div>

      {/* Brand Section */}
      <div className="brand-section">
        <h2>About the Brand</h2>
        <p>
          At Ruby's Nails Design, I combine creativity, quality, and a deep understanding of college life to offer designs that are trendy yet practical. My services are tailored to fit the schedules and budgets of busy students!
        </p>
        <p><strong>Contact Information:</strong></p>
        <p>Phone: <a href="tel:5085551972">508-555-1972</a></p>
      </div>
    </div>
  );
}

export default About;
