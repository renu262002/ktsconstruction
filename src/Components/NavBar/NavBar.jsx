import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";
import ktslogo from "../Assets/ktslogo.png";

export const NavBar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const services = [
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
    },
    {
      name: "Real Estate",
      path: "/real-estate"
    }
  ];

  return (
    <header className="kts-header">

      {/* TOP CONTACT BAR */}

      <div className="kts-topbar">

        <div className="kts-topbar-contact">

          <a href="tel:+919994493053">
            ☎ 99944 93053
          </a>

          <span>|</span>

          <a href="tel:+916383263524">
            63832 63524
          </a>

        </div>

        {/* KTS CONSTRUCTION MOVING TEXT */}

        <div className="kts-moving-brand-container">

          <span className="kts-moving-brand">
            KTS CONSTRUCTION
          </span>

        </div>

        <div className="kts-topbar-location">
          📍 Tenkasi | Coimbatore
        </div>

      </div>

      {/* MAIN NAVBAR */}

      <nav className="kts-navbar">

        {/* LOGO */}

        <NavLink
          to="/"
          className="kts-logo"
          onClick={closeMenu}
        >
          <img
            src={ktslogo}
            alt="KTS Construction"
          />
        </NavLink>

        {/* NAVIGATION LINKS */}

        <ul
          className={`kts-nav-menu ${
            menuOpen ? "open" : ""
          }`}
        >

          <li>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              onClick={closeMenu}
            >
              About Us
            </NavLink>
          </li>

          {/* SERVICES DROPDOWN */}

          <li
            className="kts-dropdown"
            onMouseLeave={() =>
              setDropdownOpen(false)
            }
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDropdownOpen(false);
              }
            }}
          >

            <div className="kts-services-nav">

              {/* MAIN SERVICES PAGE LINK */}

              <NavLink
                to="/services"
                className="kts-services-main-link"
                onClick={closeMenu}
              >
                Services
              </NavLink>

              {/* SEPARATE DROPDOWN BUTTON */}

              <button
                type="button"
                className={`kts-dropdown-button kts-services-toggle ${
                  dropdownOpen ? "selected" : ""
                }`}
                onClick={() =>
                  setDropdownOpen(!dropdownOpen)
                }
                aria-label="Toggle services dropdown"
                aria-expanded={dropdownOpen}
                aria-controls="kts-services-dropdown"
              >

                <span
                  className={`kts-dropdown-arrow ${
                    dropdownOpen ? "rotate" : ""
                  }`}
                  aria-hidden="true"
                >
                  ▾
                </span>

              </button>

            </div>

            {/* INDIVIDUAL SERVICE PAGES */}

            <ul
              id="kts-services-dropdown"
              className={`kts-dropdown-menu ${
                dropdownOpen ? "show" : ""
              }`}
            >

              {services.map((service) => (

                <li key={service.path}>

                  <NavLink
                    to={service.path}
                    onClick={closeMenu}
                  >
                    {service.name}
                  </NavLink>

                </li>

              ))}

            </ul>

          </li>

          <li>
            <NavLink
              to="/projects"
              onClick={closeMenu}
            >
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              onClick={closeMenu}
            >
              Contact Us
            </NavLink>
          </li>

          <li className="kts-mobile-quote">

            <NavLink
              to="/contact"
              className="kts-quote-btn"
              onClick={closeMenu}
            >
              Get a Quote ↗
            </NavLink>

          </li>

        </ul>

        {/* DESKTOP CTA */}

        <div className="kts-nav-action">

          <NavLink
            to="/contact"
            className="kts-quote-btn"
          >
            Get a Quote
            <span>↗</span>
          </NavLink>

        </div>

        {/* MOBILE HAMBURGER */}

        <button
          type="button"
          className={`kts-hamburger ${
            menuOpen ? "active" : ""
          }`}
          onClick={() => {
            setMenuOpen(!menuOpen);
            setDropdownOpen(false);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </nav>

    </header>
  );
};