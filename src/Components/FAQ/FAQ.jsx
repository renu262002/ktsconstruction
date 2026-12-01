import React, { useState } from "react";
import "./FAQ.css";

export const FAQ = () => {

  // =====================================
  // FAQ DATA
  // =====================================

  const faqs = [
    {
      question: "What services does KTS Construction offer?",
      answer:
        "We provide residential construction, commercial construction, interior design and estimation, 2D plans and 3D elevations, renovations and real estate services."
    },
    {
      question: "What is the construction cost per square foot?",
      answer:
        "Our civil structure estimate starts at ₹1,700 per square foot. The final construction cost depends on the design, materials, location and project requirements."
    },
    {
      question: "How long does it take to complete a construction project?",
      answer:
        "The project duration depends on the construction area, architectural design, site conditions and specifications. A detailed timeline will be discussed during project planning."
    },
    {
      question: "Can I customize my house design?",
      answer:
        "Yes. We develop customized architectural plans and interior designs based on your lifestyle, preferences, space requirements and budget."
    },
    {
      question: "Do you provide 2D plans and 3D elevations?",
      answer:
        "Yes. We provide detailed 2D floor plans and 3D elevation designs to help you visualize your property before construction begins."
    },
    {
      question: "Do you undertake renovation projects?",
      answer:
        "Yes. We offer residential and commercial renovation solutions based on the existing structure and your improvement requirements."
    },
    {
      question: "Which locations do you serve?",
      answer:
        "KTS Construction operates in Tenkasi and Coimbatore. Contact our team to discuss project availability in your location."
    },
    {
      question: "How can I get a construction quotation?",
      answer:
        "You can use our construction cost calculator for an initial estimate or submit the enquiry form with your project requirements for a detailed quotation."
    }
  ];

  // =====================================
  // FAQ STATE
  // =====================================

  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(
      activeIndex === index ? null : index
    );
  };

  // =====================================
  // FORM STATE
  // =====================================

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    service: "",
    budget: "",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");

  };

  // =====================================
  // WHATSAPP FORM SUBMISSION
  // =====================================

  const handleSubmit = (e) => {

    e.preventDefault();

    const phone = formData.phone.replace(/\s/g, "");

    if (!/^[6-9]\d{9}$/.test(phone)) {

      setError(
        "Please enter a valid 10-digit mobile number."
      );

      return;
    }

    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.service
    ) {

      setError("Please complete all required fields.");

      return;
    }

    const message = `
KTS CONSTRUCTION - NEW WEBSITE ENQUIRY

Customer Name: ${formData.name}
Mobile Number: ${phone}
Location: ${formData.location}
Required Service: ${formData.service}
Estimated Budget: ${formData.budget || "Not specified"}

Project Requirements:
${formData.message || "Not specified"}

I would like to know more about your services.
    `.trim();

    const whatsappNumber = "916383263524";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

  };

  return (

    <section className="kts-faq">

      <div className="kts-faq-container">

        {/* SECTION HEADING */}

        <div className="kts-faq-heading">

          <div className="kts-faq-label">
            <span></span>
            WE ARE HERE TO HELP
            <span></span>
          </div>

          <h2>
            Have Questions?
            <span> Let's Talk.</span>
          </h2>

          <p>
            Find answers to common construction questions
            or connect with our team to discuss your
            dream project.
          </p>

        </div>

        {/* MAIN LAYOUT */}

        <div className="kts-faq-layout">

          {/* LEFT SIDE - FAQ */}

          <div className="kts-faq-content">

            <div className="kts-faq-section-header">

              <span>01 / KNOW MORE</span>

              <h3>Frequently Asked Questions</h3>

              <p>
                Everything you need to know before
                starting your construction journey.
              </p>

            </div>

            <div className="kts-faq-list">

              {faqs.map((faq, index) => (

                <article
                  key={index}
                  className={`kts-faq-item ${
                    activeIndex === index
                      ? "active"
                      : ""
                  }`}
                >

                  <button
                    type="button"
                    className="kts-faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={activeIndex === index}
                    aria-controls={`kts-faq-answer-${index}`}
                  >

                    <span className="kts-faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="kts-faq-question-text">
                      {faq.question}
                    </span>

                    <span
                      className="kts-faq-toggle"
                      aria-hidden="true"
                    >
                      {activeIndex === index ? "−" : "+"}
                    </span>

                  </button>

                  <div
                    id={`kts-faq-answer-${index}`}
                    className="kts-faq-answer"
                    aria-hidden={activeIndex !== index}
                  >

                    <div className="kts-faq-answer-inner">

                      <p>{faq.answer}</p>

                    </div>

                  </div>

                </article>

              ))}

            </div>

            {/* DIRECT CONTACT */}

            <div className="kts-faq-contact">

              <div className="kts-faq-contact-icon">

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

                <h4>Still Have Questions?</h4>

                <p>Connect directly with our team.</p>

                <a href="tel:+919994493053">
                  +91 99944 93053
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE - ENQUIRY FORM */}

          <div className="kts-enquiry">

            <div className="kts-enquiry-decoration">
              ↗
            </div>

            <div className="kts-enquiry-header">

              <span>02 / START YOUR PROJECT</span>

              <h3>
                Tell Us About
                <br />
                Your Dream Project.
              </h3>

              <p>
                Share your requirements and connect
                with our team.
              </p>

            </div>

            <form
              className="kts-enquiry-form"
              onSubmit={handleSubmit}
            >

              <div className="kts-enquiry-fields">

                {/* NAME */}

                <div className="kts-enquiry-field">

                  <label htmlFor="enquiry-name">
                    Full Name *
                  </label>

                  <input
                    id="enquiry-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />

                </div>

                {/* PHONE */}

                <div className="kts-enquiry-field">

                  <label htmlFor="enquiry-phone">
                    Mobile Number *
                  </label>

                  <input
                    id="enquiry-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                  />

                </div>

                {/* LOCATION */}

                <div className="kts-enquiry-field full">

                  <label htmlFor="enquiry-location">
                    Project Location *
                  </label>

                  <input
                    id="enquiry-location"
                    type="text"
                    name="location"
                    placeholder="Enter your project location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* SERVICES */}

                <div className="kts-enquiry-field full">

                  <label htmlFor="enquiry-service">
                    Required Service *
                  </label>

                  <select
                    id="enquiry-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select your service
                    </option>

                    <option value="Real Estate">
                      Real Estate
                    </option>

                    <option value="Residential Construction">
                      Residential Construction
                    </option>

                    <option value="Commercial Construction">
                      Commercial Construction
                    </option>

                    <option value="Interior Design & Estimation">
                      Interior Design & Estimation
                    </option>

                    <option value="2D Plan & 3D Elevation">
                      2D Plan & 3D Elevation
                    </option>

                    <option value="Renovations">
                      Renovations
                    </option>

                  </select>

                </div>

                {/* BUDGET */}

                <div className="kts-enquiry-field full">

                  <label htmlFor="enquiry-budget">
                    Estimated Budget
                  </label>

                  <select
                    id="enquiry-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >

                    <option value="">
                      Select your budget
                    </option>

                    <option value="Below ₹5 Lakhs">
                      Below ₹5 Lakhs
                    </option>

                    <option value="₹5 - ₹10 Lakhs">
                      ₹5 - ₹10 Lakhs
                    </option>

                    <option value="₹10 - ₹20 Lakhs">
                      ₹10 - ₹20 Lakhs
                    </option>

                    <option value="₹20 - ₹35 Lakhs">
                      ₹20 - ₹35 Lakhs
                    </option>

                    <option value="₹35 - ₹50 Lakhs">
                      ₹35 - ₹50 Lakhs
                    </option>

                    <option value="₹50 Lakhs - ₹1 Crore">
                      ₹50 Lakhs - ₹1 Crore
                    </option>

                    <option value="Above ₹1 Crore">
                      Above ₹1 Crore
                    </option>

                    <option value="Not Decided">
                      Not Decided
                    </option>

                  </select>

                </div>

                {/* MESSAGE */}

                <div className="kts-enquiry-field full">

                  <label htmlFor="enquiry-message">
                    Project Requirements
                  </label>

                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows="4"
                    maxLength={1000}
                    placeholder="Tell us about your dream project..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                </div>

              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <p
                  className="kts-enquiry-error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="kts-enquiry-submit"
              >

                Send Enquiry via WhatsApp

                <span>↗</span>

              </button>

              <p className="kts-enquiry-privacy">
                Your details will be included in a WhatsApp
                message for you to review and send.
              </p>

            </form>

          </div>

        </div>

      </div>

    </section>

  );
};