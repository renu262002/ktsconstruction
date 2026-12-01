import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./OurWorks.css";

export const OurWorks = () => {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Interior",
    "Real Estate"
  ];

  // PROJECT DATA
  // Replace sample images and titles
  // with actual KTS Construction projects.

  const projects = [
    {
      id: "01",
      title: "Contemporary Dream Home",
      category: "Residential",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      description:
        "Modern residential architecture designed for comfortable living.",
      size: "large"
    },
    {
      id: "02",
      title: "Modern Business Spaces",
      category: "Commercial",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
      description:
        "Functional architecture for modern business requirements.",
      size: "normal"
    },
    {
      id: "03",
      title: "Elegant Living Spaces",
      category: "Interior",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      description:
        "Thoughtfully designed interiors that combine elegance and comfort.",
      size: "normal"
    },
    {
      id: "04",
      title: "Exceptional Property Spaces",
      category: "Real Estate",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85",
      description:
        "Property opportunities designed around your future aspirations.",
      size: "wide"
    }
  ];

  // FILTER PROJECTS

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  return (

    <section className="kts-works">

      <div className="kts-works-container">

        {/* SECTION HEADING */}

        <div className="kts-works-heading">

          <div className="kts-works-intro">

            <div className="kts-works-label">
              <span></span>
              OUR PORTFOLIO
            </div>

            <h2>
              Turning Visions
              <br />
              <span>Into Reality.</span>
            </h2>

          </div>

          <p>
            Explore architectural concepts and spaces
            designed with purpose, creativity and attention
            to every detail.
          </p>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="kts-works-filters">

          {categories.map((category) => (

            <button
              type="button"
              key={category}
              className={`kts-filter-button ${
                activeCategory === category
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveCategory(category)
              }
              aria-pressed={
                activeCategory === category
              }
            >

              {category}

            </button>

          ))}

        </div>

        {/* PROJECT GALLERY */}

        <div
          className={`kts-works-grid ${
            activeCategory !== "All"
              ? "filtered"
              : ""
          }`}
          key={activeCategory}
        >

          {filteredProjects.map((project, index) => (

            <Link
              to="/projects"
              key={project.id}
              className={`kts-work-card ${project.size}`}
              style={{
                "--delay": `${index * 100}ms`
              }}
              aria-label={`Explore ${project.title}`}
            >

              {/* PROJECT IMAGE */}

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              {/* IMAGE OVERLAY */}

              <div className="kts-work-overlay"></div>

              {/* PROJECT NUMBER */}

              <span className="kts-work-number">
                {project.id}
              </span>

              {/* PROJECT DETAILS */}

              <div className="kts-work-content">

                <div className="kts-work-details">

                  <span className="kts-work-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                </div>

                <div
                  className="kts-work-arrow"
                  aria-hidden="true"
                >
                  ↗
                </div>

              </div>

              {/* ANIMATED BORDER */}

              <div className="kts-work-line"></div>

            </Link>

          ))}

        </div>

        {/* VIEW ALL PROJECTS */}

        <div className="kts-works-footer">

          <p>
            Explore our construction and design concepts.
          </p>

          <Link
            to="/projects"
            className="kts-works-button"
          >
            View All Projects
            <span>↗</span>
          </Link>

        </div>

      </div>

    </section>

  );
};