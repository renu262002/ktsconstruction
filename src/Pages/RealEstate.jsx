import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/RealEstate.css";

// ==========================================
// WHATSAPP NUMBER
// ==========================================

const WHATSAPP_NUMBER = "916383263524";

// ==========================================
// PROPERTY DATA
// SAMPLE DATA - REPLACE WITH ACTUAL PROPERTIES
// ==========================================

const properties = [
  {
    id: "KTS001",
    title: "Residential Plot",
    category: "Plots",
    location: "Tenkasi",
    area: "1200 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: null,
    bathrooms: null,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    description:
      "Explore residential land suitable for planning your future home, subject to site assessment and property documentation.",
    features: [
      "Residential Property Concept",
      "Individual House Planning",
      "Site Visit on Request",
      "Property Documentation Review"
    ]
  },
  {
    id: "KTS002",
    title: "Contemporary Individual House",
    category: "Houses",
    location: "Tenkasi",
    area: "1500 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    description:
      "A contemporary residential property concept featuring comfortable living spaces and practical architectural arrangements.",
    features: [
      "Modern Residential Design",
      "Comfortable Living Spaces",
      "Car Parking Concept",
      "Functional Room Layout"
    ]
  },
  {
    id: "KTS003",
    title: "Luxury Residential Villa",
    category: "Villas",
    location: "Coimbatore",
    area: "2400 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: 4,
    bathrooms: 4,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    description:
      "A premium villa concept combining spacious interiors, elegant architecture and comfortable family living.",
    features: [
      "Premium Architectural Concept",
      "Spacious Living Areas",
      "Private Outdoor Space",
      "Customized Interior Possibilities"
    ]
  },
  {
    id: "KTS004",
    title: "Commercial Property",
    category: "Commercial",
    location: "Coimbatore",
    area: "3000 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: null,
    bathrooms: null,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    description:
      "A commercial property concept suitable for exploring business development and professional workspace requirements.",
    features: [
      "Commercial Space Concept",
      "Business Development Possibilities",
      "Flexible Space Planning",
      "Site Visit on Request"
    ]
  },
  {
    id: "KTS005",
    title: "Residential Development Land",
    category: "Plots",
    location: "Coimbatore",
    area: "1800 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: null,
    bathrooms: null,
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
    description:
      "Explore land opportunities for residential development based on your location preferences and construction requirements.",
    features: [
      "Residential Development Concept",
      "Customized Building Possibilities",
      "Land Assessment",
      "Documentation Verification Required"
    ]
  },
  {
    id: "KTS006",
    title: "Modern Family Residence",
    category: "Houses",
    location: "Tenkasi",
    area: "1800 Sq. Ft.",
    price: "Price on Request",
    status: "Sample Listing",
    bedrooms: 3,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=85",
    description:
      "A family-oriented residential property concept with thoughtfully organized living spaces and architectural character.",
    features: [
      "Family-Oriented Layout",
      "Individual Residential Property",
      "Interior Design Possibilities",
      "Outdoor Space Concept"
    ]
  }
];

// ==========================================
// PROPERTY CATEGORIES
// ==========================================

const categories = [
  {
    title: "Plots",
    icon: "▦",
    description: "Find the foundation for your future."
  },
  {
    title: "Houses",
    icon: "⌂",
    description: "Discover a place to call home."
  },
  {
    title: "Villas",
    icon: "◇",
    description: "Explore refined residential living."
  },
  {
    title: "Commercial",
    icon: "▥",
    description: "Discover spaces for your business."
  }
];

// ==========================================
// REAL ESTATE SERVICES
// ==========================================

const services = [
  {
    id: "01",
    title: "Property Buying Assistance",
    description:
      "Explore suitable properties based on your budget, preferred location and individual requirements.",
    icon: "⌂"
  },
  {
    id: "02",
    title: "Property Selling Assistance",
    description:
      "Discuss suitable opportunities for presenting your residential or commercial property to potential buyers.",
    icon: "↗"
  },
  {
    id: "03",
    title: "Land & Plot Selection",
    description:
      "Understand land dimensions, location preferences and development possibilities before making a decision.",
    icon: "▦"
  },
  {
    id: "04",
    title: "Commercial Property Solutions",
    description:
      "Explore commercial spaces based on your business operations, accessibility and development requirements.",
    icon: "▥"
  },
  {
    id: "05",
    title: "Property Documentation Assistance",
    description:
      "Understand the importance of relevant property records, ownership verification and professional legal review.",
    icon: "▤"
  },
  {
    id: "06",
    title: "Property Development Planning",
    description:
      "Explore architectural planning and construction possibilities for your selected property.",
    icon: "◇"
  }
];

