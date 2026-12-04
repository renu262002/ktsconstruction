import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/CommercialConstruction.css";

export const CommercialConstruction = () => {

  const [activeStage, setActiveStage] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  // =========================================
  // COMMERCIAL BUILDING TYPES
  // =========================================

  const buildingTypes = [
    {
      id: "01",
      title: "Office Buildings",
      category: "CORPORATE SPACES",
      description:
        "Professional workspaces designed to support productivity, collaboration and everyday business operations.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "02",
      title: "Retail & Showrooms",
      category: "CUSTOMER EXPERIENCES",
      description:
        "Attractive commercial environments that enhance product visibility, accessibility and customer experience.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "03",
      title: "Commercial Complexes",
      category: "MULTIPURPOSE SPACES",
      description:
        "Well-planned commercial developments designed to accommodate multiple businesses and functional requirements.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "04",
      title: "Business Infrastructure",
      category: "BUSINESS DEVELOPMENT",
      description:
        "Customized building solutions that respond to operational requirements, available land and future business needs.",
      image:
        "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85"
    }
  ];

  // =========================================
  // COMMERCIAL CONSTRUCTION SOLUTIONS
  // =========================================

  const solutions = [
    {
      id: "01",
      icon: "building",
      title: "Structural Construction",
      description:
        "Foundation and structural development based on approved engineering designs and commercial building requirements."
    },
    {
      id: "02",
      icon: "layout",
      title: "Commercial Space Planning",
      description:
        "Efficient space allocation that considers customer movement, employee requirements and business functionality."
    },
    {
      id: "03",
      icon: "electric",
      title: "Electrical & Utility Planning",
      description:
        "Planning electrical, lighting and utility provisions according to the operational requirements of the building."
    },
    {
      id: "04",
      icon: "design",
      title: "Architectural Facade",
      description:
        "Exterior design concepts that complement your business identity and the architectural character of your property."
    },
    {
      id: "05",
      icon: "interior",
      title: "Commercial Interiors",
      description:
        "Interior planning and finishing solutions that balance professional aesthetics with practical everyday use."
    },
    {
      id: "06",
      icon: "shield",
      title: "Safety & Accessibility",
      description:
        "Consideration of applicable building regulations, accessibility requirements and project-specific safety provisions."
    }
  ];

  // =========================================
  // SVG ICONS
  // =========================================

  const icons = {

    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 21v-5h6v5" />
        <path d="M8 7h2M14 7h2M8 11h2M14 11h2" />
      </>
    ),

    layout: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M12 3v18M3 12h9M12 9h9" />
      </>
    ),

    electric: (
      <>
        <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />
      </>
    ),

    design: (
      <>
        <path d="m3 12 9-9 9 9" />
        <path d="M5 10v11h14V10M9 21v-7h6v7" />
      </>
    ),

    interior: (
      <>
        <rect x="3" y="11" width="18" height="8" rx="2" />
        <path d="M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M5 19v2M19 19v2" />
      </>
    ),

    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-9 10-9 10s-9-5-9-10V6l9-4Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    )

  };

  // =========================================
  // COMMERCIAL CONSTRUCTION STAGES
  // =========================================

  const stages = [
    {
      id: "01",
      title: "Business Consultation",
      heading: "Understanding Your Business.",
      description:
        "We begin by understanding the purpose of your commercial building, business operations, customer requirements and future objectives.",
      points: [
        "Business requirements",
        "Project location",
        "Available land and space",
        "Initial investment planning"
      ],
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85"
    },
    {
      id: "02",
      title: "Architectural Planning",
      heading: "Designing For Functionality.",
      description:
        "Architectural concepts and floor plans are developed considering the intended use of the building, space efficiency and applicable regulations.",
      points: [
        "Commercial floor plans",
        "Exterior elevation concepts",
        "Space utilization",
        "Design review"
      ],
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85"
    },
    {
      id: "03",
      title: "Project Estimation",
      heading: "Planning Your Investment.",
      description:
        "The proposed building scope, construction requirements and material specifications are considered to prepare a project-specific estimate.",
      points: [
        "Detailed scope discussion",
        "Material specifications",
        "Construction estimation",
        "Project schedule planning"
      ],
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
    },
    {
      id: "04",
      title: "Construction Execution",
      heading: "Transforming Plans Into Structures.",
      description:
        "Commercial construction progresses according to approved designs, agreed specifications and project-specific engineering requirements.",
      points: [
        "Foundation development",
        "Structural construction",
        "Utility provisions",
        "Construction coordination"
      ],
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85"
    },
    {
      id: "05",
      title: "Interior & Finishing",
      heading: "Preparing Spaces For Business.",
      description:
        "Interior works and finishing requirements are coordinated to create a functional commercial environment suited to the intended business.",
      points: [
        "Flooring and wall finishes",
        "Lighting arrangements",
        "Interior installations",
        "Final finishing works"
      ],
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85"
    },
    {
      id: "06",
      title: "Project Handover",
      heading: "Ready For Your Next Chapter.",
      description:
        "The completed building is reviewed against the agreed scope before project handover.",
      points: [
        "Final construction review",
        "Finishing inspections",
        "Scope verification",
        "Project handover"
      ],
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85"
    }
  ];

  // =========================================
  // COMMERCIAL ADVANTAGES
  // =========================================

  const advantages = [
    {
      id: "01",
      title: "Operational Efficiency",
      description:
        "Space planning that considers daily business activities, workflows and customer movement."
    },
    {
      id: "02",
      title: "Professional Brand Identity",
      description:
        "Architectural and interior concepts that reflect the character and positioning of your business."
    },
    {
      id: "03",
      title: "Future Expansion",
      description:
        "Thoughtful planning that considers changing business requirements and future development possibilities."
    },
    {
      id: "04",
      title: "Long-Term Functionality",
      description:
        "Practical construction and material considerations that support durability, usability and maintenance."
    }
  ];

  // =========================================
  // COMMERCIAL GALLERY
  // =========================================

  const gallery = [
    {
      id: "01",
      title: "Corporate Architecture",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
    },
    {
      id: "02",
      title: "Professional Workspaces",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "03",
      title: "Retail Environments",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "04",
      title: "Contemporary Commercial Design",
      image:
        "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85"
    }
  ];

  // =========================================
  // FAQ DATA
  // =========================================

  const faqs = [
    {
      question:
        "What types of commercial buildings do you construct?",
      answer:
        "We offer commercial construction solutions for office buildings, retail spaces, showrooms, commercial complexes and customized business infrastructure, subject to project requirements."
    },
    {
      question:
        "How much does commercial construction cost?",
      answer:
        "Commercial construction costs depend on building size, structural requirements, site conditions, materials, utility systems and finishing specifications. Contact our team for a project-specific quotation."
    },
    {
      question:
        "Can you customize the building according to my business requirements?",
      answer:
        "Yes. Commercial building designs can be developed around your business operations, customer requirements, available land and budget, subject to applicable regulations."
    },
    {
      question:
        "Do you provide commercial interior design?",
      answer:
        "Yes. Commercial interior design and estimation can be discussed along with construction requirements or as a separate service."
    },
    {
      question:
        "How long does commercial construction take?",
      answer:
        "The construction duration depends on the building size, complexity, approvals, site conditions, material availability and agreed project scope."
    },
    {
      question:
        "Where do you provide commercial construction services?",
      answer:
        "KTS Construction serves commercial construction requirements in Tenkasi and Coimbatore. Contact our team to discuss your project location."
    }
  ];

  const currentStage = stages[activeStage];

  return (

    <main className="kts-commercial-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kcc-hero">

        <div className="kcc-hero-image">

          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
            alt="Modern commercial office architecture"
          />

        </div>

        <div className="kcc-hero-overlay"></div>

        <div className="kcc-hero-grid-pattern"></div>

        <div className="kcc-hero-container">

          <div className="kcc-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>Commercial Construction</span>

          </div>

          <div className="kcc-hero-content">

            <div className="kcc-label">

              <span></span>

              COMMERCIAL CONSTRUCTION

            </div>

            <h1>

              Building Spaces

              <br />

              For Business.

              <br />

              <span>Designed For Growth.</span>

            </h1>

            <p>

              Transform your business vision into a
              functional commercial environment with
              thoughtful architecture, practical planning
              and quality construction.

            </p>

            <div className="kcc-hero-buttons">

              <Link
                to="/contact"
                className="kcc-primary-button"
              >

                Discuss Your Commercial Project

                <span>↗</span>

              </Link>

              <a
                href="#kcc-building-types"
                className="kcc-outline-button"
              >

                Explore Solutions

                <span>↓</span>

              </a>

            </div>

          </div>

        </div>

        <div className="kcc-hero-number">

          <strong>02</strong>

          <span>COMMERCIAL DIVISION</span>

        </div>

        <div className="kcc-hero-bottom">

          <span>ARCHITECTURE · BUSINESS · GROWTH</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          COMMERCIAL INTRODUCTION
      ===================================== */}

      <section className="kcc-introduction">

        <div className="kcc-container">

          <div className="kcc-intro-grid">

            <div className="kcc-intro-image">

              <img
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85"
                alt="Contemporary commercial building"
                loading="lazy"
              />

              <div className="kcc-intro-image-label">

                BUILT FOR BUSINESS

              </div>

            </div>

            <div className="kcc-intro-content">

              <div className="kcc-label">

                <span></span>

                COMMERCIAL BUILDING SOLUTIONS

              </div>

              <h2>

                Your Business.

                <br />

                <span>Our Building Expertise.</span>

              </h2>

              <p className="kcc-intro-highlight">

                A commercial building is more than an
                infrastructure investment. It is an
                environment that shapes the way your
                business operates and grows.

              </p>

              <p>

                KTS Construction provides commercial
                construction solutions in Tenkasi
                and Coimbatore, considering the unique
                requirements of different businesses
                and commercial properties.

              </p>

              <p>

                From architectural planning and structural
                construction to commercial interiors and
                finishing requirements, we focus on
                creating spaces that serve a clear purpose.

              </p>

              <div className="kcc-intro-features">

                {[
                  "Business-Oriented Planning",
                  "Functional Architecture",
                  "Customized Building Solutions",
                  "Organized Project Execution"
                ].map((feature) => (

                  <div key={feature}>

                    <span>✓</span>

                    {feature}

                  </div>

                ))}

              </div>

              <Link
                to="/contact"
                className="kcc-primary-button"
              >

                Start Your Project

                <span>↗</span>

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          TYPES OF COMMERCIAL BUILDINGS
      ===================================== */}

      <section
        className="kcc-building-types"
        id="kcc-building-types"
      >

        <div className="kcc-container">

          <div className="kcc-section-heading">

            <div>

              <div className="kcc-label">

                <span></span>

                WHAT WE BUILD

              </div>

              <h2>

                Different Businesses.

                <br />

                <span>Distinctive Spaces.</span>

              </h2>

            </div>

            <p>

              Explore commercial construction solutions
              designed around different industries,
              operational needs and business environments.

            </p>

          </div>

          <div className="kcc-building-grid">

            {buildingTypes.map((building) => (

              <article
                className="kcc-building-card"
                key={building.id}
              >

                <div className="kcc-building-image">

                  <img
                    src={building.image}
                    alt={building.title}
                    loading="lazy"
                  />

                  <div className="kcc-building-overlay"></div>

                  <span className="kcc-building-number">

                    {building.id}

                  </span>

                </div>

                <div className="kcc-building-content">

                  <span className="kcc-building-category">

                    {building.category}

                  </span>

                  <h3>{building.title}</h3>

                  <p>{building.description}</p>

                  <Link
                    to="/contact"
                    className="kcc-text-link"
                  >

                    Discuss Your Requirements

                    <span>↗</span>

                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          CONSTRUCTION SOLUTIONS
      ===================================== */}

      <section className="kcc-solutions">

        <div className="kcc-container">

          <div className="kcc-center-heading">

            <div className="kcc-label">

              <span></span>

              COMPLETE COMMERCIAL SOLUTIONS

              <span></span>

            </div>

            <h2>

              Every Detail.

              <span> Every Requirement.</span>

            </h2>

            <p>

              Commercial construction requires careful
              coordination of structural, architectural
              and operational considerations.

            </p>

          </div>

          <div className="kcc-solutions-grid">

            {solutions.map((solution) => (

              <article
                className="kcc-solution-card"
                key={solution.id}
              >

                <div className="kcc-solution-top">

                  <div className="kcc-solution-icon">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >

                      {icons[solution.icon]}

                    </svg>

                  </div>

                  <span className="kcc-solution-number">

                    {solution.id}

                  </span>

                </div>

                <h3>{solution.title}</h3>

                <p>{solution.description}</p>

                <div className="kcc-solution-line"></div>

              </article>

            ))}

          </div>

          <p className="kcc-solution-note">

            Final construction inclusions depend on
            the approved building design, project
            requirements and agreed quotation.

          </p>

        </div>

      </section>

      {/* =====================================
          INTERACTIVE COMMERCIAL PROCESS
      ===================================== */}

      <section className="kcc-process">

        <div className="kcc-container">

          <div className="kcc-section-heading">

            <div>

              <div className="kcc-label">

                <span></span>

                FROM PLANNING TO EXECUTION

              </div>

              <h2>

                Your Business Vision.

                <br />

                <span>Our Construction Journey.</span>

              </h2>

            </div>

            <p>

              Discover the stages involved in bringing
              your commercial construction project
              from an initial concept to completion.

            </p>

          </div>

          <div className="kcc-process-layout">

            {/* LEFT SIDE STAGE BUTTONS */}

            <div
              className="kcc-process-tabs"
              aria-label="Commercial construction stages"
            >

              {stages.map((stage, index) => (

                <button
                  type="button"
                  key={stage.id}
                  className={`kcc-process-tab ${
                    activeStage === index ? "active" : ""
                  }`}
                  onClick={() => setActiveStage(index)}
                  aria-pressed={activeStage === index}
                >

                  <span className="kcc-tab-number">

                    {stage.id}

                  </span>

                  <span className="kcc-tab-title">

                    {stage.title}

                  </span>

                  <span className="kcc-tab-arrow">

                    →

                  </span>

                </button>

              ))}

            </div>

            {/* RIGHT SIDE ACTIVE CONTENT */}

            <div
              className="kcc-process-panel"
              key={activeStage}
            >

              <div className="kcc-process-image">

                <img
                  src={currentStage.image}
                  alt={currentStage.title}
                  loading="lazy"
                />

                <span className="kcc-process-image-label">

                  STAGE {currentStage.id} / 06

                </span>

              </div>

              <div className="kcc-process-content">

                <div className="kcc-label">

                  <span></span>

                  {currentStage.title}

                </div>

                <h3>{currentStage.heading}</h3>

                <p>{currentStage.description}</p>

                <div className="kcc-process-points">

                  {currentStage.points.map((point) => (

                    <div key={point}>

                      <span>✓</span>

                      {point}

                    </div>

                  ))}

                </div>

                <div className="kcc-process-navigation">

                  <button
                    type="button"
                    onClick={() =>
                      setActiveStage((previous) =>
                        Math.max(previous - 1, 0)
                      )
                    }
                    disabled={activeStage === 0}
                    aria-label="Previous stage"
                  >

                    ←

                  </button>

                  <span>

                    {currentStage.id} / 06

                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveStage((previous) =>
                        Math.min(
                          previous + 1,
                          stages.length - 1
                        )
                      )
                    }
                    disabled={
                      activeStage === stages.length - 1
                    }
                    aria-label="Next stage"
                  >

                    →

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          BUSINESS ADVANTAGES
      ===================================== */}

      <section className="kcc-advantages">

        <div className="kcc-advantages-image">

          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85"
            alt="Modern professional office environment"
            loading="lazy"
          />

          <div className="kcc-advantages-image-overlay"></div>

          <div className="kcc-advantages-image-content">

            <span>BUILT AROUND YOUR BUSINESS</span>

            <h3>

              Better Spaces.

              <br />

              Greater Possibilities.

            </h3>

          </div>

        </div>

        <div className="kcc-advantages-content">

          <div className="kcc-label">

            <span></span>

            BEYOND CONSTRUCTION

          </div>

          <h2>

            Spaces That Support

            <br />

            <span>Your Business Growth.</span>

          </h2>

          <div className="kcc-advantages-list">

            {advantages.map((advantage) => (

              <article
                className="kcc-advantage"
                key={advantage.id}
              >

                <div className="kcc-advantage-number">

                  {advantage.id}

                </div>

                <div>

                  <h3>{advantage.title}</h3>

                  <p>{advantage.description}</p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          COMMERCIAL DESIGN GALLERY
      ===================================== */}

      <section className="kcc-gallery-section">

        <div className="kcc-container">

          <div className="kcc-section-heading">

            <div>

              <div className="kcc-label">

                <span></span>

                COMMERCIAL DESIGN INSPIRATION

              </div>

              <h2>

                Architecture Meets

                <br />

                <span>Business Purpose.</span>

              </h2>

            </div>

            <p>

              Explore commercial architectural concepts
              and professional environments for your
              upcoming business project.

            </p>

          </div>

          <div className="kcc-gallery-grid">

            {gallery.map((item, index) => (

              <article
                className={`kcc-gallery-card ${
                  index === 0 ? "large" : ""
                }`}
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="kcc-gallery-overlay"></div>

                <div className="kcc-gallery-top">

                  <span>{item.id}</span>

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title} image`}
                  >

                    ↗

                  </a>

                </div>

                <div className="kcc-gallery-content">

                  <span>DESIGN INSPIRATION</span>

                  <h3>{item.title}</h3>

                </div>

              </article>

            ))}

          </div>

          <div className="kcc-gallery-footer">

            <p>

              Images are illustrative architectural
              references.

            </p>

            <Link
              to="/projects"
              className="kcc-primary-button"
            >

              Explore Our Portfolio

              <span>↗</span>

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================
          COMMERCIAL ESTIMATION
      ===================================== */}

      <section className="kcc-estimate">

        <div className="kcc-container">

          <div className="kcc-estimate-grid">

            <div className="kcc-estimate-content">

              <div className="kcc-label">

                <span></span>

                COMMERCIAL PROJECT PLANNING

              </div>

              <h2>

                Plan Your Investment.

                <br />

                <span>Build With Clarity.</span>

              </h2>

              <p>

                Every commercial building has unique
                construction and operational requirements.
                Discuss your project scope with our team
                to receive a customized construction
                estimate.

              </p>

              <Link
                to="/contact"
                className="kcc-primary-button"
              >

                Request Commercial Quotation

                <span>↗</span>

              </Link>

            </div>

            <div className="kcc-estimate-panel">

              <span className="kcc-estimate-label">

                PROJECT-SPECIFIC ESTIMATION

              </span>

              <div className="kcc-estimate-symbol">

                ₹

              </div>

              <h3>Customized Pricing</h3>

              <div className="kcc-estimate-line"></div>

              <p>

                Based on building area, structural
                requirements, materials, utility systems
                and finishing specifications.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="kcc-faq">

        <div className="kcc-container">

          <div className="kcc-faq-layout">

            <div className="kcc-faq-heading">

              <div className="kcc-label">

                <span></span>

                BEFORE YOU START

              </div>

              <h2>

                Commercial Construction

                <br />

                <span>Made Clear.</span>

              </h2>

              <p>

                Find answers to common questions
                about commercial building construction
                and project planning.

              </p>

              <Link
                to="/contact"
                className="kcc-text-link"
              >

                Speak With Our Team

                <span>↗</span>

              </Link>

            </div>

            <div className="kcc-faq-list">

              {faqs.map((faq, index) => (

                <article
                  className={`kcc-faq-item ${
                    activeFaq === index ? "active" : ""
                  }`}
                  key={faq.question}
                >

                  <button
                    type="button"
                    className="kcc-faq-question"
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === index ? -1 : index
                      )
                    }
                    aria-expanded={activeFaq === index}
                    aria-controls={`kcc-answer-${index}`}
                  >

                    <span className="kcc-faq-number">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <span className="kcc-question-text">

                      {faq.question}

                    </span>

                    <span className="kcc-faq-toggle">

                      {activeFaq === index ? "−" : "+"}

                    </span>

                  </button>

                  <div
                    className="kcc-faq-answer"
                    id={`kcc-answer-${index}`}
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

        </div>

      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="kcc-final-cta">

        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="kcc-final-overlay"></div>

        <div className="kcc-final-content">

          <div className="kcc-label">

            <span></span>

            YOUR BUSINESS. YOUR FUTURE.

            <span></span>

          </div>

          <h2>

            Build The Space.

            <br />

            <span>Grow The Business.</span>

          </h2>

          <p>

            Planning a new office, showroom or commercial
            development? Connect with KTS Construction
            to discuss your next business project.

          </p>

          <div className="kcc-final-buttons">

            <Link
              to="/contact"
              className="kcc-primary-button"
            >

              Discuss Your Commercial Project

              <span>↗</span>

            </Link>

            <a
              href="tel:+919994493053"
              className="kcc-outline-button"
            >

              Call Our Team

              <span>☎</span>

            </a>

          </div>

          <div className="kcc-final-contact">

            <a href="tel:+919994493053">
              99944 93053
            </a>

            <span>|</span>

            <a href="tel:+916383263524">
              63832 63524
            </a>

          </div>

          <span className="kcc-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

    </main>

  );

};