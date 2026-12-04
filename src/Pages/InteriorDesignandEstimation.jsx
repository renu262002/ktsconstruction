import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/InteriorDesignandEstimation.css";

export const InteriorDesignandEstimation = () => {

  const [activeRoom, setActiveRoom] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  const [area, setArea] = useState("");
  const [packageType, setPackageType] = useState("standard");
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [error, setError] = useState("");

  const WHATSAPP_NUMBER = "916383263524";

  // =========================================
  // INTERIOR SERVICES
  // =========================================

  const services = [
    {
      id: "01",
      title: "Residential Interiors",
      category: "PERSONALIZED LIVING",
      description:
        "Create comfortable and elegant living spaces that reflect your personality, lifestyle and everyday requirements.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Living Room Design",
        "Bedroom Interiors",
        "Modular Kitchen",
        "Customized Furniture"
      ]
    },
    {
      id: "02",
      title: "Commercial Interiors",
      category: "PROFESSIONAL ENVIRONMENTS",
      description:
        "Transform commercial spaces into professional environments that support business operations and customer experiences.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Office Interiors",
        "Retail Showrooms",
        "Reception Areas",
        "Workspace Planning"
      ]
    }
  ];

  // =========================================
  // INTERACTIVE ROOM DESIGNS
  // =========================================

  const rooms = [
    {
      id: "01",
      title: "Living Room",
      heading: "A Space To Come Together.",
      description:
        "Create a welcoming environment for everyday living, relaxation and memorable moments with your family.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
      features: [
        "TV Unit Design",
        "Furniture Arrangement",
        "Decorative Wall Panels",
        "Ambient Lighting",
        "False Ceiling Design"
      ]
    },
    {
      id: "02",
      title: "Bedroom",
      heading: "Comfort Meets Character.",
      description:
        "Thoughtfully designed bedrooms combining privacy, relaxation, practical storage and elegant finishes.",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Customized Wardrobes",
        "Bed & Headboard Design",
        "Dressing Units",
        "Space-Saving Storage",
        "Decorative Lighting"
      ]
    },
    {
      id: "03",
      title: "Modular Kitchen",
      heading: "Designed Around Everyday Living.",
      description:
        "Functional kitchen layouts that bring together efficient storage, convenient workflows and suitable material finishes.",
      image:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Modular Cabinets",
        "Kitchen Countertops",
        "Storage Accessories",
        "Functional Layouts",
        "Lighting & Finish Selection"
      ]
    },
    {
      id: "04",
      title: "Dining Room",
      heading: "Where Moments Become Memories.",
      description:
        "Design a dining environment that balances family interactions, comfortable seating and refined aesthetics.",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Dining Furniture Planning",
        "Crockery Units",
        "Decorative Partitions",
        "Pendant Lighting",
        "Wall Treatments"
      ]
    },
    {
      id: "05",
      title: "Office Space",
      heading: "Spaces That Inspire Productivity.",
      description:
        "Professional workspace interiors planned around business functionality, employee comfort and brand identity.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
      features: [
        "Workstation Planning",
        "Conference Room Design",
        "Reception Interiors",
        "Storage Solutions",
        "Professional Lighting"
      ]
    }
  ];

  const currentRoom = rooms[activeRoom];

  // =========================================
  // MATERIALS AND FINISHES
  // =========================================

  const materials = [
    {
      id: "01",
      title: "Wood & Laminates",
      description:
        "Warm textures and practical surface finishes for furniture, wardrobes and storage units.",
      color: "#986B47",
      texture: "wood"
    },
    {
      id: "02",
      title: "Marble & Stone",
      description:
        "Refined surface options for countertops, decorative walls and selected interior applications.",
      color: "#D8D2C8",
      texture: "marble"
    },
    {
      id: "03",
      title: "Glass & Metal",
      description:
        "Contemporary materials that complement modern partitions, furniture and decorative detailing.",
      color: "#A5ACB5",
      texture: "metal"
    },
    {
      id: "04",
      title: "Fabric & Upholstery",
      description:
        "Comfortable textures and coordinated finishes that bring softness and character to interior spaces.",
      color: "#BBA18C",
      texture: "fabric"
    },
    {
      id: "05",
      title: "Wall Finishes",
      description:
        "Paint, decorative panels and textured surface concepts selected to suit your interior theme.",
      color: "#93415C",
      texture: "wall"
    },
    {
      id: "06",
      title: "Lighting Solutions",
      description:
        "Functional, ambient and decorative lighting concepts that enhance the experience of each space.",
      color: "#D4AF37",
      texture: "lighting"
    }
  ];

  // =========================================
  // SAMPLE INTERIOR ESTIMATION PACKAGES
  // REPLACE WITH CLIENT-APPROVED PRICES
  // =========================================

  const packages = [
    {
      id: "standard",
      title: "Standard",
      rate: 800,
      description: "Essential and functional interior concepts."
    },
    {
      id: "premium",
      title: "Premium",
      rate: 1200,
      description: "Enhanced materials and customized finishes."
    },
    {
      id: "luxury",
      title: "Luxury",
      rate: 1800,
      description: "Refined materials and detailed design concepts."
    }
  ];

  const extras = [
    {
      id: "ceiling",
      title: "False Ceiling Allowance",
      price: 35000
    },
    {
      id: "lighting",
      title: "Decorative Lighting Allowance",
      price: 20000
    },
    {
      id: "wall",
      title: "Decorative Wall Panel Allowance",
      price: 25000
    },
    {
      id: "furniture",
      title: "Additional Furniture Allowance",
      price: 50000
    }
  ];

  const selectedPackage = packages.find(
    (item) => item.id === packageType
  );

  const numericArea = Number(area);

  const validArea =
    Number.isFinite(numericArea) && numericArea > 0;

  const baseCost = validArea
    ? numericArea * selectedPackage.rate
    : 0;

  const extraCost = extras
    .filter((item) => selectedExtras.includes(item.id))
    .reduce((total, item) => total + item.price, 0);

  const totalCost = validArea
    ? baseCost + extraCost
    : 0;

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // =========================================
  // SELECT ADDITIONAL INTERIOR WORKS
  // =========================================

  const toggleExtra = (id) => {

    setSelectedExtras((previous) =>

      previous.includes(id)

        ? previous.filter((item) => item !== id)

        : [...previous, id]

    );

    setError("");

  };

  // =========================================
  // RESET CALCULATOR
  // =========================================

  const resetCalculator = () => {

    setArea("");
    setPackageType("standard");
    setSelectedExtras([]);
    setError("");

  };

  // =========================================
  // WHATSAPP ESTIMATION ENQUIRY
  // =========================================

  const sendEstimation = () => {

    if (!validArea) {

      setError("Please enter a valid interior area.");

      return;

    }

    const extraNames = extras
      .filter((item) => selectedExtras.includes(item.id))
      .map((item) => item.title)
      .join(", ");

    const message = `Hello KTS Construction,

I would like to enquire about interior design and estimation.

*INTERIOR PROJECT ESTIMATION*

Interior Area: ${numericArea} sq.ft.
Selected Package: ${selectedPackage.title}
Indicative Base Rate: ${formatPrice(selectedPackage.rate)} / sq.ft.
Base Estimate: ${formatPrice(baseCost)}
Additional Works: ${extraNames || "None selected"}
Additional Allowance: ${formatPrice(extraCost)}

Indicative Total: ${formatPrice(totalCost)}

Please provide an actual project quotation based on my requirements.

Thank you.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

  };

  // =========================================
  // WORKING PROCESS
  // =========================================

  const process = [
    {
      id: "01",
      title: "Initial Consultation",
      description:
        "Understand your lifestyle, space requirements, preferred design style and budget."
    },
    {
      id: "02",
      title: "Space Planning",
      description:
        "Develop practical room layouts, furniture arrangements and storage concepts."
    },
    {
      id: "03",
      title: "Design Visualization",
      description:
        "Explore proposed interior concepts, colour combinations and material finishes."
    },
    {
      id: "04",
      title: "Detailed Estimation",
      description:
        "Prepare a project-specific estimate based on measurements, materials and agreed requirements."
    },
    {
      id: "05",
      title: "Interior Execution",
      description:
        "Coordinate approved interior works, furniture installation and finishing requirements."
    },
    {
      id: "06",
      title: "Final Handover",
      description:
        "Review the completed interior works against the approved project scope."
    }
  ];

  // =========================================
  // FAQ
  // =========================================

  const faqs = [
    {
      question: "How much does interior design cost?",
      answer:
        "Interior costs depend on the actual measurements, furniture requirements, materials, hardware, finishes and installation scope. A detailed quotation can be prepared after discussing your requirements."
    },
    {
      question: "Can I choose my own interior design style?",
      answer:
        "Yes. Interior concepts can be customized according to your preferred colours, materials, furniture styles and functional requirements."
    },
    {
      question: "Do you provide modular kitchen solutions?",
      answer:
        "Modular kitchen planning, cabinetry, storage arrangements and suitable material options can be discussed as part of your interior project."
    },
    {
      question: "Can I request interior work for an existing house?",
      answer:
        "Yes. Interior design solutions can be planned for both newly constructed buildings and existing properties, subject to site conditions."
    },
    {
      question: "Is the online interior estimate the final quotation?",
      answer:
        "No. The online calculator provides an illustrative budget estimate only. Final pricing requires measurements, material selection and an agreed scope of work."
    },
    {
      question: "Which locations do you serve?",
      answer:
        "KTS Construction provides interior design and estimation services in Tenkasi and Coimbatore. Contact our team to discuss your project location."
    }
  ];

  return (

    <main className="kts-interior-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kid-hero">

        <div className="kid-hero-image">

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=85"
            alt="Elegant contemporary living room interior"
          />

        </div>

        <div className="kid-hero-overlay"></div>

        <div className="kid-hero-content">

          <div className="kid-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>Interior Design & Estimation</span>

          </div>

          <div className="kid-label">

            <span></span>

            INTERIOR DESIGN & ESTIMATION

          </div>

          <h1>

            Beautiful Spaces.

            <br />

            <span>Meaningful Living.</span>

          </h1>

          <p>

            Transform everyday spaces into extraordinary
            environments through thoughtful design,
            elegant materials and practical planning.

          </p>

          <div className="kid-hero-buttons">

            <Link
              to="/contact"
              className="kid-primary-button"
            >

              Design Your Space

              <span>↗</span>

            </Link>

            <a
              href="#kid-estimation"
              className="kid-outline-button"
            >

              Estimate Interior Cost

              <span>↓</span>

            </a>

          </div>

        </div>

        <div className="kid-hero-bottom">

          <span>DESIGN · COMFORT · CHARACTER</span>

          <span>KTS CONSTRUCTION / 03</span>

        </div>

      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="kid-introduction">

        <div className="kid-container kid-intro-grid">

          <div className="kid-intro-visual">

            <div className="kid-main-image">

              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Premium interior design inspiration"
                loading="lazy"
              />

            </div>

            <div className="kid-small-image">

              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85"
                alt="Interior furniture and decorative details"
                loading="lazy"
              />

            </div>

            <div className="kid-intro-frame"></div>

            <div className="kid-image-label">

              DESIGNED AROUND YOU

            </div>

          </div>

          <div className="kid-intro-content">

            <div className="kid-label">

              <span></span>

              THE ART OF INTERIOR DESIGN

            </div>

            <h2>

              Every Space

              <br />

              <span>Has A Personality.</span>

            </h2>

            <p className="kid-intro-highlight">

              Interior design is not just about how
              a space looks. It is about how it feels
              and functions every day.

            </p>

            <p>

              At KTS Construction, we bring together
              space planning, furniture concepts,
              material selection and interior finishing
              to create environments that reflect
              your individual preferences.

            </p>

            <p>

              Serving Tenkasi and Coimbatore, our
              interior design and estimation solutions
              help you understand design possibilities
              and plan your project budget.

            </p>

            <div className="kid-intro-features">

              {[
                "Customized Interior Concepts",
                "Functional Space Planning",
                "Material & Finish Selection",
                "Detailed Project Estimation"
              ].map((feature) => (

                <div key={feature}>

                  <span>✓</span>

                  {feature}

                </div>

              ))}

            </div>

            <Link
              to="/contact"
              className="kid-primary-button"
            >

              Discuss Your Interior Design

              <span>↗</span>

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================
          RESIDENTIAL & COMMERCIAL INTERIORS
      ===================================== */}

      <section className="kid-services">

        <div className="kid-container">

          <div className="kid-center-heading">

            <div className="kid-label">

              <span></span>

              OUR INTERIOR SOLUTIONS

              <span></span>

            </div>

            <h2>

              Different Spaces.

              <span> Distinctive Designs.</span>

            </h2>

            <p>

              Interior solutions for comfortable homes
              and professional business environments.

            </p>

          </div>

          <div className="kid-service-grid">

            {services.map((service) => (

              <article
                className="kid-service-card"
                key={service.id}
              >

                <div className="kid-service-image">

                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />

                  <span className="kid-service-number">

                    {service.id}

                  </span>

                </div>

                <div className="kid-service-content">

                  <span className="kid-category">

                    {service.category}

                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="kid-service-features">

                    {service.features.map((feature) => (

                      <div key={feature}>

                        <span>✓</span>

                        {feature}

                      </div>

                    ))}

                  </div>

                  <Link
                    to="/contact"
                    className="kid-text-link"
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
          INTERACTIVE ROOM DESIGN GALLERY
      ===================================== */}

      <section className="kid-room-section">

        <div className="kid-container">

          <div className="kid-section-heading">

            <div>

              <div className="kid-label">

                <span></span>

                EXPLORE YOUR INTERIORS

              </div>

              <h2>

                Room By Room.

                <br />

                <span>Designed For You.</span>

              </h2>

            </div>

            <p>

              Select a room to explore interior
              design possibilities and functional
              features for your space.

            </p>

          </div>

          <div
            className="kid-room-tabs"
            aria-label="Interior room selection"
          >

            {rooms.map((room, index) => (

              <button
                key={room.id}
                type="button"
                className={`kid-room-tab ${
                  activeRoom === index ? "active" : ""
                }`}
                onClick={() => setActiveRoom(index)}
                aria-pressed={activeRoom === index}
              >

                <span>{room.id}</span>

                {room.title}

              </button>

            ))}

          </div>

          <div
            className="kid-room-display"
            key={activeRoom}
          >

            <div className="kid-room-image">

              <img
                src={currentRoom.image}
                alt={currentRoom.title}
                loading="lazy"
              />

              <div className="kid-room-image-caption">

                <span>INTERIOR DESIGN CONCEPT</span>

                <h3>{currentRoom.title}</h3>

              </div>

              <div className="kid-room-number">

                {currentRoom.id}

              </div>

            </div>

            <div className="kid-room-content">

              <div className="kid-label">

                <span></span>

                {currentRoom.title.toUpperCase()}

              </div>

              <h3>{currentRoom.heading}</h3>

              <p>{currentRoom.description}</p>

              <div className="kid-room-features">

                {currentRoom.features.map((feature) => (

                  <div key={feature}>

                    <span>✓</span>

                    {feature}

                  </div>

                ))}

              </div>

              <Link
                to="/contact"
                className="kid-primary-button"
              >

                Enquire About This Design

                <span>↗</span>

              </Link>

              <div className="kid-room-navigation">

                <button
                  type="button"
                  aria-label="Previous room"
                  onClick={() =>
                    setActiveRoom(
                      (activeRoom - 1 + rooms.length) %
                        rooms.length
                    )
                  }
                >

                  ←

                </button>

                <span>

                  {currentRoom.id} / 05

                </span>

                <button
                  type="button"
                  aria-label="Next room"
                  onClick={() =>
                    setActiveRoom(
                      (activeRoom + 1) % rooms.length
                    )
                  }
                >

                  →

                </button>

              </div>

            </div>

          </div>

          <p className="kid-image-note">

            Images are illustrative interior design references.

          </p>

        </div>

      </section>

      {/* =====================================
          MATERIALS AND FINISHES
      ===================================== */}

      <section className="kid-materials">

        <div className="kid-container">

          <div className="kid-center-heading">

            <div className="kid-label">

              <span></span>

              TEXTURES · MATERIALS · FINISHES

              <span></span>

            </div>

            <h2>

              The Details

              <span> Make The Difference.</span>

            </h2>

            <p>

              Explore material and finishing concepts
              that bring depth, character and
              functionality to interior spaces.

            </p>

          </div>

          <div className="kid-material-grid">

            {materials.map((material) => (

              <article
                className="kid-material-card"
                key={material.id}
              >

                <div
                  className={`kid-material-swatch ${material.texture}`}
                  style={{
                    "--material-color": material.color
                  }}
                >

                  <span>{material.id}</span>

                </div>

                <div className="kid-material-content">

                  <h3>{material.title}</h3>

                  <p>{material.description}</p>

                </div>

              </article>

            ))}

          </div>

          <p className="kid-image-note">

            Material textures are illustrative.
            Actual finishes can be selected during consultation.

          </p>

        </div>

      </section>

      {/* =====================================
          INTERIOR COST ESTIMATION CALCULATOR
      ===================================== */}

      <section
        className="kid-estimation"
        id="kid-estimation"
      >

        <div className="kid-container">

          <div className="kid-center-heading">

            <div className="kid-label">

              <span></span>

              INTERIOR COST CALCULATOR

              <span></span>

            </div>

            <h2>

              Design Your Space.

              <br />

              <span>Plan Your Budget.</span>

            </h2>

            <p>

              Explore an illustrative interior budget
              based on your proposed area and selected
              requirements.

            </p>

          </div>

          <div className="kid-calculator-layout">

            {/* CALCULATOR FORM */}

            <div className="kid-calculator-form">

              <div className="kid-calc-section-title">

                <span>01</span>

                <h3>Interior Area</h3>

              </div>

              <div className="kid-input-field">

                <label htmlFor="kid-area">

                  Enter Interior Area

                </label>

                <div className="kid-input-wrapper">

                  <input
                    id="kid-area"
                    type="number"
                    min="1"
                    step="any"
                    value={area}
                    placeholder="Eg. 1000"
                    onChange={(event) => {
                      setArea(event.target.value);
                      setError("");
                    }}
                  />

                  <span>Sq. Ft.</span>

                </div>

              </div>

              <div className="kid-calc-divider"></div>

              <div className="kid-calc-section-title">

                <span>02</span>

                <h3>Select Interior Package</h3>

              </div>

              <div className="kid-package-grid">

                {packages.map((item) => (

                  <button
                    type="button"
                    className={`kid-package ${
                      packageType === item.id
                        ? "selected"
                        : ""
                    }`}
                    key={item.id}
                    onClick={() => setPackageType(item.id)}
                    aria-pressed={packageType === item.id}
                  >

                    <div className="kid-package-check">

                      {packageType === item.id ? "✓" : ""}

                    </div>

                    <h4>{item.title}</h4>

                    <strong>

                      {formatPrice(item.rate)}

                    </strong>

                    <span className="kid-package-unit">

                      / Sq. Ft.

                    </span>

                    <p>{item.description}</p>

                  </button>

                ))}

              </div>

              <div className="kid-calc-divider"></div>

              <div className="kid-calc-section-title">

                <span>03</span>

                <h3>Additional Interior Works</h3>

              </div>

              <div className="kid-extra-list">

                {extras.map((item) => (

                  <label
                    className={`kid-extra-option ${
                      selectedExtras.includes(item.id)
                        ? "selected"
                        : ""
                    }`}
                    key={item.id}
                  >

                    <input
                      type="checkbox"
                      checked={selectedExtras.includes(item.id)}
                      onChange={() => toggleExtra(item.id)}
                    />

                    <span className="kid-extra-name">

                      {item.title}

                    </span>

                    <strong>

                      + {formatPrice(item.price)}

                    </strong>

                  </label>

                ))}

              </div>

              {error && (

                <div className="kid-error" role="alert">

                  {error}

                </div>

              )}

            </div>

            {/* CALCULATOR SUMMARY */}

            <aside className="kid-estimate-summary">

              <div className="kid-summary-heading">

                <div className="kid-summary-icon">

                  ₹

                </div>

                <div>

                  <span>PROJECT ESTIMATE</span>

                  <h3>Interior Budget</h3>

                </div>

              </div>

              <div className="kid-summary-rows">

                <div className="kid-summary-row">

                  <span>Interior Area</span>

                  <strong>

                    {validArea ? numericArea : 0} Sq. Ft.

                  </strong>

                </div>

                <div className="kid-summary-row">

                  <span>Selected Package</span>

                  <strong>{selectedPackage.title}</strong>

                </div>

                <div className="kid-summary-row">

                  <span>Sample Rate / Sq. Ft.</span>

                  <strong>

                    {formatPrice(selectedPackage.rate)}

                  </strong>

                </div>

                <div className="kid-summary-row">

                  <span>Base Estimate</span>

                  <strong>{formatPrice(baseCost)}</strong>

                </div>

                <div className="kid-summary-row">

                  <span>Additional Allowance</span>

                  <strong>{formatPrice(extraCost)}</strong>

                </div>

              </div>

              <div className="kid-total" aria-live="polite">

                <span>ILLUSTRATIVE TOTAL ESTIMATE</span>

                <strong>

                  {formatPrice(totalCost)}

                </strong>

                <p>Subject to actual project quotation.</p>

              </div>

              <button
                type="button"
                className="kid-primary-button kid-whatsapp"
                onClick={sendEstimation}
              >

                Request Quote via WhatsApp

                <span>↗</span>

              </button>

              <button
                type="button"
                className="kid-reset"
                onClick={resetCalculator}
              >

                Reset Calculator

              </button>

              <p className="kid-estimate-disclaimer">

                Calculator rates are sample values for
                demonstration only, not official KTS
                Construction prices. Actual estimates
                require site measurements and approved
                material specifications. Taxes, transport
                and other charges are not separately calculated.

              </p>

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================
          INTERIOR WORKING PROCESS
      ===================================== */}

      <section className="kid-process">

        <div className="kid-container">

          <div className="kid-section-heading">

            <div>

              <div className="kid-label">

                <span></span>

                OUR DESIGN JOURNEY

              </div>

              <h2>

                From Inspiration

                <br />

                <span>To Installation.</span>

              </h2>

            </div>

            <p>

              A thoughtful approach to planning,
              designing and executing your
              interior project.

            </p>

          </div>

          <div className="kid-process-layout">

            <div className="kid-process-image">

              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85"
                alt="Architectural planning and interior design development"
                loading="lazy"
              />

              <div className="kid-process-image-content">

                <span>FROM IDEA TO EXPERIENCE</span>

                <h3>

                  Designed With Care.

                  <br />

                  Finished With Purpose.

                </h3>

              </div>

            </div>

            <div className="kid-process-list">

              {process.map((item) => (

                <article
                  className="kid-process-step"
                  key={item.id}
                >

                  <div className="kid-process-number">

                    {item.id}

                  </div>

                  <div className="kid-process-content">

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="kid-faq">

        <div className="kid-container kid-faq-grid">

          <div className="kid-faq-heading">

            <div className="kid-label">

              <span></span>

              BEFORE YOU DESIGN

            </div>

            <h2>

              Your Interior

              <br />

              <span>Questions Answered.</span>

            </h2>

            <p>

              Find answers to common questions about
              interior design, materials and project
              estimation.

            </p>

            <Link
              to="/contact"
              className="kid-text-link"
            >

              Speak With Our Team

              <span>↗</span>

            </Link>

          </div>

          <div className="kid-faq-list">

            {faqs.map((faq, index) => (

              <article
                className={`kid-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="kid-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`kid-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                >

                  <span className="kid-faq-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <span className="kid-question-text">

                    {faq.question}

                  </span>

                  <span className="kid-faq-toggle">

                    {activeFaq === index ? "−" : "+"}

                  </span>

                </button>

                <div
                  className="kid-faq-answer"
                  id={`kid-answer-${index}`}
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

      <section className="kid-final-cta">

        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="kid-final-overlay"></div>

        <div className="kid-final-content">

          <div className="kid-label">

            <span></span>

            YOUR SPACE. YOUR STYLE.

            <span></span>

          </div>

          <h2>

            Live Beautifully.

            <br />

            <span>Design With Purpose.</span>

          </h2>

          <p>

            Let's create an interior that reflects
            your personality, complements your
            lifestyle and makes every day feel special.

          </p>

          <div className="kid-final-buttons">

            <Link
              to="/contact"
              className="kid-primary-button"
            >

              Start Your Interior Project

              <span>↗</span>

            </Link>

            <Link
              to="/projects"
              className="kid-outline-button"
            >

              Explore Our Portfolio

              <span>↗</span>

            </Link>

          </div>

          <div className="kid-final-contact">

            <a href="tel:+919994493053">

              99944 93053

            </a>

            <span>|</span>

            <a href="tel:+916383263524">

              63832 63524

            </a>

          </div>

          <span className="kid-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

    </main>

  );

};