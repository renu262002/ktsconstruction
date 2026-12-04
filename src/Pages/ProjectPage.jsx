import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Pages/CSS/ProjectPage.css";

export const ProjectPage = () => {

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // =========================================
  // PROJECT CATEGORIES
  // =========================================

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Interior",
    "Architectural",
    "Renovation",
    "Real Estate"
  ];

  // =========================================
  // PROJECT DATA - SAMPLE PORTFOLIO
  // =========================================

  const projects = [
    {
      id: "01",
      title: "Contemporary Villa",
      category: "Residential",
      type: "Individual Villa",
      location: "Tenkasi",
      size: "large",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      description:
        "A contemporary residential concept combining spacious layouts, modern architecture and comfortable living.",
      highlights: [
        "Contemporary Architecture",
        "Functional Space Planning",
        "Natural Lighting",
        "Elegant Exterior Design"
      ]
    },
    {
      id: "02",
      title: "Modern Business Centre",
      category: "Commercial",
      type: "Commercial Building",
      location: "Coimbatore",
      size: "normal",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      description:
        "A modern commercial building concept designed around professional functionality and architectural appeal.",
      highlights: [
        "Commercial Space Planning",
        "Modern Building Facade",
        "Functional Layout",
        "Professional Environment"
      ]
    },
    {
      id: "03",
      title: "Elegant Living Spaces",
      category: "Interior",
      type: "Residential Interior",
      location: "Tenkasi",
      size: "normal",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      description:
        "An elegant interior design concept that brings together comfort, refined materials and thoughtful furniture arrangements.",
      highlights: [
        "Modern Interior Design",
        "Furniture Planning",
        "Ambient Lighting",
        "Premium Finishing Concepts"
      ]
    },
    {
      id: "04",
      title: "Architectural Vision",
      category: "Architectural",
      type: "Architectural Planning",
      location: "Coimbatore",
      size: "wide",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
      description:
        "An architectural planning concept focused on building visualization, functional floor plans and thoughtful design development.",
      highlights: [
        "2D Floor Planning",
        "Architectural Concepts",
        "Design Development",
        "Building Visualization"
      ]
    },
    {
      id: "05",
      title: "Reimagined Spaces",
      category: "Renovation",
      type: "Building Renovation",
      location: "Tenkasi",
      size: "normal",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
      description:
        "A renovation concept exploring improved functionality, updated finishes and modern construction solutions for existing spaces.",
      highlights: [
        "Building Improvements",
        "Space Optimization",
        "Interior Upgrades",
        "Modern Finishing"
      ]
    },
    {
      id: "06",
      title: "Exceptional Property Spaces",
      category: "Real Estate",
      type: "Property Development",
      location: "Coimbatore",
      size: "normal",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
      description:
        "A property development concept focused on attractive residential environments and practical property requirements.",
      highlights: [
        "Property Planning",
        "Residential Spaces",
        "Functional Development",
        "Architectural Appeal"
      ]
    },
    {
      id: "07",
      title: "Luxury Residential Concept",
      category: "Residential",
      type: "Premium Residence",
      location: "Tenkasi",
      size: "normal",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
      description:
        "A premium residential concept balancing modern aesthetics, natural materials and comfortable everyday living.",
      highlights: [
        "Premium Residential Design",
        "Modern Architecture",
        "Thoughtful Material Selection",
        "Comfortable Living Spaces"
      ]
    }
  ];

  // =========================================
  // FEATURED PROJECT
  // =========================================

  const featuredProject = projects[0];

  // =========================================
  // FILTER PROJECTS
  // =========================================

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // =========================================
  // PROJECT POPUP CONTROL
  // =========================================

  useEffect(() => {

    if (!selectedProject) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {

      if (event.key === "Escape") {
        setSelectedProject(null);
      }

    };

    window.addEventListener("keydown", handleEscape);

    return () => {

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, [selectedProject]);

  return (

    <main className="kts-project-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="kpp-hero">

        <img
          className="kpp-hero-image"
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=85"
          alt="Contemporary architectural design"
        />

        <div className="kpp-hero-overlay"></div>

        <div className="kpp-hero-content">

          <div className="kpp-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <span>Projects</span>

          </div>

          <div className="kpp-label">

            <span></span>

            OUR PORTFOLIO

            <span></span>

          </div>

          <h1>

            Architecture In Motion.

            <br />

            <span>
              Vision Into Reality.
            </span>

          </h1>

          <p>

            Explore architectural concepts, construction
            possibilities and inspiring spaces that
            reflect thoughtful planning and creative design.

          </p>

          <a
            href="#kpp-portfolio"
            className="kpp-primary-button"
          >

            Discover Our Portfolio

            <span>↓</span>

          </a>

        </div>

        <div className="kpp-hero-bottom">

          <span>KTS CONSTRUCTION</span>

          <span>DESIGN · BUILD · TRANSFORM</span>

          <span>TENKASI | COIMBATORE</span>

        </div>

      </section>

      {/* =====================================
          FEATURED PROJECT
      ===================================== */}

      <section className="kpp-featured">

        <div className="kpp-container">

          <div className="kpp-featured-heading">

            <div>

              <div className="kpp-label">

                <span></span>

                PROJECT SPOTLIGHT

              </div>

              <h2>

                A Closer Look At

                <br />

                <span>Architectural Excellence.</span>

              </h2>

            </div>

            <p>

              Discover the possibilities of modern
              architecture through our featured
              design concept.

            </p>

          </div>

          <div className="kpp-featured-visual">

            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              loading="lazy"
            />

            <div className="kpp-featured-overlay"></div>

            <div className="kpp-featured-tag">

              FEATURED CONCEPT

            </div>

            <div className="kpp-featured-content">

              <span className="kpp-featured-category">

                {featuredProject.category}

              </span>

              <h3>{featuredProject.title}</h3>

              <p>{featuredProject.description}</p>

              <div className="kpp-featured-info">

                <div>

                  <span>PROJECT TYPE</span>

                  <strong>
                    {featuredProject.type}
                  </strong>

                </div>

                <div>

                  <span>ILLUSTRATIVE LOCATION</span>

                  <strong>
                    {featuredProject.location}
                  </strong>

                </div>

              </div>

              <button
                type="button"
                className="kpp-primary-button"
                onClick={() =>
                  setSelectedProject(featuredProject)
                }
              >

                View Project Details

                <span>↗</span>

              </button>

            </div>

            <div className="kpp-featured-number">

              01

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          PROJECT PORTFOLIO
      ===================================== */}

      <section
        className="kpp-portfolio"
        id="kpp-portfolio"
      >

        <div className="kpp-container">

          <div className="kpp-portfolio-heading">

            <div className="kpp-label">

              <span></span>

              EXPLORE OUR GALLERY

              <span></span>

            </div>

            <h2>

              Different Spaces.

              <br />

              <span>Distinctive Possibilities.</span>

            </h2>

            <p>

              Browse our portfolio concepts across
              residential, commercial, interior and
              architectural categories.

            </p>

          </div>

          {/* PROJECT FILTER BUTTONS */}

          <div className="kpp-filter-wrapper">

            <div
              className="kpp-filters"
              aria-label="Filter projects"
            >

              {categories.map((category) => (

                <button
                  type="button"
                  key={category}
                  className={`kpp-filter-button ${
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

            <div className="kpp-project-count">

              Showing

              <strong>

                {String(
                  filteredProjects.length
                ).padStart(2, "0")}

              </strong>

              Projects

            </div>

          </div>

          {/* PROJECT GALLERY */}

          <div
            className={`kpp-gallery ${
              activeCategory !== "All"
                ? "filtered"
                : ""
            }`}
            key={activeCategory}
          >

            {filteredProjects.map((project, index) => (

              <article
                className={`kpp-project-card ${project.size}`}
                key={project.id}
                style={{
                  "--project-delay": `${index * 0.08}s`
                }}
              >

                <img
                  className="kpp-project-image"
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="kpp-project-overlay"></div>

                <div className="kpp-project-top">

                  <span className="kpp-project-id">

                    {project.id}

                  </span>

                  <button
                    type="button"
                    className="kpp-expand-button"
                    aria-label={`View ${project.title}`}
                    onClick={() =>
                      setSelectedProject(project)
                    }
                  >

                    ↗

                  </button>

                </div>

                <div className="kpp-project-content">

                  <span className="kpp-project-category">

                    {project.category}

                  </span>

                  <h3>{project.title}</h3>

                  <div className="kpp-project-type">

                    {project.type}

                  </div>

                  <p>{project.description}</p>

                  <button
                    type="button"
                    className="kpp-project-link"
                    onClick={() =>
                      setSelectedProject(project)
                    }
                  >

                    Explore Project

                    <span>↗</span>

                  </button>

                </div>

                <div className="kpp-project-line"></div>

              </article>

            ))}

          </div>

          <div className="kpp-gallery-note">

            Portfolio images and project concepts
            are illustrative references.

          </div>

        </div>

      </section>

      {/* =====================================
          ARCHITECTURAL STATEMENT
      ===================================== */}

      <section className="kpp-statement">

        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
          alt=""
          loading="lazy"
        />

        <div className="kpp-statement-overlay"></div>

        <div className="kpp-statement-content">

          <div className="kpp-label">

            <span></span>

            OUR DESIGN PERSPECTIVE

            <span></span>

          </div>

          <h2>

            Every Structure Has A Story.

            <br />

            <span>
              Every Space Has A Purpose.
            </span>

          </h2>

          <p>

            Thoughtful architecture brings together
            creativity, functionality and the
            aspirations of the people who use it.

          </p>

          <div className="kpp-statement-line"></div>

          <span className="kpp-statement-brand">

            KTS CONSTRUCTION

          </span>

        </div>

      </section>

      {/* =====================================
          FINAL CONTACT SECTION
      ===================================== */}

      <section className="kpp-final-cta">

        <div className="kpp-container">

          <div className="kpp-cta-grid">

            <div className="kpp-cta-content">

              <div className="kpp-label">

                <span></span>

                YOUR NEXT PROJECT

              </div>

              <h2>

                Inspired By What You See?

                <br />

                <span>Let's Build Something Together.</span>

              </h2>

              <p>

                Share your ideas and requirements
                with KTS Construction. Discover
                construction and design solutions
                for your next project.

              </p>

            </div>

            <div className="kpp-cta-actions">

              <Link
                to="/contact"
                className="kpp-primary-button"
              >

                Discuss Your Project

                <span>↗</span>

              </Link>

              <Link
                to="/calculator"
                className="kpp-outline-button"
              >

                Estimate Construction Cost

                <span>↗</span>

              </Link>

              <div className="kpp-contact">

                <a href="tel:+919994493053">
                  99944 93053
                </a>

                <span>|</span>

                <a href="tel:+916383263524">
                  63832 63524
                </a>

              </div>

              <div className="kpp-location">

                TENKASI · COIMBATORE

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          PROJECT DETAILS POPUP
      ===================================== */}

      {selectedProject && (

        <div
          className="kpp-modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="kpp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kpp-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
            onKeyDown={(event) => {

              // KEEP KEYBOARD FOCUS INSIDE POPUP

              if (event.key !== "Tab") return;

              const focusable =
                event.currentTarget.querySelectorAll(
                  'a[href], button:not([disabled])'
                );

              const first = focusable[0];

              const last =
                focusable[focusable.length - 1];

              if (
                event.shiftKey &&
                document.activeElement === first
              ) {

                event.preventDefault();

                last.focus();

              } else if (
                !event.shiftKey &&
                document.activeElement === last
              ) {

                event.preventDefault();

                first.focus();

              }

            }}
          >

            <button
              type="button"
              className="kpp-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              ref={(element) => {
                if (element) element.focus();
              }}
            >

              ×

            </button>

            <div className="kpp-modal-image">

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
              />

              <a
                className="kpp-full-image-link"
                href={selectedProject.image}
                target="_blank"
                rel="noopener noreferrer"
              >

                View Full Image ↗

              </a>

            </div>

            <div className="kpp-modal-content">

              <div className="kpp-label">

                <span></span>

                {selectedProject.category}

              </div>

              <h2 id="kpp-modal-title">

                {selectedProject.title}

              </h2>

              <div className="kpp-modal-info">

                <div>

                  <span>PROJECT TYPE</span>

                  <strong>
                    {selectedProject.type}
                  </strong>

                </div>

                <div>

                  <span>ILLUSTRATIVE LOCATION</span>

                  <strong>
                    {selectedProject.location}
                  </strong>

                </div>

              </div>

              <p>{selectedProject.description}</p>

              <h3>Project Highlights</h3>

              <div className="kpp-modal-highlights">

                {selectedProject.highlights.map(
                  (highlight) => (

                    <div key={highlight}>

                      <span>✓</span>

                      {highlight}

                    </div>

                  )
                )}

              </div>

              <p className="kpp-modal-note">

                Illustrative project concept.

              </p>

              <Link
                to="/contact"
                className="kpp-primary-button"
                onClick={() => setSelectedProject(null)}
              >

                Enquire About Similar Designs

                <span>↗</span>

              </Link>

            </div>

          </div>

        </div>

      )}

    </main>

  );

};