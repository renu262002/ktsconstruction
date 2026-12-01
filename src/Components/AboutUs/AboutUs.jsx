import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

export const AboutUs = () => {

  const features = [
    "Quality Construction",
    "Innovative Architectural Designs",
    "Transparent Budget Planning",
    "Complete Building Solutions"
  ];

  return (

    <section className="kts-about">

      <div className="kts-about-container">

        {/* LEFT SIDE - IMAGES */}

        <div className="kts-about-images">

          <div className="kts-about-main-image">

            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
              alt="Modern residential architecture"
              loading="lazy"
            />

          </div>

          <div className="kts-about-small-image">

            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85"
              alt="Building construction site"
              loading="lazy"
            />

          </div>

          {/* HIGHLIGHT BOX */}

          <div className="kts-about-badge">

            <h3>360°</h3>

            <p>Complete Building Solutions</p>

          </div>

          <div className="kts-about-decoration"></div>

        </div>

        {/* RIGHT SIDE - CONTENT */}

        <div className="kts-about-content">

          <div className="kts-about-subtitle">

            <span></span>

            ABOUT KTS CONSTRUCTION

          </div>

          <h2>
            Building Your Vision With
            <span> Quality & Commitment.</span>
          </h2>

          <p className="kts-about-description">

            KTS Construction is a construction and real
            estate service provider in Tenkasi and
            Coimbatore, dedicated to creating functional,
            modern and lasting spaces.

          </p>

          <p className="kts-about-description">

            From residential and commercial construction
            to interior design, architectural planning,
            renovations and real estate, we bring
            comprehensive solutions under one roof.
            Our approach combines thoughtful planning,
            innovative designs and quality workmanship.

          </p>

          {/* FEATURES */}

          <div className="kts-about-features">

            {features.map((feature, index) => (

              <div
                className="kts-about-feature"
                key={index}
              >

                <span className="kts-about-check">
                  ✓
                </span>

                <span>{feature}</span>

              </div>

            ))}

          </div>

          {/* BUTTON */}

          <Link
            to="/services"
            className="kts-about-button"
          >

            Explore Our Services

            <span>↗</span>

          </Link>

          {/* LOCATION */}

          <div className="kts-about-location">

            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>

            <span>
              Serving Tenkasi & Coimbatore
            </span>

          </div>

        </div>

      </div>

    </section>

  );
};