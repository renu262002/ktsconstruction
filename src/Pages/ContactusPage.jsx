import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/ContactusPage.css";

export const ContactusPage = () => {

  // =========================================
  // WHATSAPP NUMBER
  // =========================================

  const WHATSAPP_NUMBER = "916383263524";

  // =========================================
  // SERVICES
  // =========================================

  const services = [
    "Residential Construction",
    "Commercial Construction",
    "Interior Design & Estimation",
    "2D Plan & 3D Elevation",
    "Renovations",
    "Real Estate"
  ];

  const budgets = [
    "Below ₹10 Lakhs",
    "₹10 Lakhs - ₹25 Lakhs",
    "₹25 Lakhs - ₹50 Lakhs",
    "₹50 Lakhs - ₹1 Crore",
    "Above ₹1 Crore",
    "Yet to Decide"
  ];

  // =========================================
  // FORM STATE
  // =========================================

  const initialForm = {
    name: "",
    phone: "",
    email: "",
    location: "",
    service: "",
    budget: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialForm);

  const [error, setError] = useState("");

  const [status, setStatus] = useState("");

  // =========================================
  // HANDLE INPUT CHANGE
  // =========================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setStatus("");

  };

  // =========================================
  // SUBMIT ENQUIRY TO WHATSAPP
  // =========================================

  const handleSubmit = (event) => {

    event.preventDefault();

    const {
      name,
      phone,
      email,
      location,
      service,
      budget,
      message
    } = formData;

    if (
      !name.trim() ||
      !phone.trim() ||
      !location.trim() ||
      !service
    ) {

      setError(
        "Please fill in all required fields."
      );

      return;

    }

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone.trim())) {

      setError(
        "Please enter a valid 10-digit mobile number."
      );

      return;

    }

    const whatsappMessage = `Hello KTS Construction,

I would like to enquire about your services.

*PROJECT ENQUIRY*

Name: ${name.trim()}
Mobile Number: ${phone.trim()}
Email: ${email.trim() || "Not Provided"}
Project Location: ${location.trim()}
Required Service: ${service}
Estimated Budget: ${budget || "Yet to Decide"}

Project Requirements:
${message.trim() || "Would like to discuss directly."}

Thank you.`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setStatus(
      "Please send the prepared message in WhatsApp to complete your enquiry."
    );

  };

  // =========================================
  // RESET FORM
  // =========================================

  const handleReset = () => {

    setFormData(initialForm);

    setError("");

    setStatus("");

  };

  return (

    <main className="kts-contact-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kcp-hero">

        <div className="kcp-hero-image">

          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
            alt="Modern commercial architecture"
          />

        </div>

        <div className="kcp-hero-overlay"></div>

        <div className="kcp-hero-container">

          <div className="kcp-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <span>Contact Us</span>

          </div>

          <div className="kcp-hero-grid">

            <div className="kcp-hero-content">

              <div className="kcp-label">

                <span></span>

                LET'S CONNECT

              </div>

              <h1>

                Your Ideas.

                <br />

                Our Expertise.

                <br />

                <span>Let's Talk.</span>

              </h1>

              <p>

                Every great construction begins with
                a conversation. Share your vision with
                us and discover the possibilities for
                your next project.

              </p>

              <a
                href="#kcp-enquiry"
                className="kcp-primary-button"
              >

                Start Your Enquiry

                <span>↓</span>

              </a>

            </div>

            <div
              className="kcp-hero-decoration"
              aria-hidden="true"
            >

              <div className="kcp-decoration-circle">

                <span>↗</span>

              </div>

              <p>

                CONNECT.

                <br />

                PLAN.

                <br />

                BUILD.

              </p>

            </div>

          </div>

        </div>

        <div className="kcp-hero-bottom">

          <span>KTS CONSTRUCTION</span>

          <span>TENKASI · COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          QUICK CONTACT STRIP
      ===================================== */}

      <section className="kcp-contact-strip">

        <div className="kcp-strip-container">

          {/* PHONE */}

          <div className="kcp-strip-item">

            <div className="kcp-strip-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />

              </svg>

            </div>

            <div>

              <span className="kcp-strip-label">

                CALL OUR TEAM

              </span>

              <a href="tel:+919994493053">

                +91 99944 93053

              </a>

              <a href="tel:+916383263524">

                +91 63832 63524

              </a>

            </div>

          </div>

          {/* WHATSAPP */}

          <div className="kcp-strip-item">

            <div className="kcp-strip-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5z" />

                <path d="M8 12h8" />

                <path d="M8 9h5" />

              </svg>

            </div>

            <div>

              <span className="kcp-strip-label">

                MESSAGE US

              </span>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >

                Connect on WhatsApp ↗

              </a>

              <p>Discuss your requirements</p>

            </div>

          </div>

          {/* SERVICE LOCATION */}

          <div className="kcp-strip-item">

            <div className="kcp-strip-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />

                <circle cx="12" cy="10" r="3" />

              </svg>

            </div>

            <div>

              <span className="kcp-strip-label">

                SERVICE LOCATIONS

              </span>

              <h3>Tenkasi | Coimbatore</h3>

              <p>Tamil Nadu, India</p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          CONTACT AND ENQUIRY SECTION
      ===================================== */}

      <section
        className="kcp-enquiry-section"
        id="kcp-enquiry"
      >

        <div className="kcp-container">

          <div className="kcp-enquiry-grid">

            {/* LEFT CONTENT */}

            <div className="kcp-enquiry-left">

              <div className="kcp-label">

                <span></span>

                YOUR NEXT STEP

              </div>

              <h2>

                Tell Us About

                <br />

                <span>Your Project.</span>

              </h2>

              <p>

                Planning a dream home, a commercial
                building, a renovation or a property
                investment? We would like to understand
                your requirements.

              </p>

              <p>

                Complete the enquiry form with your
                project details and connect with our
                team directly through WhatsApp.

              </p>

              {/* CONTACT IMAGE */}

              <div className="kcp-enquiry-image">

                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
                  alt="Architectural planning and project discussion"
                  loading="lazy"
                />

                <div className="kcp-enquiry-image-overlay"></div>

                <div className="kcp-enquiry-image-content">

                  <span>FROM CONCEPT TO COMPLETION</span>

                  <h3>

                    Every Dream Deserves

                    <br />

                    A Strong Foundation.

                  </h3>

                </div>

              </div>

              <div className="kcp-direct-contact">

                <div className="kcp-direct-symbol">

                  ↗

                </div>

                <div>

                  <h3>Prefer a direct conversation?</h3>

                  <a href="tel:+919994493053">

                    Call +91 99944 93053

                  </a>

                </div>

              </div>

            </div>

            {/* RIGHT ENQUIRY FORM */}

            <div className="kcp-form-panel">

              <div
                className="kcp-form-watermark"
                aria-hidden="true"
              >

                KTS

              </div>

              <div className="kcp-form-heading">

                <span>PROJECT ENQUIRY</span>

                <h3>Let's Build Together.</h3>

                <p>

                  Fill in your details to start a
                  conversation about your project.

                </p>

              </div>

              <form
                className="kcp-form"
                onSubmit={handleSubmit}
              >

                <div className="kcp-form-grid">

                  {/* FULL NAME */}

                  <div className="kcp-field">

                    <label htmlFor="kcp-name">

                      Full Name <span>*</span>

                    </label>

                    <input
                      id="kcp-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="kcp-field">

                    <label htmlFor="kcp-phone">

                      Mobile Number <span>*</span>

                    </label>

                    <input
                      id="kcp-phone"
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                      required
                    />

                  </div>

                  {/* EMAIL */}

                  <div className="kcp-field">

                    <label htmlFor="kcp-email">

                      Email Address

                    </label>

                    <input
                      id="kcp-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />

                  </div>

                  {/* PROJECT LOCATION */}

                  <div className="kcp-field">

                    <label htmlFor="kcp-location">

                      Project Location <span>*</span>

                    </label>

                    <input
                      id="kcp-location"
                      type="text"
                      name="location"
                      placeholder="Enter project location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* SERVICE SELECTION */}

                  <div className="kcp-field full">

                    <label htmlFor="kcp-service">

                      Required Service <span>*</span>

                    </label>

                    <select
                      id="kcp-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >

                      <option value="">

                        Select your required service

                      </option>

                      {services.map((service) => (

                        <option
                          key={service}
                          value={service}
                        >

                          {service}

                        </option>

                      ))}

                    </select>

                  </div>

                  {/* PROJECT BUDGET */}

                  <div className="kcp-field full">

                    <label htmlFor="kcp-budget">

                      Estimated Project Budget

                    </label>

                    <select
                      id="kcp-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >

                      <option value="">

                        Select your budget range

                      </option>

                      {budgets.map((budget) => (

                        <option
                          key={budget}
                          value={budget}
                        >

                          {budget}

                        </option>

                      ))}

                    </select>

                  </div>

                  {/* PROJECT REQUIREMENTS */}

                  <div className="kcp-field full">

                    <label htmlFor="kcp-message">

                      Tell Us About Your Project

                    </label>

                    <textarea
                      id="kcp-message"
                      name="message"
                      rows="5"
                      maxLength={1500}
                      placeholder="Share your ideas, project requirements, land details or any specific preferences..."
                      value={formData.message}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* ERROR MESSAGE */}

                {error && (

                  <div
                    className="kcp-form-error"
                    role="alert"
                  >

                    {error}

                  </div>

                )}

                {/* SUBMISSION STATUS */}

                {status && (

                  <div
                    className="kcp-form-status"
                    role="status"
                  >

                    {status}

                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="kcp-primary-button kcp-submit"
                >

                  Send Enquiry via WhatsApp

                  <span>↗</span>

                </button>

                {/* RESET BUTTON */}

                <button
                  type="button"
                  className="kcp-reset"
                  onClick={handleReset}
                >

                  Clear Form

                </button>

                <p className="kcp-form-privacy">

                  Your entered details will be included
                  in the WhatsApp message. Review the
                  message before sending it to our team.

                </p>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          SERVICE LOCATIONS
      ===================================== */}

      <section className="kcp-locations">

        <div className="kcp-container">

          <div className="kcp-location-heading">

            <div>

              <div className="kcp-label">

                <span></span>

                WHERE WE SERVE

              </div>

              <h2>

                Building Connections.

                <br />

                <span>Across Locations.</span>

              </h2>

            </div>

            <p>

              Connect with KTS Construction for your
              construction, design and real estate
              requirements in Tenkasi and Coimbatore.

            </p>

          </div>

          <div className="kcp-location-grid">

            {["Tenkasi", "Coimbatore"].map(
              (location, index) => (

                <article
                  className="kcp-location-card"
                  key={location}
                >

                  <span className="kcp-location-number">

                    0{index + 1}

                  </span>

                  <div className="kcp-location-icon">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >

                      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />

                      <circle cx="12" cy="10" r="3" />

                    </svg>

                  </div>

                  <span className="kcp-location-label">

                    SERVICE LOCATION

                  </span>

                  <h3>{location}</h3>

                  <p>Tamil Nadu, India</p>

                  <div className="kcp-location-actions">

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        location + ", Tamil Nadu, India"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >

                      Explore Location ↗

                    </a>

                    <a href="tel:+919994493053">

                      Contact Team ↗

                    </a>

                  </div>

                </article>

              )
            )}

          </div>

        </div>

      </section>

      {/* =====================================
    GOOGLE MAP LOCATION
===================================== */}

<section className="kcp-map-section">

  <div className="kcp-container">

    <div className="kcp-map-heading">

      <div className="kcp-label">
        <span></span>
        FIND US
        <span></span>
      </div>

      <h2>
        Visit Our <span>Office.</span>
      </h2>

      <p>
        Connect with KTS Construction and discuss
        your next project with our team.
      </p>

    </div>

    <div className="kcp-map-wrapper">

      {/* OFFICE ADDRESS */}

      <div className="kcp-map-address">

        <div className="kcp-map-icon">
          📍
        </div>

        <span className="kcp-map-label">
          OUR OFFICE ADDRESS
        </span>

        <h3>KTS Construction</h3>

        <p>
          52/3, Thiruchenthilagam,
          <br />
          Sakthi Nagar,
          <br />
          Tenkasi, Tamil Nadu, India.
        </p>

        <div className="kcp-map-contact">

          <a href="tel:+919994493053">
            ☎ +91 99944 93053
          </a>

          <a href="tel:+916383263524">
            ☎ +91 63832 63524
          </a>

        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
            "52/3, Thiruchenthilagam, Sakthi Nagar, Tenkasi, Tamil Nadu, India"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="kcp-primary-button"
        >
          Get Directions
          <span>↗</span>
        </a>

      </div>

      {/* GOOGLE MAP */}

      <div className="kcp-map-frame">

        <iframe
          title="KTS Construction Office Location"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            "52/3, Thiruchenthilagam, Sakthi Nagar, Tenkasi, Tamil Nadu, India"
          )}&z=17&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

      </div>

    </div>

  </div>

</section>



      {/* =====================================
          CONSTRUCTION ESTIMATE CTA
      ===================================== */}

      <section className="kcp-estimate">

        <div className="kcp-container">

          <div className="kcp-estimate-grid">

            <div>

              <div className="kcp-label">

                <span></span>

                PLAN BEFORE YOU BUILD

              </div>

              <h2>

                Not Sure About

                <br />

                <span>Your Construction Budget?</span>

              </h2>

              <p>

                Explore our construction cost calculator
                to get a preliminary estimate for your
                proposed building.

              </p>

            </div>

            <div className="kcp-estimate-action">

              <Link
                to="/calculator"
                className="kcp-primary-button"
              >

                Calculate Construction Cost

                <span>↗</span>

              </Link>

              <Link
                to="/services"
                className="kcp-outline-button"
              >

                Explore Our Services

                <span>↗</span>

              </Link>

            </div>

          </div>

        </div>

      </section>



    </main>

  );

};