import React from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/AboutusPage.css";

export const AboutusPage = () => {

  // CORE VALUES

  const values = [
    {
      id: "01",
      icon: "◇",
      title: "Quality",
      description:
        "We focus on quality materials, thoughtful planning and attention to detail throughout every stage of construction."
    },
    {
      id: "02",
      icon: "◎",
      title: "Integrity",
      description:
        "We believe in honest communication, transparent pricing and responsible business practices."
    },
    {
      id: "03",
      icon: "✦",
      title: "Innovation",
      description:
        "We combine modern architectural concepts with practical construction solutions."
    },
    {
      id: "04",
      icon: "✓",
      title: "Commitment",
      description:
        "We work towards understanding customer requirements and delivering spaces that reflect their vision."
    }
  ];

  // WORKING PROCESS

  const process = [
    {
      id: "01",
      title: "Initial Consultation",
      description:
        "Understanding your requirements, preferences, budget and project expectations."
    },
    {
      id: "02",
      title: "Planning & Design",
      description:
        "Developing architectural plans and design concepts based on your requirements."
    },
    {
      id: "03",
      title: "Cost Estimation",
      description:
        "Preparing a detailed construction estimate with suitable materials and specifications."
    },
    {
      id: "04",
      title: "Construction",
      description:
        "Executing the approved construction plan with attention to quality and workmanship."
    },
    {
      id: "05",
      title: "Interior & Finishing",
      description:
        "Transforming structural spaces into functional and aesthetically pleasing environments."
    },
    {
      id: "06",
      title: "Project Handover",
      description:
        "Reviewing the completed work and handing over the project according to the agreed scope."
    }
  ];

  // CUSTOMER CATEGORIES

  const customers = [
    {
      id: "01",
      title: "Homeowners",
      description:
        "Personalized residential construction solutions for your dream home.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "02",
      title: "Business Owners",
      description:
        "Functional commercial spaces designed around business requirements.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "03",
      title: "Interior Customers",
      description:
        "Beautiful and practical interiors that complement your lifestyle.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "04",
      title: "Real Estate Investors",
      description:
        "Property solutions aligned with your requirements and future goals.",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85"
    }
  ];

  // SUSTAINABILITY PRACTICES

  const sustainability = [
    "Quality & Durable Materials",
    "Energy-Efficient Building Designs",
    "Responsible Resource Utilization",
    "Construction Site Safety",
    "Effective Waste Management",
    "Long-Term Structural Performance"
  ];

  return (

    <main className="kts-aboutpage">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kap-hero">

        <img
          className="kap-hero-image"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
          alt="Modern architectural building"
        />

        <div className="kap-hero-overlay"></div>

        <div className="kap-hero-content">

          <div className="kap-breadcrumb">

            <Link to="/">Home</Link>

            <span> / </span>

            <span>About Us</span>

          </div>

          <div className="kap-label">
            <span></span>
            KTS CONSTRUCTION
          </div>

          <h1>
            Building Dreams.
            <br />
            <span>Creating Legacies.</span>
          </h1>

          <p>
            From planning to interior, all under one roof.
            Transforming your ideas into meaningful spaces
            with thoughtful designs and quality construction.
          </p>

          <Link
            to="/contact"
            className="kap-primary-button"
          >
            Let's Build Together
            <span>↗</span>
          </Link>

        </div>

        <div className="kap-hero-bottom">

          <span>KTS CONSTRUCTION</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          WHO WE ARE
      ===================================== */}

      <section className="kap-section kap-introduction">

        <div className="kap-container kap-intro-grid">

          <div className="kap-intro-images">

            <div className="kap-main-image">

              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
                alt="Contemporary residential architecture"
                loading="lazy"
              />

            </div>

            <div className="kap-small-image">

              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85"
                alt="Construction site"
                loading="lazy"
              />

            </div>

            <div className="kap-image-badge">

              <strong>360°</strong>

              <span>
                Complete Building
                <br />
                Solutions
              </span>

            </div>

            <div className="kap-image-decoration"></div>

          </div>

          <div className="kap-intro-content">

            <div className="kap-label">
              <span></span>
              WHO WE ARE
            </div>

            <h2>
              Your Vision.
              <br />
              <span>Our Commitment.</span>
            </h2>

            <p>
              KTS Construction provides construction,
              architectural design, interior and real estate
              solutions in Tenkasi and Coimbatore.
            </p>

            <p>
              We understand that every building represents
              a dream, an investment and a new beginning.
              Our approach combines practical planning,
              innovative designs and attention to detail
              to create spaces that meet individual needs.
            </p>

            <p>
              From residential and commercial construction
              to architectural planning, interior design,
              renovations and property solutions, we bring
              multiple building services under one roof.
            </p>

            <div className="kap-intro-features">

              {[
                "Quality Construction",
                "Transparent Estimation",
                "Innovative Designs",
                "Customer-Focused Approach"
              ].map((feature) => (

                <div
                  className="kap-intro-feature"
                  key={feature}
                >

                  <span>✓</span>

                  {feature}

                </div>

              ))}

            </div>

            <Link
              to="/services"
              className="kap-primary-button"
            >
              Discover Our Services
              <span>↗</span>
            </Link>

          </div>

        </div>

      </section>

      {/* =====================================
          VISION AND MISSION
      ===================================== */}

      <section className="kap-section kap-vision-section">

        <div className="kap-container">

          <div className="kap-center-heading">

            <div className="kap-label">
              <span></span>
              OUR PURPOSE
              <span></span>
            </div>

            <h2>
              A Vision Beyond
              <span> Construction.</span>
            </h2>

            <p>
              Building with purpose, responsibility
              and a commitment to continuous improvement.
            </p>

          </div>

          <div className="kap-vision-grid">

            <article className="kap-vision-card">

              <span className="kap-vision-number">
                01
              </span>

              <div className="kap-vision-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >

                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />

                  <circle cx="12" cy="12" r="3" />

                </svg>

              </div>

              <h3>Our Vision</h3>

              <p>
                To become a trusted construction and real estate
                company recognized for quality, thoughtful
                designs, customer satisfaction and responsible
                building practices.
              </p>

            </article>

            <article className="kap-vision-card">

              <span className="kap-vision-number">
                02
              </span>

              <div className="kap-vision-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >

                  <circle cx="12" cy="12" r="9" />

                  <circle cx="12" cy="12" r="5" />

                  <circle cx="12" cy="12" r="1" />

                </svg>

              </div>

              <h3>Our Mission</h3>

              <p>
                To provide comprehensive construction solutions
                through effective planning, transparent
                communication, innovative design and a
                customer-focused approach from concept to
                completion.
              </p>

            </article>

          </div>

        </div>

      </section>

      {/* =====================================
          CORE VALUES
      ===================================== */}

      <section className="kap-section kap-values-section">

        <div className="kap-container">

          <div className="kap-center-heading">

            <div className="kap-label">
              <span></span>
              WHAT DEFINES US
              <span></span>
            </div>

            <h2>
              The Values We
              <span> Build On.</span>
            </h2>

            <p>
              Our principles guide the way we plan,
              design and approach every project.
            </p>

          </div>

          <div className="kap-values-grid">

            {values.map((value) => (

              <article
                className="kap-value-card"
                key={value.id}
              >

                <div className="kap-value-top">

                  <div className="kap-value-icon">
                    {value.icon}
                  </div>

                  <span className="kap-value-number">
                    {value.id}
                  </span>

                </div>

                <h3>{value.title}</h3>

                <p>{value.description}</p>

                <div className="kap-card-line"></div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          WORKING PROCESS
      ===================================== */}

      <section className="kap-section kap-process-section">

        <div className="kap-container">

          <div className="kap-center-heading">

            <div className="kap-label">
              <span></span>
              HOW WE WORK
              <span></span>
            </div>

            <h2>
              From Concept
              <span> To Completion.</span>
            </h2>

            <p>
              A structured approach to making your
              construction journey clear and organized.
            </p>

          </div>

          <div className="kap-process-grid">

            {process.map((step) => (

              <article
                className="kap-process-step"
                key={step.id}
              >

                <div className="kap-process-number">
                  {step.id}
                </div>

                <div className="kap-process-content">

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          WHO WE SERVE
      ===================================== */}

      <section className="kap-section kap-customers-section">

        <div className="kap-container">

          <div className="kap-center-heading">

            <div className="kap-label">
              <span></span>
              WHO WE SERVE
              <span></span>
            </div>

            <h2>
              Different Dreams.
              <span> One Commitment.</span>
            </h2>

            <p>
              Construction and property solutions
              for different needs and aspirations.
            </p>

          </div>

          <div className="kap-customers-grid">

            {customers.map((customer) => (

              <article
                className="kap-customer-card"
                key={customer.id}
              >

                <img
                  src={customer.image}
                  alt={customer.title}
                  loading="lazy"
                />

                <div className="kap-customer-overlay"></div>

                <span className="kap-customer-number">
                  {customer.id}
                </span>

                <div className="kap-customer-content">

                  <h3>{customer.title}</h3>

                  <p>{customer.description}</p>

                </div>

                <div className="kap-card-line"></div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          SUSTAINABILITY
      ===================================== */}

      <section className="kap-section kap-sustain-section">

        <div className="kap-container kap-sustain-grid">

          <div className="kap-sustain-content">

            <div className="kap-label">
              <span></span>
              RESPONSIBLE CONSTRUCTION
            </div>

            <h2>
              Building Today.
              <br />
              <span>Thinking Tomorrow.</span>
            </h2>

            <p>
              We recognize the importance of responsible
              construction. Our approach encourages
              practical building designs, efficient use of
              resources and long-term durability.
            </p>

            <div className="kap-sustain-list">

              {sustainability.map((item) => (

                <div
                  className="kap-sustain-item"
                  key={item}
                >

                  <span>✓</span>

                  {item}

                </div>

              ))}

            </div>

            <Link
              to="/contact"
              className="kap-primary-button"
            >
              Discuss Your Project
              <span>↗</span>
            </Link>

          </div>

          <div className="kap-sustain-image">

            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85"
              alt="Construction professionals at work"
              loading="lazy"
            />

            <div className="kap-sustain-image-text">

              <span>OUR APPROACH</span>

              <h3>
                Strong Foundations.
                <br />
                Sustainable Future.
              </h3>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          SERVICE LOCATIONS
      ===================================== */}

      <section className="kap-section kap-location-section">

        <div className="kap-container">

          <div className="kap-center-heading">

            <div className="kap-label">
              <span></span>
              WHERE WE SERVE
              <span></span>
            </div>

            <h2>
              Building Across
              <span> Locations.</span>
            </h2>

            <p>
              Serving construction and real estate
              requirements in Tenkasi and Coimbatore.
            </p>

          </div>

          <div className="kap-location-grid">

            {["Tenkasi", "Coimbatore"].map((location) => (

              <article
                className="kap-location-card"
                key={location}
              >

                <div className="kap-location-icon">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >

                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />

                    <circle cx="12" cy="10" r="3" />

                  </svg>

                </div>

                <div>

                  <h3>{location}</h3>

                  <p>
                    Construction & Real Estate Services
                  </p>

                  <Link to="/contact">
                    Contact Our Team ↗
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          FINAL CALL TO ACTION
      ===================================== */}

      <section className="kap-final-cta">

        <div className="kap-container kap-cta-grid">

          <div>

            <div className="kap-label">
              <span></span>
              LET'S BUILD TOGETHER
            </div>

            <h2>
              Your Dream Begins
              <br />
              <span>With A Conversation.</span>
            </h2>

            <p>
              Share your ideas with KTS Construction
              and take the first step towards your
              dream project.
            </p>

          </div>

          <div className="kap-cta-buttons">

            <Link
              to="/contact"
              className="kap-primary-button"
            >
              Get a Quote
              <span>↗</span>
            </Link>

            <Link
              to="/calculator"
              className="kap-outline-button"
            >
              Estimate Construction Cost
              <span>↗</span>
            </Link>

            <div className="kap-cta-contact">

              <a href="tel:+919994493053">
                99944 93053
              </a>

              <span>|</span>

              <a href="tel:+916383263524">
                63832 63524
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

};