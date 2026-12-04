import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/TwoDandThreeDElevation.css";

export const TwoDandThreeDElevation = () => {

  const [activeView, setActiveView] = useState("2d");
  const [activeStyle, setActiveStyle] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const [error, setError] = useState("");

  const WHATSAPP_NUMBER = "916383263524";

  // =========================================
  // DESIGN SERVICES
  // =========================================

  const designServices = [
    {
      id: "01",
      title: "2D Floor Planning",
      subtitle: "PLAN WITH PRECISION",
      description:
        "Develop functional building layouts based on your land dimensions, family requirements, available space and preferred room arrangements.",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
      features: [
        "Customized Floor Plans",
        "Room Dimensions & Arrangements",
        "Door & Window Positioning",
        "Space Utilization Planning",
        "Furniture Layout Concepts",
        "Ventilation & Lighting Considerations"
      ]
    },
    {
      id: "02",
      title: "3D Elevation Design",
      subtitle: "VISUALIZE WITH CONFIDENCE",
      description:
        "Explore the proposed exterior appearance of your building through architectural visualization, material combinations and carefully developed elevation concepts.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      features: [
        "Exterior Elevation Concepts",
        "Architectural Visualization",
        "Exterior Colour Selection",
        "Material Finish Concepts",
        "Facade Design Development",
        "Customized Architectural Styles"
      ]
    }
  ];

  // =========================================
  // ELEVATION STYLES
  // =========================================

  const elevationStyles = [
    {
      id: "01",
      title: "Modern Elevation",
      category: "CLEAN & MINIMAL",
      description:
        "Clean geometric forms, minimal detailing, expansive openings and refined material combinations for a sophisticated exterior appearance.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Clean Geometric Lines",
        "Minimal Architectural Details",
        "Contemporary Materials",
        "Large Window Openings"
      ]
    },
    {
      id: "02",
      title: "Contemporary Elevation",
      category: "CREATIVE & EXPRESSIVE",
      description:
        "A flexible architectural approach combining modern materials, creative forms and distinctive exterior design elements.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Creative Exterior Forms",
        "Mixed Material Finishes",
        "Decorative Architectural Features",
        "Balanced Exterior Composition"
      ]
    },
    {
      id: "03",
      title: "Traditional Elevation",
      category: "TIMELESS & CULTURAL",
      description:
        "Architectural concepts inspired by traditional design preferences, familiar proportions and timeless exterior detailing.",
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Traditional Design Elements",
        "Decorative Exterior Details",
        "Warm Material Combinations",
        "Classic Architectural Character"
      ]
    },
    {
      id: "04",
      title: "Luxury Elevation",
      category: "ELEGANT & DISTINCTIVE",
      description:
        "Premium exterior design concepts featuring refined proportions, expressive architectural details and sophisticated material selections.",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Premium Exterior Concepts",
        "Elegant Architectural Details",
        "Decorative Lighting Concepts",
        "Customized Material Selection"
      ]
    }
  ];

  const currentStyle = elevationStyles[activeStyle];

  // =========================================
  // DESIGN DELIVERABLES
  // =========================================

  const deliverables = [
    {
      id: "01",
      icon: "plan",
      title: "Architectural Floor Plan",
      description:
        "A proposed floor layout showing rooms, circulation areas and building arrangements."
    },
    {
      id: "02",
      icon: "dimension",
      title: "Dimension Details",
      description:
        "Relevant architectural measurements to help understand the proposed building layout."
    },
    {
      id: "03",
      icon: "building",
      title: "Exterior Elevation",
      description:
        "Exterior design concepts showing the architectural appearance of the proposed property."
    },
    {
      id: "04",
      icon: "cube",
      title: "3D Visualization",
      description:
        "Three-dimensional design references to help visualize the proposed exterior appearance."
    },
    {
      id: "05",
      icon: "palette",
      title: "Material & Colour Concepts",
      description:
        "Suggested exterior colour combinations, textures and architectural finishing concepts."
    },
    {
      id: "06",
      icon: "edit",
      title: "Design Review",
      description:
        "Discussion and refinement of architectural concepts based on agreed design requirements."
    }
  ];

  // =========================================
  // SVG ICONS
  // =========================================

  const icons = {
    plan: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M12 3v18M3 12h9M12 9h9" />
      </>
    ),

    dimension: (
      <>
        <path d="M3 5h18M3 3v4M21 3v4" />
        <path d="M5 11v10M3 11h4M3 21h4" />
        <rect x="9" y="10" width="12" height="11" />
      </>
    ),

    building: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
        <path d="M8 10h2M14 10h2" />
      </>
    ),

    cube: (
      <>
        <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z" />
        <path d="m3 7 9 5 9-5M12 12v10" />
      </>
    ),

    palette: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4 2 2 0 0 1 0-4h4a3 3 0 0 0 3-3c0-4-4-7-9-7Z" />
        <circle cx="7.5" cy="10" r="1" />
        <circle cx="11" cy="6.5" r="1" />
        <circle cx="16" cy="7.5" r="1" />
      </>
    ),

    edit: (
      <>
        <path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14l-1 7Z" />
      </>
    )
  };

  // =========================================
  // ARCHITECTURAL DESIGN PROCESS
  // =========================================

  const process = [
    {
      id: "01",
      title: "Requirement Discussion",
      description:
        "Understand your land dimensions, building requirements, budget and preferred architectural style."
    },
    {
      id: "02",
      title: "Site & Space Analysis",
      description:
        "Consider site orientation, access, available space and relevant planning requirements."
    },
    {
      id: "03",
      title: "2D Plan Development",
      description:
        "Develop proposed floor plans with functional room arrangements and circulation."
    },
    {
      id: "04",
      title: "3D Elevation Design",
      description:
        "Develop exterior visualization concepts based on the agreed architectural direction."
    },
    {
      id: "05",
      title: "Design Refinement",
      description:
        "Review the proposed concepts and refine them according to the agreed design scope."
    },
    {
      id: "06",
      title: "Final Design Delivery",
      description:
        "Provide the agreed architectural design deliverables after final review."
    }
  ];

  // =========================================
  // ENQUIRY FORM
  // =========================================

  const initialForm = {
    name: "",
    phone: "",
    location: "",
    width: "",
    length: "",
    floors: "Ground Floor",
    service: "2D Plan & 3D Elevation",
    style: "Yet to Decide",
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
  // LAND AREA CALCULATION
  // =========================================

  const landWidth = Number(formData.width);
  const landLength = Number(formData.length);

  const validDimensions =
    Number.isFinite(landWidth) &&
    Number.isFinite(landLength) &&
    landWidth > 0 &&
    landLength > 0 &&
    Number.isFinite(landWidth * landLength);

  const landArea = validDimensions
    ? landWidth * landLength
    : 0;

  const formatArea = (value) => {
    return value.toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });
  };

  // =========================================
  // WHATSAPP SUBMISSION
  // =========================================

  const handleSubmit = (event) => {

    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.location.trim()
    ) {

      setError("Please complete all required fields.");

      return;

    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {

      setError("Please enter a valid 10-digit mobile number.");

      return;

    }

    if (
      (formData.width !== "" || formData.length !== "") &&
      !validDimensions
    ) {

      setError("Please enter valid land width and length.");

      return;

    }

    const message = `Hello KTS Construction,

I would like to enquire about your architectural design services.

*2D PLAN & 3D ELEVATION ENQUIRY*

Name: ${formData.name.trim()}
Mobile: ${formData.phone.trim()}
Project Location: ${formData.location.trim()}

Required Service: ${formData.service}

Land Width: ${validDimensions ? landWidth + " ft." : "Not provided"}
Land Length: ${validDimensions ? landLength + " ft." : "Not provided"}
Approximate Rectangular Land Area: ${validDimensions ? formatArea(landArea) + " sq.ft." : "Not provided"}

Building Floors: ${formData.floors}
Preferred Elevation Style: ${formData.style}

Additional Requirements:
${formData.message.trim() || "Would like to discuss directly."}

Please share your design process and quotation.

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
      question: "What is the difference between a 2D plan and a 3D elevation?",
      answer:
        "A 2D plan represents the proposed building layout from above, showing room arrangements and dimensions. A 3D elevation visualizes the proposed exterior appearance of the building."
    },
    {
      question: "Can I customize my floor plan?",
      answer:
        "Yes. Floor plans can be developed around your land dimensions, family requirements, room preferences and budget, subject to applicable planning regulations."
    },
    {
      question: "Can I choose my own elevation design style?",
      answer:
        "Yes. You can discuss modern, contemporary, traditional or other architectural styles based on your preferences."
    },
    {
      question: "Do you provide designs for commercial buildings?",
      answer:
        "Architectural planning and elevation requirements can be discussed for both residential and commercial building projects."
    },
    {
      question: "How much does a 2D plan and 3D elevation cost?",
      answer:
        "Design charges depend on building size, design complexity, required deliverables and the agreed scope. Contact our team for a customized quotation."
    },
    {
      question: "Can I start construction using only a 3D elevation?",
      answer:
        "No. An elevation is primarily an architectural design reference. Construction requires appropriate technical drawings, structural engineering and applicable approvals."
    },
    {
      question: "Which locations do you serve?",
      answer:
        "KTS Construction provides architectural design services in Tenkasi and Coimbatore. Contact us to discuss your specific project requirements."
    }
  ];

  return (

    <main className="kde-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kde-hero">

        <div className="kde-hero-background"></div>

        <div className="kde-blueprint-grid"></div>

        <div className="kde-container">

          <div className="kde-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>2D Plan & 3D Elevation</span>

          </div>

          <div className="kde-hero-grid">

            <div className="kde-hero-content">

              <div className="kde-label">

                <span></span>

                ARCHITECTURAL DESIGN SERVICES

              </div>

              <h1>

                Before We Build,

                <br />

                <span>We Visualize.</span>

              </h1>

              <p>

                Transform your ideas into architectural
                plans and impressive exterior concepts.
                Discover your future building before
                construction begins.

              </p>

              <div className="kde-buttons">

                <a
                  href="#kde-enquiry"
                  className="kde-primary-button"
                >

                  Start Your Design

                  <span>↗</span>

                </a>

                <a
                  href="#kde-design-studio"
                  className="kde-outline-button"
                >

                  Explore Design Concepts

                  <span>↓</span>

                </a>

              </div>

              <div className="kde-hero-tags">

                <span>2D PLANNING</span>

                <span>3D VISUALIZATION</span>

                <span>ARCHITECTURAL DESIGN</span>

              </div>

            </div>

            {/* ARCHITECTURAL HERO VISUAL */}

            <div className="kde-hero-visual">

              <div className="kde-hero-image">

                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85"
                  alt="Modern residential architectural concept"
                />

                <div className="kde-hero-image-overlay"></div>

                <div className="kde-image-corner top-left"></div>

                <div className="kde-image-corner bottom-right"></div>

                <span className="kde-visual-label">

                  ARCHITECTURAL CONCEPT / 04

                </span>

              </div>

              <div className="kde-floating-plan">

                <svg
                  viewBox="0 0 220 150"
                  fill="none"
                  aria-hidden="true"
                >

                  <g stroke="#D4AF37" strokeWidth="2">

                    <rect
                      x="15"
                      y="15"
                      width="190"
                      height="120"
                    />

                    <path d="M100 15V80H15" />

                    <path d="M100 80H205" />

                    <path d="M150 80V135" />

                    <path d="M100 80V135" />

                    <rect
                      x="28"
                      y="28"
                      width="45"
                      height="30"
                      rx="2"
                    />

                    <rect
                      x="120"
                      y="30"
                      width="65"
                      height="35"
                      rx="2"
                    />

                    <path d="M30 100h45v20H30z" />

                  </g>

                  <g
                    fill="#F5D76E"
                    fontSize="8"
                    textAnchor="middle"
                  >

                    <text x="56" y="72">BEDROOM</text>

                    <text x="150" y="75">LIVING</text>

                    <text x="55" y="94">KITCHEN</text>

                    <text x="125" y="110">BATH</text>

                    <text x="178" y="110">ENTRY</text>

                  </g>

                </svg>

                <span>CONCEPTUAL FLOOR PLAN</span>

              </div>

            </div>

          </div>

        </div>

        <div className="kde-hero-bottom">

          <span>IMAGINE · DESIGN · VISUALIZE</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="kde-section kde-introduction">

        <div className="kde-container kde-intro-grid">

          <div>

            <div className="kde-label">

              <span></span>

              THE FOUNDATION OF GOOD DESIGN

            </div>

            <h2>

              Every Great Building

              <br />

              <span>Starts With A Plan.</span>

            </h2>

          </div>

          <div className="kde-intro-copy">

            <p className="kde-intro-highlight">

              See the possibilities, understand the
              layout and make informed design decisions
              before construction begins.

            </p>

            <p>

              At KTS Construction, our 2D planning and
              3D elevation services bring together
              architectural creativity, practical space
              planning and exterior visualization.

            </p>

            <p>

              From individual houses and villas to
              commercial buildings, we develop architectural
              concepts around your requirements, available
              land and preferred design direction.

            </p>

          </div>

        </div>

      </section>

      {/* =====================================
          DESIGN SERVICES
      ===================================== */}

      <section className="kde-section kde-services">

        <div className="kde-container">

          <div className="kde-center-heading">

            <div className="kde-label">

              <span></span>

              OUR ARCHITECTURAL EXPERTISE

              <span></span>

            </div>

            <h2>

              Plan The Details.

              <span> See The Possibilities.</span>

            </h2>

            <p>

              Two complementary design services to
              help you understand your future building.

            </p>

          </div>

          <div className="kde-service-grid">

            {designServices.map((service) => (

              <article
                className="kde-service-card"
                key={service.id}
              >

                <div className="kde-service-image">

                  <img
                    src={service.image}
                    alt={service.title + " inspiration"}
                    loading="lazy"
                  />

                  <span className="kde-service-number">

                    {service.id}

                  </span>

                </div>

                <div className="kde-service-content">

                  <span className="kde-small-label">

                    {service.subtitle}

                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="kde-feature-list">

                    {service.features.map((feature) => (

                      <div key={feature}>

                        <span>✓</span>

                        {feature}

                      </div>

                    ))}

                  </div>

                  <a
                    href="#kde-enquiry"
                    className="kde-text-link"
                    onClick={() => {
                      setFormData((previous) => ({
                        ...previous,
                        service: service.title
                      }));
                      setError("");
                    }}
                  >

                    Request This Service

                    <span>↗</span>

                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          INTERACTIVE 2D & 3D DESIGN STUDIO
      ===================================== */}

      <section
        className="kde-section kde-design-studio"
        id="kde-design-studio"
      >

        <div className="kde-container">

          <div className="kde-section-heading">

            <div>

              <div className="kde-label">

                <span></span>

                INTERACTIVE DESIGN STUDIO

              </div>

              <h2>

                From Lines

                <br />

                <span>To Living Spaces.</span>

              </h2>

            </div>

            <p>

              Switch between a conceptual 2D floor
              plan and a 3D exterior design reference
              to understand the purpose of each.

            </p>

          </div>

          {/* VIEW SWITCH */}

          <div className="kde-view-switch">

            <button
              type="button"
              className={activeView === "2d" ? "active" : ""}
              onClick={() => setActiveView("2d")}
              aria-pressed={activeView === "2d"}
            >

              <span>▦</span>

              2D Floor Plan

            </button>

            <button
              type="button"
              className={activeView === "3d" ? "active" : ""}
              onClick={() => setActiveView("3d")}
              aria-pressed={activeView === "3d"}
            >

              <span>◇</span>

              3D Elevation

            </button>

          </div>

          <div
            className="kde-studio-panel"
            key={activeView}
          >

            <div className="kde-studio-toolbar">

              <div className="kde-toolbar-dots">

                <span></span>

                <span></span>

                <span></span>

              </div>

              <span>

                KTS ARCHITECTURAL STUDIO

              </span>

              <span>

                {activeView === "2d"
                  ? "2D VIEW"
                  : "3D VIEW"}

              </span>

            </div>

            <div className="kde-studio-layout">

              {/* DYNAMIC DESIGN VIEW */}

              <div className="kde-studio-visual">

                {activeView === "2d" ? (

                  <div className="kde-floorplan">

                    <svg
                      viewBox="0 0 600 450"
                      role="img"
                      aria-label="Conceptual floor plan showing two bedrooms, living room, kitchen, dining room and bathroom"
                    >

                      <defs>

                        <pattern
                          id="kde-plan-grid"
                          width="20"
                          height="20"
                          patternUnits="userSpaceOnUse"
                        >

                          <path
                            d="M20 0H0V20"
                            fill="none"
                            stroke="#00BFFF"
                            strokeWidth="0.5"
                            opacity="0.15"
                          />

                        </pattern>

                      </defs>

                      <rect
                        width="600"
                        height="450"
                        fill="#06182F"
                      />

                      <rect
                        width="600"
                        height="450"
                        fill="url(#kde-plan-grid)"
                      />

                      {/* OUTER WALLS */}

                      <g
                        stroke="#A5EEFF"
                        strokeWidth="5"
                        fill="none"
                        strokeLinejoin="round"
                      >

                        <rect
                          x="60"
                          y="60"
                          width="480"
                          height="330"
                        />

                        <path d="M240 60V210" />

                        <path d="M390 60V210" />

                        <path d="M60 210H190" />

                        <path d="M225 210H315" />

                        <path d="M350 210H540" />

                        <path d="M240 250V390" />

                        <path d="M390 250V390" />

                        <path d="M390 300H540" />

                      </g>

                      {/* BEDROOM FURNITURE */}

                      <g
                        stroke="#D4AF37"
                        strokeWidth="1.6"
                        fill="#D4AF3710"
                      >

                        <rect
                          x="90"
                          y="85"
                          width="105"
                          height="90"
                          rx="3"
                        />

                        <rect
                          x="100"
                          y="92"
                          width="37"
                          height="20"
                          rx="3"
                        />

                        <rect
                          x="145"
                          y="92"
                          width="37"
                          height="20"
                          rx="3"
                        />

                        <rect
                          x="265"
                          y="85"
                          width="100"
                          height="90"
                          rx="3"
                        />

                        <rect
                          x="275"
                          y="92"
                          width="35"
                          height="20"
                          rx="3"
                        />

                        <rect
                          x="320"
                          y="92"
                          width="35"
                          height="20"
                          rx="3"
                        />

                        {/* LIVING ROOM */}

                        <rect
                          x="410"
                          y="85"
                          width="25"
                          height="95"
                          rx="3"
                        />

                        <rect
                          x="450"
                          y="85"
                          width="65"
                          height="25"
                          rx="3"
                        />

                        <rect
                          x="460"
                          y="125"
                          width="40"
                          height="35"
                          rx="3"
                        />

                        {/* KITCHEN */}

                        <path d="M75 265H105V355H210V375H75Z" />

                        <circle cx="90" cy="285" r="7" />

                        <circle cx="90" cy="305" r="7" />

                        {/* DINING */}

                        <rect
                          x="265"
                          y="280"
                          width="100"
                          height="55"
                          rx="6"
                        />

                        <circle cx="285" cy="267" r="9" />

                        <circle cx="345" cy="267" r="9" />

                        <circle cx="285" cy="348" r="9" />

                        <circle cx="345" cy="348" r="9" />

                        {/* BATHROOM */}

                        <rect
                          x="410"
                          y="260"
                          width="35"
                          height="25"
                          rx="3"
                        />

                        <ellipse
                          cx="490"
                          cy="272"
                          rx="15"
                          ry="12"
                        />

                      </g>

                      {/* ROOM LABELS */}

                      <g
                        fill="#E8EBEF"
                        fontSize="12"
                        fontFamily="Arial"
                        textAnchor="middle"
                      >

                        <text x="150" y="195">BEDROOM 01</text>

                        <text x="315" y="195">BEDROOM 02</text>

                        <text x="465" y="195">LIVING ROOM</text>

                        <text x="150" y="245">KITCHEN</text>

                        <text x="315" y="375">DINING</text>

                        <text x="465" y="245">BATHROOM</text>

                        <text x="465" y="350">ENTRY</text>

                      </g>

                      {/* DECORATIVE DIMENSION LINES */}

                      <g
                        stroke="#D4AF37"
                        strokeWidth="1"
                        fill="none"
                      >

                        <path d="M60 35H540" />

                        <path d="M60 25V45M540 25V45" />

                        <path d="M35 60V390" />

                        <path d="M25 60H45M25 390H45" />

                      </g>

                      <g
                        fill="#F5D76E"
                        fontSize="11"
                        textAnchor="middle"
                      >

                        <text x="300" y="27">

                          CONCEPTUAL BUILDING WIDTH

                        </text>

                        <text x="300" y="425">

                          ILLUSTRATIVE LAYOUT — NOT TO SCALE

                        </text>

                      </g>

                    </svg>

                  </div>

                ) : (

                  <img
                    className="kde-three-d-image"
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
                    alt="Exterior architecture inspiration for 3D elevation"
                  />

                )}

              </div>

              {/* VIEW INFORMATION */}

              <div className="kde-studio-information">

                <div className="kde-view-watermark">

                  {activeView.toUpperCase()}

                </div>

                <div className="kde-label">

                  <span></span>

                  {activeView === "2d"
                    ? "ARCHITECTURAL PLANNING"
                    : "EXTERIOR VISUALIZATION"}

                </div>

                <h3>

                  {activeView === "2d"
                    ? "Understand Your Space."
                    : "Imagine Your Building."}

                </h3>

                <p>

                  {activeView === "2d"
                    ? "A floor plan helps you understand proposed room arrangements, circulation and the functional organization of your building."
                    : "Exterior visualization helps you explore architectural forms, facade details, material combinations and the proposed appearance of your building."}

                </p>

                <div className="kde-feature-list">

                  {(activeView === "2d"
                    ? [
                        "Room Layout Concepts",
                        "Functional Space Planning",
                        "Furniture Arrangement",
                        "Circulation Planning"
                      ]
                    : [
                        "Architectural Appearance",
                        "Exterior Material Concepts",
                        "Facade Design Inspiration",
                        "Colour & Finish Selection"
                      ]
                  ).map((feature) => (

                    <div key={feature}>

                      <span>✓</span>

                      {feature}

                    </div>

                  ))}

                </div>

                <a
                  href="#kde-enquiry"
                  className="kde-primary-button"
                >

                  Request Your Design

                  <span>↗</span>

                </a>

              </div>

            </div>

          </div>

          <p className="kde-note">

            The floor plan and exterior image are separate
            illustrative references, not matching views of
            the same building or construction-ready drawings.

          </p>

        </div>

      </section>

      {/* =====================================
          ELEVATION STYLE SELECTOR
      ===================================== */}

      <section className="kde-section kde-elevation-styles">

        <div className="kde-container">

          <div className="kde-center-heading">

            <div className="kde-label">

              <span></span>

              FIND YOUR ARCHITECTURAL STYLE

              <span></span>

            </div>

            <h2>

              Different Styles.

              <span> Distinctive Identities.</span>

            </h2>

            <p>

              Explore architectural inspiration
              that reflects your personal preferences.

            </p>

          </div>

          <div className="kde-style-tabs">

            {elevationStyles.map((style, index) => (

              <button
                type="button"
                key={style.id}
                className={`kde-style-tab ${
                  activeStyle === index ? "active" : ""
                }`}
                onClick={() => setActiveStyle(index)}
                aria-pressed={activeStyle === index}
              >

                <img
                  src={style.image}
                  alt=""
                  loading="lazy"
                />

                <span>{style.title}</span>

              </button>

            ))}

          </div>

          <div
            className="kde-style-display"
            key={activeStyle}
          >

            <img
              className="kde-style-main-image"
              src={currentStyle.image}
              alt={currentStyle.title}
              loading="lazy"
            />

            <div className="kde-style-overlay"></div>

            <span className="kde-style-index">

              STYLE / {currentStyle.id}

            </span>

            <div className="kde-style-content">

              <span className="kde-small-label">

                {currentStyle.category}

              </span>

              <h3>{currentStyle.title}</h3>

              <p>{currentStyle.description}</p>

              <div className="kde-feature-list">

                {currentStyle.features.map((feature) => (

                  <div key={feature}>

                    <span>✓</span>

                    {feature}

                  </div>

                ))}

              </div>

              <a
                href="#kde-enquiry"
                className="kde-primary-button"
                onClick={() => {
                  setFormData((previous) => ({
                    ...previous,
                    style: currentStyle.title
                  }));
                  setError("");
                }}
              >

                Choose This Style

                <span>↗</span>

              </a>

            </div>

            <div className="kde-style-navigation">

              <button
                type="button"
                aria-label="Previous elevation style"
                onClick={() =>
                  setActiveStyle((previous) =>
                    (previous - 1 + elevationStyles.length) %
                    elevationStyles.length
                  )
                }
              >

                ←

              </button>

              <span>

                {currentStyle.id} / 04

              </span>

              <button
                type="button"
                aria-label="Next elevation style"
                onClick={() =>
                  setActiveStyle((previous) =>
                    (previous + 1) % elevationStyles.length
                  )
                }
              >

                →

              </button>

            </div>

          </div>

          <p className="kde-note">

            Photographs are illustrative architectural
            style references.

          </p>

        </div>

      </section>

      {/* =====================================
          DESIGN DELIVERABLES
      ===================================== */}

      <section className="kde-section kde-deliverables">

        <div className="kde-container">

          <div className="kde-section-heading">

            <div>

              <div className="kde-label">

                <span></span>

                DESIGN DELIVERABLES

              </div>

              <h2>

                More Clarity.

                <br />

                <span>Better Decisions.</span>

              </h2>

            </div>

            <p>

              Understand the architectural design
              outputs that can be included in your
              customized design package.

            </p>

          </div>

          <div className="kde-deliverable-grid">

            {deliverables.map((item) => (

              <article
                className="kde-deliverable-card"
                key={item.id}
              >

                <div className="kde-deliverable-top">

                  <div className="kde-icon">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >

                      {icons[item.icon]}

                    </svg>

                  </div>

                  <span>{item.id}</span>

                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="kde-card-line"></div>

              </article>

            ))}

          </div>

          <p className="kde-note">

            Final deliverables, drawing formats and
            revision limits depend on the agreed quotation.
            Structural and statutory approval drawings
            require separate confirmation.

          </p>

        </div>

      </section>

      {/* =====================================
          DESIGN WORKING PROCESS
      ===================================== */}

      <section className="kde-section kde-process">

        <div className="kde-container">

          <div className="kde-center-heading">

            <div className="kde-label">

              <span></span>

              OUR DESIGN PROCESS

              <span></span>

            </div>

            <h2>

              Your Vision.

              <span> Our Design Journey.</span>

            </h2>

            <p>

              Discover how your initial requirements
              evolve into architectural design concepts.

            </p>

          </div>

          <div className="kde-process-grid">

            {process.map((step) => (

              <article
                className="kde-process-card"
                key={step.id}
              >

                <div className="kde-process-number">

                  {step.id}

                </div>

                <div className="kde-process-content">

                  <span>

                    STEP {step.id}

                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          ARCHITECTURAL DESIGN ENQUIRY
      ===================================== */}

      <section
        className="kde-section kde-enquiry"
        id="kde-enquiry"
      >

        <div className="kde-container kde-enquiry-grid">

          <div className="kde-enquiry-content">

            <div className="kde-label">

              <span></span>

              LET'S DESIGN YOUR FUTURE

            </div>

            <h2>

              Your Land.

              <br />

              Your Requirements.

              <br />

              <span>Your Design.</span>

            </h2>

            <p>

              Share your land dimensions, building
              requirements and preferred architectural
              style with our team to start your design
              consultation.

            </p>

            <div className="kde-enquiry-image">

              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
                alt="Architectural plans and design development"
                loading="lazy"
              />

              <div>

                <span>DESIGN WITH PURPOSE</span>

                <h3>

                  Every Line Matters.

                </h3>

              </div>

            </div>

            <div className="kde-direct-contact">

              <span>DISCUSS WITH OUR TEAM</span>

              <a href="tel:+919994493053">

                +91 99944 93053

              </a>

              <a href="tel:+916383263524">

                +91 63832 63524

              </a>

            </div>

          </div>

          {/* DESIGN ENQUIRY FORM */}

          <div className="kde-form-panel">

            <div className="kde-small-label">

              ARCHITECTURAL DESIGN ENQUIRY

            </div>

            <h3>Tell Us Your Requirements.</h3>

            <p className="kde-form-intro">

              Complete the details below to request
              a customized design quotation.

            </p>

            <form onSubmit={handleSubmit}>

              <div className="kde-form-grid">

                <div className="kde-field">

                  <label htmlFor="kde-name">

                    Full Name *

                  </label>

                  <input
                    id="kde-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />

                </div>

                <div className="kde-field">

                  <label htmlFor="kde-phone">

                    Mobile Number *

                  </label>

                  <input
                    id="kde-phone"
                    name="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    required
                  />

                </div>

                <div className="kde-field full">

                  <label htmlFor="kde-location">

                    Project Location *

                  </label>

                  <input
                    id="kde-location"
                    name="location"
                    type="text"
                    placeholder="Enter project location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="kde-field">

                  <label htmlFor="kde-width">

                    Land Width (Ft.)

                  </label>

                  <input
                    id="kde-width"
                    name="width"
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="Eg. 30"
                    value={formData.width}
                    onChange={handleChange}
                  />

                </div>

                <div className="kde-field">

                  <label htmlFor="kde-length">

                    Land Length (Ft.)

                  </label>

                  <input
                    id="kde-length"
                    name="length"
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="Eg. 40"
                    value={formData.length}
                    onChange={handleChange}
                  />

                </div>

                {/* AUTOMATIC LAND AREA */}

                <div className="kde-area-display full">

                  <div>

                    <span>APPROXIMATE LAND AREA</span>

                    <p>For rectangular plots only</p>

                  </div>

                  <strong aria-live="polite">

                    {formatArea(landArea)} Sq. Ft.

                  </strong>

                </div>

                <div className="kde-field full">

                  <label htmlFor="kde-floors">

                    Number of Floors

                  </label>

                  <select
                    id="kde-floors"
                    name="floors"
                    value={formData.floors}
                    onChange={handleChange}
                  >

                    <option>Ground Floor</option>

                    <option>Ground + 1 Floor</option>

                    <option>Ground + 2 Floors</option>

                    <option>Ground + 3 Floors</option>

                    <option>Other / Yet to Decide</option>

                  </select>

                </div>

                <div className="kde-field full">

                  <label htmlFor="kde-service">

                    Required Design Service

                  </label>

                  <select
                    id="kde-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >

                    <option>2D Plan & 3D Elevation</option>

                    <option>2D Floor Planning</option>

                    <option>3D Elevation Design</option>

                  </select>

                </div>

                <div className="kde-field full">

                  <label htmlFor="kde-style">

                    Preferred Elevation Style

                  </label>

                  <select
                    id="kde-style"
                    name="style"
                    value={formData.style}
                    onChange={handleChange}
                  >

                    <option>Yet to Decide</option>

                    {elevationStyles.map((style) => (

                      <option
                        key={style.id}
                        value={style.title}
                      >

                        {style.title}

                      </option>

                    ))}

                  </select>

                </div>

                <div className="kde-field full">

                  <label htmlFor="kde-message">

                    Additional Requirements

                  </label>

                  <textarea
                    id="kde-message"
                    name="message"
                    rows="4"
                    maxLength={1500}
                    placeholder="Number of bedrooms, parking, preferred layouts, architectural ideas..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                </div>

              </div>

              {error && (

                <div
                  className="kde-form-error"
                  role="alert"
                >

                  {error}

                </div>

              )}

              <button
                type="submit"
                className="kde-primary-button kde-submit"
              >

                Request Design Quotation

                <span>↗</span>

              </button>

              <button
                type="button"
                className="kde-reset"
                onClick={resetForm}
              >

                Clear Form

              </button>

              <p className="kde-form-note">

                Your details will be included in a
                prepared WhatsApp message. Review and
                send the message to complete your enquiry.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="kde-section kde-faq">

        <div className="kde-container kde-faq-grid">

          <div className="kde-faq-heading">

            <div className="kde-label">

              <span></span>

              ARCHITECTURAL DESIGN FAQ

            </div>

            <h2>

              Before You Design.

              <br />

              <span>Know The Details.</span>

            </h2>

            <p>

              Find answers to common questions
              about architectural planning and
              exterior design visualization.

            </p>

            <Link
              to="/contact"
              className="kde-text-link"
            >

              Speak With Our Team

              <span>↗</span>

            </Link>

          </div>

          <div className="kde-faq-list">

            {faqs.map((faq, index) => (

              <article
                key={faq.question}
                className={`kde-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
              >

                <button
                  type="button"
                  className="kde-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`kde-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                >

                  <span className="kde-faq-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <span className="kde-question-text">

                    {faq.question}

                  </span>

                  <span className="kde-faq-toggle">

                    {activeFaq === index ? "−" : "+"}

                  </span>

                </button>

                <div
                  id={`kde-answer-${index}`}
                  className="kde-faq-answer"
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

      <section className="kde-final-cta">

        <div className="kde-final-grid"></div>

        <div className="kde-final-content">

          <div className="kde-label">

            <span></span>

            FROM CONCEPT TO CONSTRUCTION

            <span></span>

          </div>

          <h2>

            Imagine It Today.

            <br />

            <span>Build It Tomorrow.</span>

          </h2>

          <p>

            Start your architectural design journey
            with KTS Construction and explore the
            possibilities for your future building.

          </p>

          <div className="kde-buttons">

            <Link
              to="/contact"
              className="kde-primary-button"
            >

              Start Your Project

              <span>↗</span>

            </Link>

            <Link
              to="/services"
              className="kde-outline-button"
            >

              Explore Other Services

              <span>↗</span>

            </Link>

          </div>

          <div className="kde-final-contact">

            <a href="tel:+919994493053">

              99944 93053

            </a>

            <span>|</span>

            <a href="tel:+916383263524">

              63832 63524

            </a>

          </div>

          <span className="kde-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

    </main>

  );

};