// ==========================================
// PROPERTY BUYING PROCESS
// ==========================================

const process = [
  {
    id: "01",
    title: "Understand Your Requirements",
    description:
      "Discuss your preferred location, property type, budget and intended purpose."
  },
  {
    id: "02",
    title: "Explore Suitable Properties",
    description:
      "Review property options based on your requirements and available opportunities."
  },
  {
    id: "03",
    title: "Arrange a Site Visit",
    description:
      "Visit shortlisted properties to understand their surroundings, accessibility and condition."
  },
  {
    id: "04",
    title: "Property Verification",
    description:
      "Arrange appropriate ownership, documentation and professional legal verification."
  },
  {
    id: "05",
    title: "Price & Purchase Discussion",
    description:
      "Discuss property pricing, applicable charges and agreed transaction requirements."
  },
  {
    id: "06",
    title: "Complete Your Purchase",
    description:
      "Proceed with the applicable legal documentation and property registration process."
  }
];

// ==========================================
// FAQ DATA
// ==========================================

const faqs = [
  {
    question: "What types of properties do you deal with?",
    answer:
      "We discuss residential plots, individual houses, villas and commercial property requirements based on available opportunities."
  },
  {
    question: "Can I arrange a property site visit?",
    answer:
      "Yes. You can submit your preferred property and contact details through the site visit enquiry form. Our team can confirm availability and arrange a suitable visit."
  },
  {
    question: "Do you provide real estate services in Coimbatore?",
    answer:
      "KTS Construction serves property and construction requirements in Tenkasi and Coimbatore. Contact us to discuss your preferred location."
  },
  {
    question: "Can you construct a house on the land I purchase?",
    answer:
      "Yes. Residential construction, architectural planning, 3D elevation and interior design requirements can be discussed as separate or coordinated services."
  },
  {
    question: "How can I verify property documents?",
    answer:
      "Property ownership, title documents, encumbrance records, applicable approvals and other relevant documents should be reviewed by qualified legal professionals before purchase."
  },
  {
    question: "Are the displayed property prices final?",
    answer:
      "No. Property prices, availability, specifications and transaction charges must be confirmed directly before making any purchase decision."
  },
  {
    question: "Can I contact you to sell my property?",
    answer:
      "Yes. You can share your property location, type, approximate area and selling requirements through our enquiry form."
  }
];

// ==========================================
// INITIAL FORM
// ==========================================

const initialForm = {
  name: "",
  phone: "",
  location: "",
  purpose: "Buy a Property",
  propertyType: "",
  propertyId: "",
  budget: "",
  date: "",
  message: ""
};

// ==========================================
// REAL ESTATE COMPONENT
// ==========================================

