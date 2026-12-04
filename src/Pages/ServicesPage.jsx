import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/ServicesPage.css";

export const ServicesPage = () => {

  const pageRef = useRef(null);

  // =========================================
  // SERVICES DATA
  // =========================================

  const services = [
    {
      id: "01",
      category: "YOUR DREAM HOME",
      title: "Residential Construction",
      tagline: "Designed for Living. Built for Life.",
      description:
        "Create a home that reflects your lifestyle, aspirations and personal preferences. We provide residential construction solutions that bring together thoughtful planning, functional layouts and quality workmanship.",
      features: [
        "Individual Houses & Villas",
        "Customized Floor Plans",
        "Structural Construction",
        "Complete Home Construction"
      ],
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      path: "/services/residential-construction"
    },
    {
      id: "02",
      category: "SPACES FOR SUCCESS",
      title: "Commercial Construction",
      tagline: "Building Spaces That Mean Business.",
      description:
        "Develop professional spaces that support business operations, customer experiences and future growth. Our approach focuses on functionality, accessibility and architectural appeal.",
      features: [
        "Office Buildings",
        "Retail & Showroom Spaces",
        "Commercial Complexes",
        "Business Infrastructure"
      ],
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
      path: "/services/commercial-construction"
    },
    {
      id: "03",
      category: "INTERIORS WITH CHARACTER",
      title: "Interior Design & Estimation",
      tagline: "Transforming Spaces Into Experiences.",
      description:
        "Discover interior solutions that balance elegance, comfort and everyday functionality. We help you explore suitable designs, materials and finishes with organized cost estimation.",
      features: [
        "Residential Interior Design",
        "Commercial Interior Design",
        "Space & Furniture Planning",
        "Material & Budget Estimation"
      ],
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      path: "/services/interior-design"
    },
    {
      id: "04",
      category: "VISUALIZE YOUR VISION",
      title: "2D Plan & 3D Elevation",
      tagline: "See Your Future Before We Build It.",
      description:
        "Understand your proposed building before construction begins. Explore architectural layouts, exterior concepts and three-dimensional visualizations to make more informed design decisions.",
      features: [
        "Architectural Floor Plans",
        "3D Exterior Elevations",
        "Building Design Visualization",
        "Customized Design Concepts"
      ],
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
      path: "/services/architectural-design"
    },
    {
      id: "05",
      category: "REIMAGINE YOUR SPACE",
      title: "Renovations",
      tagline: "New Possibilities For Existing Spaces.",
      description:
        "Give your existing property a fresh purpose through carefully planned renovation solutions. Whether you want to improve functionality, modernize interiors or upgrade your building, we help you explore the right approach.",
      features: [
        "Home Renovation",
        "Commercial Space Renovation",
        "Interior & Exterior Upgrades",
        "Building Remodeling"
      ],
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85",
      path: "/services/renovations"
    },
    {
      id: "06",
      category: "INVEST IN YOUR FUTURE",
      title: "Real Estate",
      tagline: "Finding Spaces. Creating Opportunities.",
      description:
        "Explore property opportunities that align with your personal requirements, investment objectives and future aspirations. We aim to help customers understand available property options and make informed decisions.",
      features: [
        "Residential Property Solutions",
        "Commercial Property Solutions",
        "Land & Plot Opportunities",
        "Property Consultation"
      ],
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85",
      path: "/real-estate"
    }
  ];

  // =========================================
  // SCROLL REVEAL ANIMATION
  // =========================================

  useEffect(() => {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements =
      pageRef.current?.querySelectorAll(".ksp-reveal");

    if (!elements) return;

    const observer = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("ksp-visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.1
      }

    );

    elements.forEach((element) => {

      element.classList.add("ksp-animate");

      observer.observe(element);

    });

    return () => observer.disconnect();

  }, []);

  return (

    <main
      className="kts-services-page"
      ref={pageRef}
    >

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="ksp-hero">

        <img
          className="ksp-hero-image"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
          alt="Modern architectural building"
        />

        <div className="ksp-hero-overlay"></div>

        <div className="ksp-hero-container">

          <div className="ksp-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <span>Services</span>

          </div>

          <div className="ksp-hero-content">

            <div className="ksp-hero-left">

              <div className="ksp-label">

                <span></span>

                OUR EXPERTISE

              </div>

              <h1>

                Every Vision.

                <br />

                Every Space.

                <br />

                <span>One Destination.</span>

              </h1>

              <p>

                Comprehensive construction, architectural,
                interior and real estate solutions designed
                around your requirements.

              </p>

              <a
                href="#ksp-all-services"
                className="ksp-primary-button"
              >

                Explore Our Services

                <span>↓</span>

              </a>

            </div>

            <div className="ksp-hero-right">

              <div className="ksp-hero-number">

                06

              </div>

              <div className="ksp-hero-number-text">

                Specialized Services

                <br />

                One Complete Solution

              </div>

              <div className="ksp-hero-line"></div>

            </div>

          </div>

        </div>

        <div className="ksp-hero-bottom">

          <span>

            FROM PLANNING TO INTERIOR

          </span>

          <span>

            ALL UNDER ONE ROOF

          </span>

        </div>

      </section>

      {/* =====================================
          SERVICES QUICK NAVIGATION
      ===================================== */}

      <section className="ksp-quick-navigation">

        <div className="ksp-quick-container">

          {services.map((service) => (

            <a
              href={`#ksp-service-${service.id}`}
              className="ksp-quick-link"
              key={service.id}
            >

              <span className="ksp-quick-number">

                {service.id}

              </span>

              <span className="ksp-quick-title">

                {service.title}

              </span>

              <span className="ksp-quick-arrow">

                ↓

              </span>

            </a>

          ))}

        </div>

      </section>

      {/* =====================================
          SERVICES INTRODUCTION
      ===================================== */}

      <section
        className="ksp-introduction"
        id="ksp-all-services"
      >

        <div className="ksp-container">

          <div className="ksp-intro-grid ksp-reveal">

            <div>

              <div className="ksp-label">

                <span></span>

                WHAT WE DO

              </div>

              <h2>

                Building Solutions.

                <br />

                <span>

                  Beyond Expectations.

                </span>

              </h2>

            </div>

            <p>

              Every project comes with its own requirements,
              challenges and opportunities. At KTS Construction,
              our range of services helps you move from an
              initial idea to a well-planned building or
              property solution.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================
          INDIVIDUAL SERVICE SECTIONS
      ===================================== */}

      <section className="ksp-services-list">

        <div className="ksp-container">

          {services.map((service, index) => (

            <article
              className={`ksp-service-row ksp-reveal ${
                index % 2 !== 0 ? "reverse" : ""
              }`}
              key={service.id}
              id={`ksp-service-${service.id}`}
            >

              {/* SERVICE IMAGE */}

              <div className="ksp-service-visual">

                <div className="ksp-service-image">

                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />

                  <div className="ksp-image-overlay"></div>

                  <span className="ksp-image-number">

                    {service.id}

                  </span>

                  <div className="ksp-image-caption">

                    KTS CONSTRUCTION

                  </div>

                  <Link
                    to={service.path}
                    className="ksp-image-arrow"
                    aria-label={`Explore ${service.title}`}
                  >

                    ↗

                  </Link>

                </div>

                <div className="ksp-image-frame"></div>

              </div>

              {/* SERVICE CONTENT */}

              <div className="ksp-service-content">

                <div className="ksp-service-top">

                  <span className="ksp-service-index">

                    SERVICE / {service.id}

                  </span>

                  <span className="ksp-service-category">

                    {service.category}

                  </span>

                </div>

                <h2>

                  {service.title}

                </h2>

                <h3>

                  {service.tagline}

                </h3>

                <p className="ksp-service-description">

                  {service.description}

                </p>

                {/* SERVICE FEATURES */}

                <div className="ksp-service-features">

                  {service.features.map((feature) => (

                    <div
                      className="ksp-feature"
                      key={feature}
                    >

                      <span className="ksp-feature-icon">

                        ✓

                      </span>

                      <span>

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>

                <div className="ksp-service-actions">

                  <Link
                    to={service.path}
                    className="ksp-primary-button"
                  >

                    Explore Service

                    <span>↗</span>

                  </Link>

                  <Link
                    to="/contact"
                    className="ksp-text-link"
                  >

                    Enquire Now

                    <span>↗</span>

                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* =====================================
          CONSTRUCTION COST CALCULATOR
      ===================================== */}

      <section className="ksp-estimate-section">

        <div className="ksp-estimate-background"></div>

        <div className="ksp-container">

          <div className="ksp-estimate-grid ksp-reveal">

            <div className="ksp-estimate-content">

              <div className="ksp-label">

                <span></span>

                PLAN YOUR INVESTMENT

              </div>

              <h2>

                Know Your Budget.

                <br />

                <span>Build With Confidence.</span>

              </h2>

              <p>

                Get a preliminary construction cost estimate
                based on your built-up area and selected
                construction requirements before planning
                your next project.

              </p>

              <Link
                to="/calculator"
                className="ksp-primary-button"
              >

                Calculate Construction Cost

                <span>↗</span>

              </Link>

            </div>

            <div className="ksp-estimate-visual">

              <div className="ksp-calculator-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >

                  <rect
                    x="4"
                    y="2"
                    width="16"
                    height="20"
                    rx="2"
                  />

                  <path d="M8 6h8" />

                  <path d="M8 11h2" />

                  <path d="M14 11h2" />

                  <path d="M8 15h2" />

                  <path d="M14 15h2" />

                  <path d="M8 19h2" />

                  <path d="M14 19h2" />

                </svg>

              </div>

              <span className="ksp-estimate-symbol">

                ₹

              </span>

              <div className="ksp-estimate-visual-text">

                SMART PLANNING

                <br />

                BETTER DECISIONS

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          FINAL CONTACT CTA
      ===================================== */}

      <section className="ksp-final-cta">

        <div
          className="ksp-cta-watermark"
          aria-hidden="true"
        >

          KTS

        </div>

        <div className="ksp-container">

          <div className="ksp-final-content ksp-reveal">

            <div className="ksp-label">

              <span></span>

              YOUR PROJECT STARTS HERE

              <span></span>

            </div>

            <h2>

              Have Something In Mind?

              <br />

              <span>Let's Bring It To Life.</span>

            </h2>

            <p>

              Whether you are planning a new home, a commercial
              building, an interior transformation or a property
              investment, we are ready to discuss your ideas.

            </p>

            <div className="ksp-final-buttons">

              <Link
                to="/contact"
                className="ksp-primary-button"
              >

                Get a Quote

                <span>↗</span>

              </Link>

              <a
                href="tel:+919994493053"
                className="ksp-outline-button"
              >

                Call Our Team

                <span>☎</span>

              </a>

            </div>

            <div className="ksp-final-contact">

              <a href="tel:+919994493053">

                99944 93053

              </a>

              <span>|</span>

              <a href="tel:+916383263524">

                63832 63524

              </a>

            </div>

            <div className="ksp-final-location">

              TENKASI · COIMBATORE

            </div>

          </div>

        </div>

      </section>

    </main>

  );

};