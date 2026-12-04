import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/ResidentialConstruction.css";

export const ResidentialConstruction = () => {

  const [activeStage, setActiveStage] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  // =========================================
  // RESIDENTIAL PROPERTY TYPES
  // =========================================

  const homeTypes = [
    {
      id: "01",
      title: "Individual Houses",
      description:
        "Personalized homes designed around your family's requirements, lifestyle and available land.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "02",
      title: "Luxury Villas",
      description:
        "Spacious residences featuring refined architecture, elegant interiors and thoughtful outdoor spaces.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "03",
      title: "Duplex Houses",
      description:
        "Multi-level residential designs that balance privacy, family living and efficient space utilization.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"
    },
    {
      id: "04",
      title: "Customized Homes",
      description:
        "Tailor-made residential solutions based on your preferred architectural style, budget and requirements.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
    }
  ];

  // =========================================
  // CONSTRUCTION SCOPE
  // =========================================

  const specifications = [
    {
      id: "01",
      icon: "⌂",
      title: "Foundation & Structure",
      description:
        "Foundation planning and structural construction based on site conditions and approved engineering designs."
    },
    {
      id: "02",
      icon: "▦",
      title: "Brickwork & Plastering",
      description:
        "Wall construction, internal partitions and surface preparation according to project specifications."
    },
    {
      id: "03",
      icon: "ϟ",
      title: "Electrical Works",
      description:
        "Electrical point planning, wiring provisions and installation based on household requirements."
    },
    {
      id: "04",
      icon: "♧",
      title: "Plumbing & Sanitation",
      description:
        "Water supply, drainage and sanitary installation planning for comfortable everyday living."
    },
    {
      id: "05",
      icon: "◇",
      title: "Flooring & Finishing",
      description:
        "Flooring, painting, surface finishes and material selection based on your approved preferences."
    },
    {
      id: "06",
      icon: "▣",
      title: "Doors & Windows",
      description:
        "Suitable door and window arrangements considering ventilation, natural lighting and functionality."
    }
  ];

  // =========================================
  // CONSTRUCTION STAGES
  // =========================================

  const stages = [
    {
      number: "01",
      title: "Site Assessment",
      heading: "Understanding Your Land.",
      description:
        "We begin by understanding your site dimensions, access, surroundings and residential requirements. These details help establish a practical foundation for project planning.",
      points: [
        "Site dimensions and access",
        "Land and building requirements",
        "Initial budget discussion",
        "Site-specific considerations"
      ],
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
    },
    {
      number: "02",
      title: "Planning & Design",
      heading: "Visualizing Your Dream Home.",
      description:
        "Your requirements are translated into architectural plans and design concepts, allowing you to understand the proposed home before construction begins.",
      points: [
        "Customized floor plans",
        "Room and space arrangements",
        "Exterior elevation concepts",
        "Design review and approval"
      ],
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85"
    },
    {
      number: "03",
      title: "Budget & Estimation",
      heading: "Planning Your Investment.",
      description:
        "Construction requirements, material preferences and the agreed scope are considered while preparing the project estimate.",
      points: [
        "Construction cost estimation",
        "Material specifications",
        "Project scope discussion",
        "Payment schedule planning"
      ],
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
    },
    {
      number: "04",
      title: "Structural Work",
      heading: "Building Strong Foundations.",
      description:
        "Construction progresses according to approved plans and engineering requirements, with attention to structural execution and workmanship.",
      points: [
        "Foundation construction",
        "Structural framework",
        "Wall construction",
        "Roof and slab works"
      ],
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
    },
    {
      number: "05",
      title: "Interior & Finishing",
      heading: "Bringing Your Home To Life.",
      description:
        "Interior and finishing works give the building its final character through suitable materials, colours and practical installations.",
      points: [
        "Flooring and painting",
        "Electrical and plumbing finishes",
        "Doors and windows",
        "Interior finishing requirements"
      ],
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
    },
    {
      number: "06",
      title: "Project Handover",
      heading: "A New Beginning.",
      description:
        "The completed construction is reviewed against the agreed project scope before handing over the property to the customer.",
      points: [
        "Final project review",
        "Finishing work inspection",
        "Agreed scope verification",
        "Customer handover"
      ],
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
    }
  ];

  // =========================================
  // RESIDENTIAL DESIGN GALLERY
  // =========================================

  const gallery = [
    {
      title: "Contemporary Architecture",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
    },
    {
      title: "Modern Living Spaces",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
    },
    {
      title: "Elegant Home Interiors",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
    }
  ];

  // =========================================
  // FAQ DATA
  // =========================================

  const faqs = [
    {
      question:
        "What is the cost of residential construction per square foot?",
      answer:
        "Our preliminary civil construction estimate starts at ₹1,700 per square foot. The final cost depends on site conditions, structural requirements, materials, finishes and the agreed project scope. You can use our construction calculator for an initial estimate."
    },
    {
      question:
        "Can I customize my house plan?",
      answer:
        "Yes. Residential plans can be developed according to your family requirements, available land, budget and design preferences, subject to applicable building regulations."
    },
    {
      question:
        "How long does it take to construct a house?",
      answer:
        "Construction duration depends on the built-up area, design complexity, site conditions, approvals, material availability and project scope. An estimated schedule can be discussed during project planning."
    },
    {
      question:
        "Do you provide 2D plans and 3D elevations?",
      answer:
        "Yes. We provide architectural planning and 3D elevation services to help you visualize your proposed home before construction."
    },
    {
      question:
        "Can interior design be included in residential construction?",
      answer:
        "Interior design and estimation can be discussed as part of your residential project. The final inclusions will depend on the agreed construction and interior scope."
    },
    {
      question:
        "Which locations do you serve?",
      answer:
        "KTS Construction provides residential construction services in Tenkasi and Coimbatore. Contact our team to discuss your specific project location."
    }
  ];

  const currentStage = stages[activeStage];

  return (

    <main className="kts-residential-page">

      {/* =====================================
          RESIDENTIAL HERO SECTION
      ===================================== */}

      <section className="krc-hero">

        <div className="krc-hero-image">

          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
            alt="Modern residential house exterior"
          />

        </div>

        <div className="krc-hero-overlay"></div>

        <div className="krc-hero-container">

          <div className="krc-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>Residential Construction</span>

          </div>

          <div className="krc-hero-content">

            <div className="krc-label">

              <span></span>

              RESIDENTIAL CONSTRUCTION

            </div>

            <h1>

              A Home Built

              <br />

              Around

              <br />

              <span>Your Dreams.</span>

            </h1>

            <p>

              From the first architectural drawing to the
              final finishing touch, create a home that
              reflects your lifestyle, personality and
              aspirations.

            </p>

            <div className="krc-hero-buttons">

              <Link
                to="/contact"
                className="krc-primary-button"
              >

                Start Your Dream Home

                <span>↗</span>

              </Link>

              <Link
                to="/calculator"
                className="krc-outline-button"
              >

                Estimate Your Budget

                <span>↗</span>

              </Link>

            </div>

          </div>

        </div>

        <div className="krc-hero-bottom">

          <span>DESIGNED FOR LIVING</span>

          <span>BUILT WITH PURPOSE</span>

        </div>

        <div
          className="krc-hero-service-number"
          aria-hidden="true"
        >

          01

        </div>

      </section>

      {/* =====================================
          RESIDENTIAL INTRODUCTION
      ===================================== */}

      <section className="krc-introduction">

        <div className="krc-container">

          <div className="krc-intro-grid">

            <div className="krc-intro-heading">

              <div className="krc-label">

                <span></span>

                YOUR HOME. YOUR STORY.

              </div>

              <h2>

                More Than

                <br />

                Four Walls.

                <br />

                <span>A Place To Belong.</span>

              </h2>

            </div>

            <div className="krc-intro-copy">

              <p className="krc-intro-highlight">

                A home is one of life's most meaningful
                investments. It should be designed around
                the people who live in it.

              </p>

              <p>

                KTS Construction offers residential
                construction solutions for homeowners
                in Tenkasi and Coimbatore.

                We consider your family's requirements,
                available space, architectural preferences
                and budget to help create a comfortable
                and functional living environment.

              </p>

              <p>

                Whether you are planning your first house,
                a spacious villa or a customized family
                residence, we help you explore suitable
                construction and design solutions.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          TYPES OF HOMES
      ===================================== */}

      <section className="krc-home-types">

        <div className="krc-container">

          <div className="krc-section-heading">

            <div>

              <div className="krc-label">

                <span></span>

                RESIDENTIAL POSSIBILITIES

              </div>

              <h2>

                Different Homes.

                <br />

                <span>Different Lifestyles.</span>

              </h2>

            </div>

            <p>

              Discover residential construction options
              that suit different family requirements
              and architectural preferences.

            </p>

          </div>

          <div className="krc-home-grid">

            {homeTypes.map((home) => (

              <article
                className="krc-home-card"
                key={home.id}
              >

                <div className="krc-home-image">

                  <img
                    src={home.image}
                    alt={home.title}
                    loading="lazy"
                  />

                  <span className="krc-home-number">

                    {home.id}

                  </span>

                </div>

                <div className="krc-home-content">

                  <h3>{home.title}</h3>

                  <p>{home.description}</p>

                  <Link
                    to="/contact"
                    className="krc-text-link"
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
          CONSTRUCTION SPECIFICATIONS
      ===================================== */}

      <section className="krc-specifications">

        <div className="krc-container">

          <div className="krc-spec-grid">

            <div className="krc-spec-left">

              <div className="krc-label">

                <span></span>

                WHAT GOES INTO YOUR HOME

              </div>

              <h2>

                Built From

                <br />

                <span>The Ground Up.</span>

              </h2>

              <p>

                Every component of your home contributes
                to its functionality, comfort and
                long-term performance.

              </p>

              <div className="krc-spec-image">

                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85"
                  alt="Residential structural construction"
                  loading="lazy"
                />

                <div className="krc-spec-image-caption">

                  <span>STRONG FOUNDATIONS</span>

                  <h3>

                    Thoughtful Planning.

                    <br />

                    Quality Execution.

                  </h3>

                </div>

              </div>

            </div>

            <div className="krc-spec-list">

              {specifications.map((item) => (

                <article
                  className="krc-spec-item"
                  key={item.id}
                >

                  <div className="krc-spec-icon">

                    {item.icon}

                  </div>

                  <div className="krc-spec-content">

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                  <span className="krc-spec-number">

                    {item.id}

                  </span>

                </article>

              ))}

              <p className="krc-spec-note">

                Final construction inclusions and
                specifications are subject to the
                agreed project quotation.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          INTERACTIVE CONSTRUCTION STAGES
      ===================================== */}

      <section className="krc-stages">

        <div className="krc-container">

          <div className="krc-center-heading">

            <div className="krc-label">

              <span></span>

              YOUR HOME BUILDING JOURNEY

              <span></span>

            </div>

            <h2>

              From An Idea

              <span> To Your Address.</span>

            </h2>

            <p>

              Explore the different stages involved
              in developing your residential project.

            </p>

          </div>

          {/* STAGE NAVIGATION */}

          <div
            className="krc-stage-tabs"
            aria-label="Construction stages"
          >

            {stages.map((stage, index) => (

              <button
                type="button"
                key={stage.number}
                className={`krc-stage-tab ${
                  activeStage === index
                    ? "active"
                    : ""
                }`}
                onClick={() => setActiveStage(index)}
                aria-pressed={activeStage === index}
              >

                <span className="krc-tab-number">

                  {stage.number}

                </span>

                <span className="krc-tab-title">

                  {stage.title}

                </span>

              </button>

            ))}

          </div>

          {/* ACTIVE STAGE */}

          <div
            className="krc-stage-panel"
            key={activeStage}
          >

            <div className="krc-stage-image">

              <img
                src={currentStage.image}
                alt={currentStage.title}
                loading="lazy"
              />

              <span>

                STAGE {currentStage.number}

              </span>

            </div>

            <div className="krc-stage-content">

              <div className="krc-label">

                <span></span>

                {currentStage.title}

              </div>

              <h3>{currentStage.heading}</h3>

              <p>{currentStage.description}</p>

              <div className="krc-stage-points">

                {currentStage.points.map((point) => (

                  <div key={point}>

                    <span>✓</span>

                    {point}

                  </div>

                ))}

              </div>

              <div className="krc-stage-navigation">

                <button
                  type="button"
                  onClick={() =>
                    setActiveStage((previous) =>
                      Math.max(0, previous - 1)
                    )
                  }
                  disabled={activeStage === 0}
                  aria-label="Previous construction stage"
                >

                  ←

                </button>

                <span>

                  {String(activeStage + 1).padStart(2, "0")}

                  {" / "}

                  {String(stages.length).padStart(2, "0")}

                </span>

                <button
                  type="button"
                  onClick={() =>
                    setActiveStage((previous) =>
                      Math.min(
                        stages.length - 1,
                        previous + 1
                      )
                    )
                  }
                  disabled={
                    activeStage === stages.length - 1
                  }
                  aria-label="Next construction stage"
                >

                  →

                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          RESIDENTIAL DESIGN GALLERY
      ===================================== */}

      <section className="krc-gallery-section">

        <div className="krc-container">

          <div className="krc-section-heading">

            <div>

              <div className="krc-label">

                <span></span>

                DESIGN INSPIRATION

              </div>

              <h2>

                Imagine The

                <br />

                <span>Possibilities.</span>

              </h2>

            </div>

            <p>

              Explore architectural and interior
              design inspiration for your future home.

            </p>

          </div>

          <div className="krc-gallery-grid">

            {gallery.map((item, index) => (

              <article
                className={`krc-gallery-item ${
                  index === 0 ? "large" : ""
                }`}
                key={item.title}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="krc-gallery-caption">

                  <h3>{item.title}</h3>

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title} image`}
                  >

                    ↗

                  </a>

                </div>

              </article>

            ))}

          </div>

          <div className="krc-gallery-footer">

            <p>

              Images shown are illustrative design
              references.

            </p>

            <Link
              to="/projects"
              className="krc-primary-button"
            >

              Explore Our Portfolio

              <span>↗</span>

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================
          CONSTRUCTION COST ESTIMATE
      ===================================== */}

      <section className="krc-estimate">

        <div className="krc-container">

          <div className="krc-estimate-grid">

            <div className="krc-estimate-content">

              <div className="krc-label">

                <span></span>

                PLAN YOUR DREAM HOME

              </div>

              <h2>

                Your Dream.

                <br />

                <span>Your Budget.</span>

              </h2>

              <p>

                Understand your preliminary construction
                cost based on built-up area and selected
                construction requirements.

              </p>

              <Link
                to="/calculator"
                className="krc-primary-button"
              >

                Calculate Construction Cost

                <span>↗</span>

              </Link>

            </div>

            <div className="krc-price-panel">

              <span className="krc-price-label">

                PRELIMINARY CIVIL CONSTRUCTION RATE

              </span>

              <div className="krc-price">

                ₹1,700

              </div>

              <span className="krc-price-unit">

                PER SQ. FT.

              </span>

              <div className="krc-price-line"></div>

              <p>

                Indicative rate only. Final pricing
                depends on site conditions, materials,
                design and agreed specifications.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          RESIDENTIAL FAQ
      ===================================== */}

      <section className="krc-faq">

        <div className="krc-container">

          <div className="krc-faq-grid">

            <div className="krc-faq-heading">

              <div className="krc-label">

                <span></span>

                BEFORE YOU BUILD

              </div>

              <h2>

                Your Questions.

                <br />

                <span>Our Answers.</span>

              </h2>

              <p>

                Find answers to common questions about
                residential construction and planning
                your dream home.

              </p>

              <Link
                to="/contact"
                className="krc-text-link"
              >

                Have More Questions? Contact Us

                <span>↗</span>

              </Link>

            </div>

            <div className="krc-faq-list">

              {faqs.map((faq, index) => (

                <article
                  className={`krc-faq-item ${
                    activeFaq === index ? "active" : ""
                  }`}
                  key={faq.question}
                >

                  <button
                    type="button"
                    className="krc-faq-question"
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === index
                          ? -1
                          : index
                      )
                    }
                    aria-expanded={activeFaq === index}
                    aria-controls={`krc-answer-${index}`}
                  >

                    <span className="krc-faq-number">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <span className="krc-question-text">

                      {faq.question}

                    </span>

                    <span className="krc-faq-toggle">

                      {activeFaq === index ? "−" : "+"}

                    </span>

                  </button>

                  <div
                    id={`krc-answer-${index}`}
                    className="krc-faq-answer"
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

      <section className="krc-final-cta">

        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="krc-final-overlay"></div>

        <div className="krc-final-content">

          <div className="krc-label">

            <span></span>

            LET'S BUILD YOUR HOME

            <span></span>

          </div>

          <h2>

            Today A Dream.

            <br />

            <span>Tomorrow Your Home.</span>

          </h2>

          <p>

            Take the first step towards creating a
            home that belongs to you and your family.

          </p>

          <div className="krc-final-buttons">

            <Link
              to="/contact"
              className="krc-primary-button"
            >

              Discuss Your Dream Home

              <span>↗</span>

            </Link>

            <a
              href="tel:+919994493053"
              className="krc-outline-button"
            >

              Call Our Team

              <span>☎</span>

            </a>

          </div>

          <div className="krc-final-contact">

            <a href="tel:+919994493053">

              99944 93053

            </a>

            <span>|</span>

            <a href="tel:+916383263524">

              63832 63524

            </a>

          </div>

          <span className="krc-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

    </main>

  );

};