export const RealEstate = () => {

  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All Locations");
  const [search, setSearch] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeFaq, setActiveFaq] = useState(0);
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  // ==========================================
  // PROPERTY FILTERING
  // ==========================================

  const filteredProperties = properties.filter((property) => {

    const matchesCategory =
      category === "All" ||
      property.category === category;

    const matchesLocation =
      location === "All Locations" ||
      property.location === location;

    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      property.title.toLowerCase().includes(searchValue) ||
      property.location.toLowerCase().includes(searchValue) ||
      property.category.toLowerCase().includes(searchValue) ||
      property.id.toLowerCase().includes(searchValue);

    return (
      matchesCategory &&
      matchesLocation &&
      matchesSearch
    );

  });

  // ==========================================
  // RESET PROPERTY FILTERS
  // ==========================================

  const resetFilters = () => {

    setCategory("All");
    setLocation("All Locations");
    setSearch("");

  };

  // ==========================================
  // PROPERTY POPUP
  // ==========================================

  useEffect(() => {

    if (!selectedProperty) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {

      if (event.key === "Escape") {

        setSelectedProperty(null);

      }

    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {

      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        closeOnEscape
      );

    };

  }, [selectedProperty]);

  // ==========================================
  // SELECT PROPERTY CATEGORY
  // ==========================================

  const selectCategory = (value) => {

    setCategory(value);
    setLocation("All Locations");
    setSearch("");

  };

  // ==========================================
  // SITE VISIT SELECTION
  // ==========================================

  const bookSiteVisit = (property) => {

    setFormData((previous) => ({
      ...previous,
      purpose: "Arrange a Site Visit",
      location: property.location,
      propertyType: property.category,
      propertyId: property.id
    }));

    setSelectedProperty(null);
    setError("");

    requestAnimationFrame(() => {

      document
        .getElementById("kre-enquiry")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

    });

  };

  // ==========================================
  // FORM INPUT CHANGE
  // ==========================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");

  };

  // ==========================================
  // TODAY DATE - LOCAL TIME
  // ==========================================

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // ==========================================
  // WHATSAPP ENQUIRY SUBMISSION
  // ==========================================

  const handleSubmit = (event) => {

    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.location ||
      !formData.propertyType
    ) {

      setError("Please complete all required fields.");

      return;

    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {

      setError("Please enter a valid 10-digit mobile number.");

      return;

    }

    if (
      formData.date &&
      formData.date < minimumDate
    ) {

      setError("Please select a valid future visit date.");

      return;

    }

    const message = `Hello KTS Construction,

I would like to enquire about your real estate services.

*REAL ESTATE ENQUIRY*

Name: ${formData.name.trim()}
Mobile: ${formData.phone.trim()}
Preferred Location: ${formData.location}

Purpose: ${formData.purpose}
Property Type: ${formData.propertyType}
Property Reference: ${formData.propertyId || "Not Selected"}
Budget: ${formData.budget || "Yet to Decide"}
Preferred Visit Date: ${formData.date || "To Be Discussed"}

Additional Requirements:
${formData.message.trim() || "Would like to discuss directly."}

Please confirm the actual property availability and details.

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

  return (

    <main className="kts-realestate-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kre-hero">

        <img
          className="kre-hero-image"
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
          alt="Premium residential architecture"
        />

        <div className="kre-hero-overlay"></div>

        <div className="kre-container">

          <div className="kre-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>Real Estate</span>

          </div>

          <div className="kre-hero-content">

            <div className="kre-label">

              <span></span>

              KTS REAL ESTATE

            </div>

            <h1>

              Find Your Space.

              <br />

              <span>Build Your Future.</span>

            </h1>

            <p>

              Discover residential and commercial
              property opportunities that align with
              your lifestyle, business requirements
              and future aspirations.

            </p>

            <div className="kre-buttons">

              <a
                href="#kre-properties"
                className="kre-primary-button"
              >

                Explore Properties

                <span>↗</span>

              </a>

              <a
                href="#kre-enquiry"
                className="kre-outline-button"
              >

                Discuss Your Requirements

                <span>↗</span>

              </a>

            </div>

          </div>

        </div>

        <div className="kre-hero-bottom">

          <span>LAND · HOMES · COMMERCIAL SPACES</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

        <span
          className="kre-hero-number"
          aria-hidden="true"
        >

          06

        </span>

      </section>

      {/* =====================================
          PROPERTY SEARCH PANEL
      ===================================== */}

      <section className="kre-search-section">

        <div className="kre-container">

          <div className="kre-search-panel">

            <div className="kre-search-heading">

              <span className="kre-small-label">

                FIND YOUR PROPERTY

              </span>

              <h3>What Are You Looking For?</h3>

            </div>

            <div className="kre-search-grid">

              <div className="kre-search-field">

                <label htmlFor="kre-search-category">

                  Property Type

                </label>

                <select
                  id="kre-search-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value)
                  }
                >

                  <option value="All">

                    All Properties

                  </option>

                  {categories.map((item) => (

                    <option
                      key={item.title}
                      value={item.title}
                    >

                      {item.title}

                    </option>

                  ))}

                </select>

              </div>

              <div className="kre-search-field">

                <label htmlFor="kre-search-location">

                  Preferred Location

                </label>

                <select
                  id="kre-search-location"
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
                >

                  <option>All Locations</option>

                  <option>Tenkasi</option>

                  <option>Coimbatore</option>

                </select>

              </div>

              <div className="kre-search-field">

                <label htmlFor="kre-search-keyword">

                  Search Property

                </label>

                <input
                  id="kre-search-keyword"
                  type="search"
                  placeholder="Property name or ID"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

              </div>

              <a
                href="#kre-properties"
                className="kre-primary-button kre-search-button"
              >

                Find Properties

                <span>⌕</span>

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          PROPERTY CATEGORIES
      ===================================== */}

      <section className="kre-section kre-categories">

        <div className="kre-container">

          <div className="kre-center-heading">

            <div className="kre-label">

              <span></span>

              EXPLORE YOUR POSSIBILITIES

              <span></span>

            </div>

            <h2>

              Different Properties.

              <br />

              <span>Different Possibilities.</span>

            </h2>

            <p>

              Choose the property category that
              matches your future plans.

            </p>

          </div>

          <div className="kre-category-grid">

            {categories.map((item, index) => (

              <a
                key={item.title}
                href="#kre-properties"
                className={`kre-category-card ${
                  category === item.title ? "active" : ""
                }`}
                onClick={() =>
                  selectCategory(item.title)
                }
              >

                <span className="kre-category-number">

                  {String(index + 1).padStart(2, "0")}

                </span>

                <div className="kre-category-icon">

                  {item.icon}

                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="kre-category-arrow">

                  ↗

                </span>

              </a>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          PROPERTY LISTINGS
      ===================================== */}

      <section
        className="kre-section kre-properties"
        id="kre-properties"
      >

        <div className="kre-container">

          <div className="kre-section-heading">

            <div>

              <div className="kre-label">

                <span></span>

                PROPERTY SHOWCASE

              </div>

              <h2>

                Discover Your

                <br />

                <span>Next Address.</span>

              </h2>

            </div>

            <p>

              Explore residential and commercial
              property concepts in your preferred location.

            </p>

          </div>

          {/* PROPERTY FILTERS */}

          <div className="kre-filter-bar">

            <div className="kre-filters">

              {[
                "All",
                ...categories.map((item) => item.title)
              ].map((item) => (

                <button
                  type="button"
                  key={item}
                  className={`kre-filter-button ${
                    category === item ? "active" : ""
                  }`}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >

                  {item}

                </button>

              ))}

            </div>

            <button
              type="button"
              className="kre-reset-filter"
              onClick={resetFilters}
            >

              Reset Filters ↻

            </button>

          </div>

          <div
            className="kre-property-count"
            aria-live="polite"
          >

            Showing {filteredProperties.length} of{" "}
            {properties.length} sample properties

          </div>

          {/* PROPERTY CARDS */}

          {filteredProperties.length > 0 ? (

            <div className="kre-property-grid">

              {filteredProperties.map((property) => (

                <article
                  className="kre-property-card"
                  key={property.id}
                >

                  <div className="kre-property-image">

                    <img
                      src={property.image}
                      alt={property.title + " reference"}
                      loading="lazy"
                    />

                    <div className="kre-property-overlay"></div>

                    <div className="kre-property-status">

                      {property.status}

                    </div>

                    <span className="kre-property-id">

                      {property.id}

                    </span>

                    <button
                      type="button"
                      className="kre-property-image-button"
                      aria-label={`View ${property.title} details`}
                      onClick={() =>
                        setSelectedProperty(property)
                      }
                    >

                      ↗

                    </button>

                  </div>

                  <div className="kre-property-content">

                    <div className="kre-property-category">

                      {property.category.toUpperCase()}

                    </div>

                    <h3>{property.title}</h3>

                    <div className="kre-property-location">

                      <span>📍</span>

                      {property.location}, Tamil Nadu

                    </div>

                    <div className="kre-property-specs">

                      <div>

                        <span>▦</span>

                        <strong>{property.area}</strong>

                        <small>Area</small>

                      </div>

                      {property.bedrooms !== null && (

                        <div>

                          <span>▣</span>

                          <strong>

                            {property.bedrooms}

                          </strong>

                          <small>Bedrooms</small>

                        </div>

                      )}

                      {property.bathrooms !== null && (

                        <div>

                          <span>◉</span>

                          <strong>

                            {property.bathrooms}

                          </strong>

                          <small>Bathrooms</small>

                        </div>

                      )}

                    </div>

                    <p>{property.description}</p>

                    <div className="kre-property-price">

                      <small>PROPERTY PRICE</small>

                      <strong>{property.price}</strong>

                    </div>

                    <div className="kre-property-actions">

                      <button
                        type="button"
                        className="kre-primary-button"
                        onClick={() =>
                          setSelectedProperty(property)
                        }
                      >

                        View Details

                        <span>↗</span>

                      </button>

                      <button
                        type="button"
                        className="kre-outline-button"
                        onClick={() =>
                          bookSiteVisit(property)
                        }
                      >

                        Site Visit

                      </button>

                    </div>

                  </div>

                  <div className="kre-card-line"></div>

                </article>

              ))}

            </div>

          ) : (

            <div className="kre-empty-state">

              <span>⌕</span>

              <h3>No Properties Found</h3>

              <p>

                Try a different property category,
                location or search keyword.

              </p>

              <button
                type="button"
                className="kre-primary-button"
                onClick={resetFilters}
              >

                View All Properties

              </button>

            </div>

          )}

          <p className="kre-note">

            Displayed properties, specifications and
            photographs are illustrative sample listings.
            Contact our team for actual property availability.

          </p>

        </div>

      </section>

      {/* =====================================
          REAL ESTATE INTRODUCTION
      ===================================== */}

      <section className="kre-section kre-introduction">

        <div className="kre-container kre-intro-grid">

          <div className="kre-intro-image">

            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85"
              alt="Property consultation and home ownership"
              loading="lazy"
            />

            <div className="kre-intro-image-caption">

              <span>PROPERTY · PURPOSE · POSSIBILITIES</span>

              <h3>

                Your Next Chapter

                <br />

                Starts Here.

              </h3>

            </div>

          </div>

          <div className="kre-intro-content">

            <div className="kre-label">

              <span></span>

              REAL ESTATE WITH KTS CONSTRUCTION

            </div>

            <h2>

              Beyond Property.

              <br />

              <span>Building Possibilities.</span>

            </h2>

            <p className="kre-intro-highlight">

              Finding the right property is the
              beginning of something meaningful.

            </p>

            <p>

              KTS Construction brings together real
              estate, architectural planning and
              construction services to help customers
              explore suitable property opportunities.

            </p>

            <p>

              Whether you are looking for residential
              land, an individual house, a villa or
              a commercial space, we help you discuss
              your requirements and future development plans.

            </p>

            <div className="kre-feature-list">

              {[
                "Residential & Commercial Properties",
                "Location-Based Property Selection",
                "Property Development Planning",
                "Construction & Interior Solutions"
              ].map((feature) => (

                <div key={feature}>

                  <span>✓</span>

                  {feature}

                </div>

              ))}

            </div>

            <a
              href="#kre-enquiry"
              className="kre-primary-button"
            >

              Discuss Your Property Needs

              <span>↗</span>

            </a>

          </div>

        </div>

      </section>

      {/* =====================================
          REAL ESTATE SERVICES
      ===================================== */}

      <section className="kre-section kre-services">

        <div className="kre-container">

          <div className="kre-center-heading">

            <div className="kre-label">

              <span></span>

              OUR REAL ESTATE SOLUTIONS

              <span></span>

            </div>

            <h2>

              Property Solutions.

              <br />

              <span>Beyond Expectations.</span>

            </h2>

            <p>

              Explore coordinated property and
              development services based on
              your requirements.

            </p>

          </div>

          <div className="kre-service-grid">

            {services.map((service) => (

              <article
                className="kre-service-card"
                key={service.id}
              >

                <div className="kre-service-top">

                  <div className="kre-service-icon">

                    {service.icon}

                  </div>

                  <span>{service.id}</span>

                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="kre-card-line"></div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          SERVICE LOCATIONS
      ===================================== */}

      <section className="kre-section kre-locations">

        <div className="kre-container">

          <div className="kre-section-heading">

            <div>

              <div className="kre-label">

                <span></span>

                EXPLORE OUR SERVICE LOCATIONS

              </div>

              <h2>

                Your Preferred Location.

                <br />

                <span>Your Future Address.</span>

              </h2>

            </div>

            <p>

              Discuss property opportunities
              across our service locations.

            </p>

          </div>

          <div className="kre-location-grid">

            {[
              {
                name: "Tenkasi",
                image:
                  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85"
              },
              {
                name: "Coimbatore",
                image:
                  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85"
              }
            ].map((item) => (

              <article
                className="kre-location-card"
                key={item.name}
              >

                <img
                  src={item.image}
                  alt={`${item.name} property category reference`}
                  loading="lazy"
                />

                <div className="kre-location-overlay"></div>

                <div className="kre-location-content">

                  <span>PROPERTY OPPORTUNITIES</span>

                  <h3>{item.name}</h3>

                  <p>Residential & Commercial</p>

                  <a
                    href="#kre-properties"
                    className="kre-primary-button"
                    onClick={() => {
                      setLocation(item.name);
                      setCategory("All");
                      setSearch("");
                    }}
                  >

                    Explore Properties

                    <span>↗</span>

                  </a>

                </div>

              </article>

            ))}

          </div>

          <p className="kre-note">

            Location images are illustrative and do not
            depict verified local property listings.

          </p>

        </div>

      </section>

      {/* =====================================
          PROPERTY BUYING PROCESS
      ===================================== */}

      <section className="kre-section kre-process">

        <div className="kre-container">

          <div className="kre-center-heading">

            <div className="kre-label">

              <span></span>

              YOUR PROPERTY BUYING JOURNEY

              <span></span>

            </div>

            <h2>

              From Property Search

              <br />

              <span>To Property Ownership.</span>

            </h2>

            <p>

              Understand the important stages
              involved in purchasing a property.

            </p>

          </div>

          <div className="kre-process-grid">

            {process.map((item) => (

              <article
                className="kre-process-card"
                key={item.id}
              >

                <div className="kre-process-number">

                  {item.id}

                </div>

                <div className="kre-process-content">

                  <span>STEP {item.id}</span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================
          PROPERTY TO CONSTRUCTION CTA
      ===================================== */}

      <section className="kre-section kre-development">

        <div className="kre-container kre-development-grid">

          <div>

            <div className="kre-label">

              <span></span>

              FROM LAND TO LANDMARK

            </div>

            <h2>

              Found Your Land?

              <br />

              <span>Let's Build Your Dream.</span>

            </h2>

            <p>

              Take the next step from property ownership
              to architectural planning, construction
              and interior design with KTS Construction.

            </p>

            <div className="kre-buttons">

              <Link
                to="/services/residential-construction"
                className="kre-primary-button"
              >

                Explore Construction

                <span>↗</span>

              </Link>

              <Link
                to="/calculator"
                className="kre-outline-button"
              >

                Estimate Building Cost

                <span>↗</span>

              </Link>

            </div>

          </div>

          <div className="kre-development-image">

            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85"
              alt="Building development and construction"
              loading="lazy"
            />

            <span>

              FROM PLANNING TO INTERIOR

            </span>

          </div>

        </div>

      </section>

      {/* =====================================
          PROPERTY ENQUIRY FORM
      ===================================== */}

      <section
        className="kre-section kre-enquiry"
        id="kre-enquiry"
      >

        <div className="kre-container kre-enquiry-grid">

          <div className="kre-enquiry-content">

            <div className="kre-label">

              <span></span>

              START YOUR PROPERTY JOURNEY

            </div>

            <h2>

              Your Requirements.

              <br />

              <span>Our Assistance.</span>

            </h2>

            <p>

              Looking to buy, sell or explore
              property opportunities? Share your
              requirements with our team.

            </p>

            <div className="kre-enquiry-image">

              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85"
                alt="Property consultation reference"
                loading="lazy"
              />

              <div>

                <span>FIND YOUR NEXT ADDRESS</span>

                <h3>

                  Great Opportunities

                  <br />

                  Begin With A Conversation.

                </h3>

              </div>

            </div>

            <div className="kre-contact-info">

              <span>CONTACT OUR REAL ESTATE TEAM</span>

              <a href="tel:+919994493053">

                +91 99944 93053

              </a>

              <a href="tel:+916383263524">

                +91 63832 63524

              </a>

              <p>Tenkasi | Coimbatore</p>

            </div>

          </div>

          {/* FORM PANEL */}

          <div className="kre-form-panel">

            <div className="kre-small-label">

              PROPERTY & SITE VISIT ENQUIRY

            </div>

            <h3>Tell Us What You Are Looking For.</h3>

            <p className="kre-form-intro">

              Complete the details below to discuss
              property availability or request a site visit.

            </p>

            <form onSubmit={handleSubmit}>

              <div className="kre-form-grid">

                <div className="kre-field">

                  <label htmlFor="kre-name">

                    Full Name *

                  </label>

                  <input
                    id="kre-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />

                </div>

                <div className="kre-field">

                  <label htmlFor="kre-phone">

                    Mobile Number *

                  </label>

                  <input
                    id="kre-phone"
                    name="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    pattern="[6-9][0-9]{9}"
                    required
                  />

                </div>

                <div className="kre-field full">

                  <label htmlFor="kre-purpose">

                    Purpose

                  </label>

                  <select
                    id="kre-purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                  >

                    <option>Buy a Property</option>

                    <option>Sell a Property</option>

                    <option>Arrange a Site Visit</option>

                    <option>Property Development</option>

                    <option>General Enquiry</option>

                  </select>

                </div>

                <div className="kre-field">

                  <label htmlFor="kre-form-location">

                    Preferred Location *

                  </label>

                  <select
                    id="kre-form-location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  >

                    <option value="">

                      Select Location

                    </option>

                    <option>Tenkasi</option>

                    <option>Coimbatore</option>

                    <option>Other Location</option>

                  </select>

                </div>

                <div className="kre-field">

                  <label htmlFor="kre-property-type">

                    Property Type *

                  </label>

                  <select
                    id="kre-property-type"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                  >

                    <option value="">

                      Select Property Type

                    </option>

                    {categories.map((item) => (

                      <option
                        key={item.title}
                        value={item.title}
                      >

                        {item.title}

                      </option>

                    ))}

                    <option>Other</option>

                  </select>

                </div>

                <div className="kre-field full">

                  <label htmlFor="kre-property-reference">

                    Property Reference

                  </label>

                  <select
                    id="kre-property-reference"
                    name="propertyId"
                    value={formData.propertyId}
                    onChange={handleChange}
                  >

                    <option value="">

                      No Specific Property Selected

                    </option>

                    {properties.map((property) => (

                      <option
                        key={property.id}
                        value={property.id}
                      >

                        {property.id} - {property.title}

                      </option>

                    ))}

                  </select>

                </div>

                <div className="kre-field">

                  <label htmlFor="kre-budget">

                    Estimated Budget

                  </label>

                  <select
                    id="kre-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >

                    <option value="">Select Budget</option>

                    <option>Below ₹10 Lakhs</option>

                    <option>₹10 - ₹25 Lakhs</option>

                    <option>₹25 - ₹50 Lakhs</option>

                    <option>₹50 - ₹75 Lakhs</option>

                    <option>₹75 Lakhs - ₹1 Crore</option>

                    <option>Above ₹1 Crore</option>

                    <option>Yet to Decide</option>

                  </select>

                </div>

                <div className="kre-field">

                  <label htmlFor="kre-date">

                    Preferred Site Visit Date

                  </label>

                  <input
                    id="kre-date"
                    name="date"
                    type="date"
                    min={minimumDate}
                    value={formData.date}
                    onChange={handleChange}
                  />

                </div>

                <div className="kre-field full">

                  <label htmlFor="kre-message">

                    Additional Requirements

                  </label>

                  <textarea
                    id="kre-message"
                    name="message"
                    rows={5}
                    maxLength={1500}
                    placeholder="Tell us about your preferred property, area, budget or selling requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                </div>

              </div>

              {error && (

                <div
                  className="kre-form-error"
                  role="alert"
                >

                  {error}

                </div>

              )}

              <button
                type="submit"
                className="kre-primary-button kre-submit"
              >

                Send Enquiry via WhatsApp

                <span>↗</span>

              </button>

              <button
                type="button"
                className="kre-reset-form"
                onClick={resetForm}
              >

                Clear Form

              </button>

              <p className="kre-form-note">

                Review and send the prepared WhatsApp
                message to complete your enquiry.
                Site visits are subject to confirmation.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================
          FAQ SECTION
      ===================================== */}

      <section className="kre-section kre-faq">

        <div className="kre-container kre-faq-grid">

          <div className="kre-faq-heading">

            <div className="kre-label">

              <span></span>

              REAL ESTATE FAQ

            </div>

            <h2>

              Before You Buy.

              <br />

              <span>Know Your Options.</span>

            </h2>

            <p>

              Find answers to common questions about
              property selection, site visits and
              real estate services.

            </p>

            <Link
              to="/contact"
              className="kre-text-link"
            >

              Speak With Our Team ↗

            </Link>

          </div>

          <div className="kre-faq-list">

            {faqs.map((faq, index) => (

              <article
                className={`kre-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="kre-faq-question"
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                  aria-expanded={activeFaq === index}
                  aria-controls={`kre-answer-${index}`}
                >

                  <span className="kre-faq-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <span className="kre-question-text">

                    {faq.question}

                  </span>

                  <span className="kre-faq-toggle">

                    {activeFaq === index ? "−" : "+"}

                  </span>

                </button>

                <div
                  className="kre-faq-answer"
                  id={`kre-answer-${index}`}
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

      <section className="kre-final-cta">

        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="kre-final-overlay"></div>

        <div className="kre-final-content">

          <div className="kre-label">

            <span></span>

            YOUR FUTURE STARTS HERE

            <span></span>

          </div>

          <h2>

            More Than An Address.

            <br />

            <span>A New Beginning.</span>

          </h2>

          <p>

            Discover property possibilities and
            take the next step towards your future
            with KTS Construction.

          </p>

          <div className="kre-buttons">

            <a
              href="#kre-enquiry"
              className="kre-primary-button"
            >

              Start Your Property Search

              <span>↗</span>

            </a>

            <a
              href="tel:+919994493053"
              className="kre-outline-button"
            >

              Call Our Team

              <span>☎</span>

            </a>

          </div>

          <div className="kre-final-contact">

            <a href="tel:+919994493053">

              99944 93053

            </a>

            <span>|</span>

            <a href="tel:+916383263524">

              63832 63524

            </a>

          </div>

          <span className="kre-final-location">

            TENKASI · COIMBATORE

          </span>

        </div>

      </section>

      {/* =====================================
          PROPERTY DETAILS POPUP
      ===================================== */}

      {selectedProperty && (

        <div
          className="kre-modal-backdrop"
          onClick={() => setSelectedProperty(null)}
        >

          <div
            className="kre-property-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kre-modal-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {

              if (event.key !== "Tab") return;

              const focusable =
                event.currentTarget.querySelectorAll(
                  'button:not([disabled]), a[href], input, select, textarea, [tabindex="0"]'
                );

              const first = focusable[0];

              const last =
                focusable[focusable.length - 1];

              if (
                event.shiftKey &&
                document.activeElement === first
              ) {

                event.preventDefault();
                last?.focus();

              } else if (
                !event.shiftKey &&
                document.activeElement === last
              ) {

                event.preventDefault();
                first?.focus();

              }

            }}
          >

            <div className="kre-modal-image">

              <img
                src={selectedProperty.image}
                alt={selectedProperty.title + " reference"}
              />

              <span className="kre-modal-status">

                {selectedProperty.status}

              </span>

              <button
                type="button"
                className="kre-modal-close"
                aria-label="Close property details"
                autoFocus
                onClick={() =>
                  setSelectedProperty(null)
                }
              >

                ×

              </button>

            </div>

            <div className="kre-modal-content">

              <span className="kre-small-label">

                PROPERTY REF: {selectedProperty.id}

              </span>

              <h2 id="kre-modal-title">

                {selectedProperty.title}

              </h2>

              <div className="kre-modal-location">

                📍 {selectedProperty.location}, Tamil Nadu

              </div>

              <div className="kre-modal-specifications">

                <div>

                  <span>Property Type</span>

                  <strong>

                    {selectedProperty.category}

                  </strong>

                </div>

                <div>

                  <span>Property Area</span>

                  <strong>{selectedProperty.area}</strong>

                </div>

                {selectedProperty.bedrooms !== null && (

                  <div>

                    <span>Bedrooms</span>

                    <strong>

                      {selectedProperty.bedrooms}

                    </strong>

                  </div>

                )}

                {selectedProperty.bathrooms !== null && (

                  <div>

                    <span>Bathrooms</span>

                    <strong>

                      {selectedProperty.bathrooms}

                    </strong>

                  </div>

                )}

              </div>

              <p className="kre-modal-description">

                {selectedProperty.description}

              </p>

              <h3>Property Features</h3>

              <div className="kre-feature-list">

                {selectedProperty.features.map((feature) => (

                  <div key={feature}>

                    <span>✓</span>

                    {feature}

                  </div>

                ))}

              </div>

              <div className="kre-modal-price">

                <span>PROPERTY PRICE</span>

                <strong>{selectedProperty.price}</strong>

              </div>

              <button
                type="button"
                className="kre-primary-button kre-modal-book"
                onClick={() =>
                  bookSiteVisit(selectedProperty)
                }
              >

                Request a Site Visit

                <span>↗</span>

              </button>

              <p className="kre-note">

                Illustrative property information.
                Actual availability and specifications
                must be confirmed.

              </p>

            </div>

          </div>

        </div>

      )}

    </main>

  );

};