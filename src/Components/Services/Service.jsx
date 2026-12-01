import React from "react";
import { Link } from "react-router-dom";
import "./Service.css";

export const Service = () => {
  const services = [
    {
      id: "01",
      category: "PROPERTY SOLUTIONS",
      title: "Real Estate",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      description:
        "Discover property opportunities that match your lifestyle, budget and future goals.",
      path: "/real-estate"
    },
    {
      id: "02",
      category: "DREAM HOMES",
      title: "Residential Construction",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
      description:
        "Build your dream home with thoughtful planning, modern designs and quality workmanship.",
      path: "/services/residential-construction"
    },
    {
      id: "03",
      category: "BUSINESS SPACES",
      title: "Commercial Construction",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      description:
        "Create functional and modern commercial spaces tailored to your business requirements.",
      path: "/services/commercial-construction"
    },
    {
      id: "04",
      category: "ELEGANT INTERIORS",
      title: "Interior Design & Estimation",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      description:
        "Transform your spaces with elegant interiors, creative designs and detailed cost estimates.",
      path: "/services/interior-design"
    }
  ];

  return (
    <section className="kts-services">

      <div className="kts-services-container">

        {/* SECTION HEADING */}

        <div className="kts-services-heading">

          <div className="kts-services-intro">

            <span className="kts-services-label">
              <span></span>
              OUR EXPERTISE
            </span>

            <h2>
              Designed to Inspire.
              <br />
              <span>Built to Last.</span>
            </h2>

          </div>

          <p>
            From finding the perfect property to creating
            exceptional spaces, discover complete construction
            and real estate solutions with KTS Construction.
          </p>

        </div>

        {/* EXPANDING SERVICE CARDS */}

        <div className="kts-services-grid">

          {services.map((service) => (

            <Link
              to={service.path}
              key={service.id}
              className="kts-service-card"
              aria-label={`Explore ${service.title}`}
            >

              {/* BACKGROUND IMAGE */}

              <img
                src={service.image}
                alt=""
                className="kts-service-bg"
                loading="lazy"
              />

              {/* GRADIENT OVERLAY */}

              <div className="kts-service-overlay"></div>

              {/* TOP NUMBER */}

              <div className="kts-service-top">

                <span className="kts-service-number">
                  {service.id}
                </span>

                <span className="kts-service-arrow">
                  ↗
                </span>

              </div>

              {/* BOTTOM CONTENT */}

              <div className="kts-service-content">

                <span className="kts-service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <div className="kts-service-details">

                  <p>{service.description}</p>

                  <span className="kts-service-explore">
                    Explore Service
                    <span>→</span>
                  </span>

                </div>

              </div>

              {/* BOTTOM ANIMATED LINE */}

              <div className="kts-service-line"></div>

            </Link>

          ))}

        </div>

        {/* VIEW ALL SERVICES */}

        <div className="kts-services-footer">

          <span>
            From Planning to Interior, All Under One Roof.
          </span>

          <Link
            to="/services"
            className="kts-view-all-button"
          >
            Explore All Services
            <span>↗</span>
          </Link>

        </div>

      </div>

    </section>
  );
};