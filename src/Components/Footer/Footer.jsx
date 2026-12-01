import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import ktslogo from "../Assets/ktslogo.png";

export const Footer = () => {

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Our Projects", path: "/projects" },
    { name: "Cost Calculator", path: "/calculator" },
    { name: "Contact Us", path: "/contact" }
  ];

  const services = [
    {
      name: "Real Estate",
      path: "/real-estate"
    },
    {
      name: "Residential Construction",
      path: "/services/residential-construction"
    },
    {
      name: "Commercial Construction",
      path: "/services/commercial-construction"
    },
    {
      name: "Interior Design & Estimation",
      path: "/services/interior-design"
    },
    {
      name: "2D Plan & 3D Elevation",
      path: "/services/architectural-design"
    },
    {
      name: "Renovations",
      path: "/services/renovations"
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth"
    });
  };

  return (

    <footer className="kts-footer">

      {/* TOP FOOTER CTA */}

      <div className="kts-footer-cta">

        <div className="kts-footer-cta-content">

          <div>

            <span className="kts-footer-small-heading">
              LET'S BUILD TOGETHER
            </span>

            <h2>
              Your Dream.
              <span> Our Commitment.</span>
            </h2>

            <p>
              From planning to interior,
              all under one roof.
            </p>

          </div>

          <Link
            to="/contact"
            className="kts-footer-cta-button"
          >
            Start Your Project
            <span>↗</span>
          </Link>

        </div>

      </div>

      {/* MAIN FOOTER */}

      <div className="kts-footer-container">

        <div className="kts-footer-grid">

          {/* COLUMN 01 - COMPANY */}

          <div className="kts-footer-company">

            <Link
              to="/"
              className="kts-footer-logo"
            >
              <img
                src={ktslogo}
                alt="KTS Construction"
              />
            </Link>

            <p>
              KTS Construction brings your vision
              to life through quality construction,
              innovative architectural designs,
              elegant interiors and reliable
              real estate solutions.
            </p>

            <div className="kts-footer-tagline">
              BUILD | DEVELOP | DELIVER
            </div>

            <a
              href="https://wa.me/916383263524"
              target="_blank"
              rel="noopener noreferrer"
              className="kts-footer-whatsapp"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z" />
                <path d="M9 8c0 4 3 7 7 7" />
              </svg>

              Chat on WhatsApp

            </a>

          </div>

          {/* COLUMN 02 - QUICK LINKS */}

          <div className="kts-footer-column">

            <h3>Quick Links</h3>

            <div className="kts-footer-line"></div>

            <ul>

              {quickLinks.map((item) => (

                <li key={item.path}>

                  <Link to={item.path}>
                    <span>›</span>
                    {item.name}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* COLUMN 03 - SERVICES */}

          <div className="kts-footer-column">

            <h3>Our Services</h3>

            <div className="kts-footer-line"></div>

            <ul>

              {services.map((item) => (

                <li key={item.path}>

                  <Link to={item.path}>
                    <span>›</span>
                    {item.name}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* COLUMN 04 - CONTACT */}

          <div className="kts-footer-column">

            <h3>Get In Touch</h3>

            <div className="kts-footer-line"></div>

            {/* PHONE NUMBER */}

            <div className="kts-footer-contact">

              <div className="kts-footer-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2L9 11a16 16 0 0 0 4 4l1.3-1.3a2 2 0 0 1 2-.5l3 .7a2 2 0 0 1 1.7 2Z" />
                </svg>

              </div>

              <div>

                <h4>Call Us</h4>

                <a href="tel:+919994493053">
                  +91 99944 93053
                </a>

                <a href="tel:+916383263524">
                  +91 63832 63524
                </a>

              </div>

            </div>

            {/* LOCATION */}

            <div className="kts-footer-contact">

              <div className="kts-footer-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

              </div>

              <div>

                <h4>Our Locations</h4>

                <p>Tenkasi | Coimbatore</p>

                <p>Tamil Nadu, India</p>

              </div>

            </div>

            {/* ESTIMATION LINK */}

            <Link
              to="/calculator"
              className="kts-footer-estimate"
            >
              Calculate Your Construction Cost
              <span>↗</span>
            </Link>

          </div>

        </div>

        {/* COPYRIGHT SECTION */}

        <div className="kts-footer-bottom">

          <p>
            © {new Date().getFullYear()}{" "}
            <span>KTS Construction.</span>
            {" "}All Rights Reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <a
              href="https://syrilinfotech.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Syril Infotech
            </a>
          </p>

          <button
            type="button"
            className="kts-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            ↑
          </button>

        </div>

      </div>

    </footer>

  );
};