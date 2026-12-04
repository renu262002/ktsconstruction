import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/Renovation.css";

export const Renovation = () => {

  const [comparison, setComparison] = useState(50);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [error, setError] = useState("");

  const WHATSAPP_NUMBER = "916383263524";

  // =========================================
  // RENOVATION SERVICES
  // =========================================

  const services = [
    {
      id: "01",
      title: "Complete Home Renovation",
      category: "Residential",
      description:
        "Give your existing home a refreshed appearance with improved layouts, functional spaces and modern finishes.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Space Reconfiguration",
        "Interior Modernization",
        "Flooring & Wall Finishes",
        "Complete Home Improvement"
      ]
    },
    {
      id: "02",
      title: "Kitchen Remodeling",
      category: "Residential",
      description:
        "Transform your kitchen into a practical and elegant space with improved storage and functional arrangements.",
      image:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Modular Kitchen Planning",
        "Cabinet Replacement",
        "Countertop Upgrades",
        "Storage Optimization"
      ]
    },
    {
      id: "03",
      title: "Bathroom Renovation",
      category: "Residential",
      description:
        "Upgrade your bathroom with comfortable layouts, modern fixtures and suitable waterproofing solutions.",
      image:
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Bathroom Layout Improvement",
        "Tiles & Flooring",
        "Sanitary Fixtures",
        "Plumbing Improvements"
      ]
    },
    {
      id: "04",
      title: "Commercial Renovation",
      category: "Commercial",
      description:
        "Refresh your business environment to improve functionality, professional appearance and customer experience.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Office Remodeling",
        "Retail Space Improvements",
        "Reception Upgrades",
        "Workspace Reconfiguration"
      ]
    },
    {
      id: "05",
      title: "Exterior Renovation",
      category: "Exterior",
      description:
        "Improve the exterior character of your property with refreshed elevation concepts and suitable surface treatments.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Exterior Painting",
        "Facade Improvements",
        "Elevation Modernization",
        "Exterior Material Finishes"
      ]
    },
    {
      id: "06",
      title: "Structural Repairs & Restoration",
      category: "Structural",
      description:
        "Address existing building concerns through professional assessment and appropriate repair planning.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Building Condition Assessment",
        "Crack Evaluation",
        "Water Leakage Assessment",
        "Structural Repair Planning"
      ]
    }
  ];

  // =========================================
  // SERVICE FILTERS
  // =========================================

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Exterior",
    "Structural"
  ];

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter(
          (service) => service.category === activeCategory
        );

  // =========================================
  // RENOVATION BENEFITS
  // =========================================

  const benefits = [
    {
      id: "01",
      icon: "⌂",
      title: "Improved Living Experience",
      description:
        "Create comfortable and functional environments that suit your present lifestyle."
    },
    {
      id: "02",
      icon: "◇",
      title: "Modern Architectural Appearance",
      description:
        "Refresh outdated spaces with contemporary design concepts and refined finishes."
    },
    {
      id: "03",
      icon: "▦",
      title: "Better Space Utilization",
      description:
        "Make effective use of available space through thoughtful planning and practical layouts."
    },
    {
      id: "04",
      icon: "↗",
      title: "Enhanced Property Appeal",
      description:
        "Improve the visual and functional appeal of your existing residential or commercial property."
    }
  ];

  // =========================================
  // RENOVATION WORKING PROCESS
  // =========================================

  const process = [
    {
      id: "01",
      title: "Property Inspection",
      description:
        "Understand the existing building condition and identify areas that require improvement."
    },
    {
      id: "02",
      title: "Requirement Discussion",
      description:
        "Discuss your renovation objectives, preferred designs, functional needs and budget."
    },
    {
      id: "03",
      title: "Renovation Planning",
      description:
        "Develop suitable improvement concepts based on the existing property and approved requirements."
    },
    {
      id: "04",
      title: "Detailed Estimation",
      description:
        "Prepare an estimate based on measurements, materials, labour and the agreed scope of work."
    },
    {
      id: "05",
      title: "Renovation Execution",
      description:
        "Coordinate approved renovation works with attention to workmanship and site requirements."
    },
    {
      id: "06",
      title: "Final Review & Handover",
      description:
        "Review completed improvements against the agreed renovation scope before handover."
    }
  ];

  // =========================================
  // ENQUIRY FORM
  // =========================================

  const initialForm = {
    name: "",
    phone: "",
    location: "",
    property: "",
    service: "",
    area: "",
    budget: "",
    message: ""
  };

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");

  };

  // =========================================
  // SELECT SERVICE
  // =========================================

  const selectService = (service) => {

    setFormData((previous) => ({
      ...previous,
      service: service
    }));

    setError("");

  };

  // =========================================
  // WHATSAPP ENQUIRY
  // =========================================

  const handleSubmit = (event) => {

    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.location.trim() ||
      !formData.property ||
      !formData.service
    ) {

      setError("Please complete all required fields.");
      return;

    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {

      setError("Please enter a valid 10-digit mobile number.");
      return;

    }

    const renovationArea = Number(formData.area);

    if (
      formData.area !== "" &&
      (
        !Number.isFinite(renovationArea) ||
        renovationArea <= 0
      )
    ) {

      setError("Please enter a valid renovation area.");
      return;

    }

    const message = `Hello KTS Construction,

I would like to enquire about your renovation services.

*RENOVATION PROJECT ENQUIRY*

Name: ${formData.name.trim()}
Mobile: ${formData.phone.trim()}
Project Location: ${formData.location.trim()}

Property Type: ${formData.property}
Required Service: ${formData.service}
Approximate Renovation Area: ${formData.area ? renovationArea + " Sq. Ft." : "Not provided"}
Estimated Budget: ${formData.budget || "Yet to Decide"}

Additional Requirements:
${formData.message.trim() || "Would like to discuss directly."}

Please share your renovation process and quotation.

Thank you.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

  };

  const resetForm = () => {

    setFormData(initialForm);
    setError("");

  };

  // =========================================
  // FAQ DATA
  // =========================================

  const faqs = [
    {
      question:
        "How much does home renovation cost?",
      answer:
        "Renovation costs depend on the existing building condition, renovation area, required improvements, selected materials and labour. A detailed estimate can be prepared after assessing the property."
    },
    {
      question:
        "Can I renovate only a particular room?",
      answer:
        "Yes. Renovation requirements can be discussed for individual rooms such as kitchens, bathrooms, bedrooms and living areas, as well as complete properties."
    },
    {
      question:
        "Can an old house be transformed into a modern home?",
      answer:
        "Yes, subject to the existing building condition and structural feasibility. Architectural improvements, interior upgrades and modern finishes can help transform an older property."
    },
    {
      question:
        "Can I change the existing floor plan?",
      answer:
        "Layout changes may be possible depending on the building structure and applicable regulations. Structural modifications require appropriate engineering assessment before execution."
    },
    {
      question:
        "How long does a renovation project take?",
      answer:
        "The duration depends on the property condition, renovation scope, material availability and complexity of the required improvements."
    },
    {
      question:
        "Do you provide commercial renovation services?",
      answer:
        "Commercial renovation requirements can be discussed for offices, retail stores, showrooms and other business environments."
    },
    {
      question:
        "Which locations do you serve?",
      answer:
        "KTS Construction serves renovation requirements in Tenkasi and Coimbatore. Contact our team to discuss your project location."
    }
  ];

  return (

    <main className="kts-renovation-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="krv-hero">

        <div className="krv-hero-image">

          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85"
            alt="Modern renovated interior inspiration"
          />

        </div>

        <div className="krv-hero-overlay"></div>

        <div className="krv-container">

          <div className="krv-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>Renovations</span>

          </div>

          <div className="krv-hero-content">

            <div className="krv-label">

              <span></span>

              RENOVATION & REMODELING

            </div>

            <h1>

              Old Spaces.

              <br />

              New Possibilities.

              <br />

              <span>Beautiful Transformations.</span>

            </h1>

            <p>

              Rediscover the potential of your existing
              property. From simple improvements to
              complete transformations, create a space
              that reflects your present needs and
              future aspirations.

            </p>

            <div className="krv-buttons">

              <a
                href="#krv-enquiry"
                className="krv-primary-button"
              >

                Start Your Renovation

                <span>↗</span>

              </a>

              <a
                href="#krv-transformation"
                className="krv-outline-button"
              >

                Explore Transformations

                <span>↓</span>

              </a>

            </div>

          </div>

        </div>

        <div
          className="krv-hero-number"
          aria-hidden="true"
        >

          05

        </div>

        <div className="krv-hero-bottom">

          <span>RESTORE · REDESIGN · REIMAGINE</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="krv-section krv-introduction">

        <div className="krv-container krv-intro-grid">

          <div className="krv-intro-images">

            <div className="krv-intro-main-image">

              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                alt="Contemporary living room renovation inspiration"
                loading="lazy"
              />

            </div>

            <div className="krv-intro-small-image">

              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85"
                alt="Building renovation work"
                loading="lazy"
              />

            </div>

            <div className="krv-intro-badge">

              <strong>NEW</strong>

              <span>BEGINNINGS</span>

            </div>

          </div>

          <div className="krv-intro-content">

            <div className="krv-label">

              <span></span>

              GIVE YOUR PROPERTY A NEW LIFE

            </div>

            <h2>

              Preserve What Matters.

              <br />

              <span>Transform What Doesn't.</span>

            </h2>

            <p className="krv-intro-highlight">

              A new beginning does not always
              require a new building.

            </p>

            <p>

              KTS Construction provides renovation
              and remodeling solutions for existing
              residential and commercial properties
              in Tenkasi and Coimbatore.

            </p>

            <p>

              Whether your property requires modern
              interiors, improved functionality,
              exterior upgrades or essential repairs,
              we help you explore suitable improvement
              solutions based on its existing condition.

            </p>

            <div className="krv-feature-list">

              {[
                "Customized Renovation Solutions",
                "Practical Space Improvements",
                "Material & Finish Selection",
                "Project-Specific Estimation"
              ].map((feature) => (

                <div key={feature}>

                  <span>✓</span>

                  {feature}

                </div>

              ))}

            </div>

            <a
              href="#krv-enquiry"
              className="krv-primary-button"
            >

              Discuss Your Requirements

              <span>↗</span>

            </a>

          </div>

        </div>

      </section>

      {/* =====================================
          BEFORE & AFTER COMPARISON
      ===================================== */}

      <section
        className="krv-section krv-transformation"
        id="krv-transformation"
      >

        <div className="krv-container">

          <div className="krv-center-heading">

            <div className="krv-label">

              <span></span>

              THE POWER OF TRANSFORMATION

              <span></span>

            </div>

            <h2>

              Imagine The Difference.

              <br />

              <span>Experience The Possibilities.</span>

            </h2>

            <p>

              Move the slider to compare two interior
              design references and explore how different
              finishes can change the character of a space.

            </p>

          </div>

          <div className="krv-comparison-wrapper">

            <div className="krv-comparison">

              {/* FIRST IMAGE */}

              <img
                className="krv-comparison-before"
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=85"
                alt="Initial interior design reference"
                loading="lazy"
              />

              {/* SECOND IMAGE */}

              <img
                className="krv-comparison-after"
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
                alt="Refined interior design reference"
                loading="lazy"
                style={{
                  clipPath: `inset(0 0 0 ${comparison}%)`
                }}
              />

              <span className="krv-before-label">

                BEFORE CONCEPT

              </span>

              <span className="krv-after-label">

                AFTER CONCEPT

              </span>

              {/* SLIDER DIVIDER */}

              <div
                className="krv-comparison-divider"
                style={{
                  left: `${comparison}%`
                }}
                aria-hidden="true"
              >

                <div className="krv-comparison-handle">

                  <span>←</span>

                  <span>→</span>

                </div>

              </div>

              {/* INTERACTIVE RANGE INPUT */}

              <input
                className="krv-comparison-input"
                type="range"
                min="0"
                max="100"
                step="1"
                value={comparison}
                aria-label="Compare interior design references"
                onChange={(event) =>
                  setComparison(Number(event.target.value))
                }
              />

            </div>

            <div className="krv-comparison-bottom">

              <span>EXISTING STYLE</span>

              <p>← Drag to compare →</p>

              <span>MODERN STYLE</span>

            </div>

          </div>

          <p className="krv-note">

            Independent illustrative photographs used
            to demonstrate the comparison feature.
            These are not actual before and after images
            of the same KTS renovation project.

          </p>

        </div>

      </section>

      {/* =====================================
          RENOVATION SERVICES
      ===================================== */}

      <section className="krv-section krv-services">

        <div className="krv-container">

          <div className="krv-section-heading">

            <div>

              <div className="krv-label">

                <span></span>

                OUR RENOVATION SOLUTIONS

              </div>

              <h2>

                Refresh Your Space.

                <br />

                <span>Redefine Your Lifestyle.</span>

              </h2>

            </div>

            <p>

              Explore renovation solutions designed
              around the specific requirements of
              your existing property.

            </p>

          </div>

          {/* SERVICE FILTER */}

          <div
            className="krv-filters"
            aria-label="Filter renovation services"
          >

            {categories.map((category) => (

              <button
                type="button"
                key={category}
                className={`krv-filter-button ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >

                {category}

              </button>

            ))}

          </div>

          <div
            className="krv-service-grid"
            key={activeCategory}
          >

            {filteredServices.map((service) => (

              <article
                className="krv-service-card"
                key={service.id}
              >

                <div className="krv-service-image">

                  <img
                    src={service.image}
                    alt={service.title + " inspiration"}
                    loading="lazy"
                  />

                  <div className="krv-service-overlay"></div>

                  <span className="krv-service-number">

                    {service.id}

                  </span>

                </div>

                <div className="krv-service-content">

                  <span className="krv-small-label">

                    {service.category.toUpperCase()}

                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="krv-service-features">

                    {service.features.map((feature) => (

                      <div key={feature}>

                        <span>✓</span>

                        {feature}

                      </div>

                    ))}

                  </div>

                  <a
                    href="#krv-enquiry"
                    className="krv-text-link"
                    onClick={() => selectService(service.title)}
                  >

                    Request This Service

                    <span>↗</span>

                  </a>

                </div>

                <div className="krv-card-line"></div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          RENOVATION BENEFITS
      ===================================== */}

      <section className="krv-benefits">

        <div className="krv-benefits-image">

          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85"
            alt="Modern property design inspiration"
            loading="lazy"
          />

          <div className="krv-benefits-overlay"></div>

          <div className="krv-benefits-caption">

            <span>REIMAGINE YOUR PROPERTY</span>

            <h3>

              Same Address.

              <br />

              A Whole New Experience.

            </h3>

          </div>

        </div>

        <div className="krv-benefits-content">

          <div className="krv-label">

            <span></span>

            WHY RENOVATE?

          </div>

          <h2>

            More Than

            <br />

            <span>A Visual Upgrade.</span>

          </h2>

          <p>

            Thoughtful renovation can improve the way
            your property looks, feels and functions.

          </p>

          <div className="krv-benefits-list">

            {benefits.map((benefit) => (

              <article
                className="krv-benefit"
                key={benefit.id}
              >

                <div className="krv-benefit-icon">

                  {benefit.icon}

                </div>

                <div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          WORKING PROCESS
      ===================================== */}

      <section className="krv-section krv-process">

        <div className="krv-container">

          <div className="krv-center-heading">

            <div className="krv-label">

              <span></span>

              OUR RENOVATION PROCESS

              <span></span>

            </div>

            <h2>

              From Existing Spaces

              <br />

              <span>To New Experiences.</span>

            </h2>

            <p>

              A structured approach to understanding,
              planning and transforming your property.

            </p>

          </div>

          <div className="krv-process-grid">

            {process.map((step) => (

              <article
                className="krv-process-card"
                key={step.id}
              >

                <div className="krv-process-top">

                  <span className="krv-process-number">

                    {step.id}

                  </span>

                  <span className="krv-process-arrow">

                    ↗

                  </span>

                </div>

                <span className="krv-small-label">

                  STEP {step.id}

                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          RENOVATION ESTIMATION BANNER
      ===================================== */}

      <section className="krv-section krv-estimate">

        <div className="krv-container krv-estimate-grid">

          <div>

            <div className="krv-label">

              <span></span>

              PLAN YOUR TRANSFORMATION

            </div>

            <h2>

              Renovate Smart.

              <br />

              <span>Invest With Clarity.</span>

            </h2>

            <p>

              Every renovation project is different.
              Your estimate depends on the current
              condition of your property and the
              improvements you require.

            </p>

            <a
              href="#krv-enquiry"
              className="krv-primary-button"
            >

              Request Renovation Estimate

              <span>↗</span>

            </a>

          </div>

          <div className="krv-estimate-panel">

            <div className="krv-estimate-symbol">

              ₹

            </div>

            <span className="krv-small-label">

              CUSTOMIZED RENOVATION ESTIMATION

            </span>

            <h3>Designed Around Your Budget.</h3>

            <div className="krv-estimate-line"></div>

            <div className="krv-feature-list">

              {[
                "Existing Property Condition",
                "Required Renovation Area",
                "Material Selection",
                "Labour & Installation",
                "Finishing Requirements",
                "Agreed Project Scope"
              ].map((feature) => (

                <div key={feature}>

                  <span>✓</span>

                  {feature}

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          RENOVATION ENQUIRY FORM
      ===================================== */}

      <section
        className="krv-section krv-enquiry"
        id="krv-enquiry"
      >

        <div className="krv-container krv-enquiry-grid">

          <div className="krv-enquiry-content">

            <div className="krv-label">

              <span></span>

              LET'S TRANSFORM YOUR PROPERTY

            </div>

            <h2>

              Your Existing Space.

              <br />

              <span>Your Next Chapter.</span>

            </h2>

            <p>

              Tell us about your property and the
              improvements you have in mind. Our team
              can help you discuss suitable renovation
              options and project estimation.

            </p>

            <div className="krv-enquiry-image">

              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
                alt="Renovation planning and design discussion"
                loading="lazy"
              />

              <div>

                <span>PLAN YOUR PROPERTY IMPROVEMENT</span>

                <h3>

                  Great Changes Begin

                  <br />

                  With A Conversation.

                </h3>

              </div>

            </div>

            <div className="krv-direct-contact">

              <span>CONTACT OUR TEAM</span>

              <a href="tel:+919994493053">

                +91 99944 93053

              </a>

              <a href="tel:+916383263524">

                +91 63832 63524

              </a>

              <p>Tenkasi | Coimbatore</p>

            </div>

          </div>

          {/* ENQUIRY FORM */}

          <div className="krv-form-panel">

            <div className="krv-small-label">

              RENOVATION PROJECT ENQUIRY

            </div>

            <h3>Tell Us About Your Property.</h3>

            <p className="krv-form-intro">

              Share your requirements to request
              a customized renovation quotation.

            </p>

            <form onSubmit={handleSubmit}>

              <div className="krv-form-grid">

                <div className="krv-field">

                  <label htmlFor="krv-name">

                    Full Name *

                  </label>

                  <input
                    id="krv-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />

                </div>

                <div className="krv-field">

                  <label htmlFor="krv-phone">

                    Mobile Number *

                  </label>

                  <input
                    id="krv-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                  />

                </div>

                <div className="krv-field full">

                  <label htmlFor="krv-location">

                    Property Location *

                  </label>

                  <input
                    id="krv-location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter property location"
                    required
                  />

                </div>

                <div className="krv-field full">

                  <label htmlFor="krv-property">

                    Property Type *

                  </label>

                  <select
                    id="krv-property"
                    name="property"
                    value={formData.property}
                    onChange={handleChange}
                    required
                  >

                    <option value="">

                      Select property type

                    </option>

                    <option>Individual House</option>

                    <option>Apartment</option>

                    <option>Villa</option>

                    <option>Office Building</option>

                    <option>Retail Store / Showroom</option>

                    <option>Commercial Building</option>

                    <option>Other Property</option>

                  </select>

                </div>

                <div className="krv-field full">

                  <label htmlFor="krv-service">

                    Required Renovation Service *

                  </label>

                  <select
                    id="krv-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="">

                      Select renovation service

                    </option>

                    {services.map((service) => (

                      <option
                        key={service.id}
                        value={service.title}
                      >

                        {service.title}

                      </option>

                    ))}

                    <option>Multiple Renovation Works</option>

                  </select>

                </div>

                <div className="krv-field">

                  <label htmlFor="krv-area">

                    Renovation Area (Sq. Ft.)

                  </label>

                  <input
                    id="krv-area"
                    type="number"
                    name="area"
                    min="0.01"
                    step="any"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Eg. 1200"
                  />

                </div>

                <div className="krv-field">

                  <label htmlFor="krv-budget">

                    Estimated Budget

                  </label>

                  <select
                    id="krv-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >

                    <option value="">Select budget</option>

                    <option>Below ₹1 Lakh</option>

                    <option>₹1 Lakh - ₹5 Lakhs</option>

                    <option>₹5 Lakhs - ₹10 Lakhs</option>

                    <option>₹10 Lakhs - ₹25 Lakhs</option>

                    <option>Above ₹25 Lakhs</option>

                    <option>Yet to Decide</option>

                  </select>

                </div>

                <div className="krv-field full">

                  <label htmlFor="krv-message">

                    Additional Requirements

                  </label>

                  <textarea
                    id="krv-message"
                    name="message"
                    rows="5"
                    maxLength={1500}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your existing property, required improvements and preferred renovation style..."
                  />

                </div>

              </div>

              {error && (

                <div
                  className="krv-form-error"
                  role="alert"
                >

                  {error}

                </div>

              )}

              <button
                type="submit"
                className="krv-primary-button krv-submit"
              >

                Request Quote via WhatsApp

                <span>↗</span>

              </button>

              <button
                type="button"
                className="krv-reset"
                onClick={resetForm}
              >

                Clear Form

              </button>

              <p className="krv-form-note">

                Your entered details will be included
                in a WhatsApp message. Review and send
                the message to complete your enquiry.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="krv-section krv-faq">

        <div className="krv-container krv-faq-grid">

          <div className="krv-faq-heading">

            <div className="krv-label">

              <span></span>

              RENOVATION FAQ

            </div>

            <h2>

              Before You Renovate.

              <br />

              <span>Know Your Options.</span>

            </h2>

            <p>

              Find answers to common questions about
              renovating and improving your existing
              property.

            </p>

            <Link
              to="/contact"
              className="krv-text-link"
            >

              Speak With Our Team

              <span>↗</span>

            </Link>

          </div>

          <div className="krv-faq-list">

            {faqs.map((faq, index) => (

              <article
                className={`krv-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="krv-faq-question"
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                  aria-expanded={activeFaq === index}
                  aria-controls={`krv-answer-${index}`}
                >

                  <span className="krv-faq-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <span className="krv-question-text">

                    {faq.question}

                  </span>

                  <span className="krv-faq-toggle">

                    {activeFaq === index ? "−" : "+"}

                  </span>

                </button>

                <div
                  className="krv-faq-answer"
                  id={`krv-answer-${index}`}
                  aria-hidden={activeFaq !== index}
                >

                  <div>

                    <p>{faq.answer}</p>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="krv-final-cta">

        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="krv-final-overlay"></div>

        <div className="krv-final-content">

          <div className="krv-label">

            <span></span>

            YOUR PROPERTY. REIMAGINED.

            <span></span>

          </div>

          <h2>

            Don't Just Renovate.

            <br />

            <span>Rediscover Your Space.</span>

          </h2>

          <p>

            Give your existing property the attention
            it deserves. Start your next chapter
            with KTS Construction.

          </p>

          <div className="krv-buttons">

            <a
              href="#krv-enquiry"
              className="krv-primary-button"
            >

              Start Your Renovation

              <span>↗</span>

            </a>

            <Link
              to="/projects"
              className="krv-outline-button"
            >

              Explore Our Portfolio

              <span>↗</span>

            </Link>

          </div>

          <div className="krv-final-contact">

            <a href="tel:+919994493053">

              99944 93053

            </a>

            <span>|</span>

            <a href="tel:+916383263524">

              63832 63524

            </a>

          </div>

          <span className="krv-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

    </main>

  );

};