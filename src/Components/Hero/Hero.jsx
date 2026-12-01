import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

export const Hero = () => {

  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85",
      subtitle: "WELCOME TO KTS CONSTRUCTION",
      title: "Building Dreams. Creating Landmarks.",
      description:
        "From planning to interior, we bring your dream spaces to life with quality construction and innovative designs.",
      button: "Explore Our Services",
      path: "/services"
    },
    {
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85",
      subtitle: "QUALITY CONSTRUCTION",
      title: "Your Vision. Our Expertise.",
      description:
        "Transform your ideas into reality with residential and commercial construction solutions tailored to your requirements.",
      button: "View Our Projects",
      path: "/projects"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85",
      subtitle: "REAL ESTATE SOLUTIONS",
      title: "Find Your Space. Build Your Future.",
      description:
        "Discover property and investment opportunities with KTS Construction in Tenkasi and Coimbatore.",
      button: "Explore Real Estate",
      path: "/real-estate"
    }
  ];

  // Automatic Carousel

  useEffect(() => {

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        (prev + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(interval);

  }, [slides.length]);

  // Next Slide

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      (prev + 1) % slides.length
    );
  };

  // Previous Slide

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (

    <section
      className="kts-hero"
      aria-label="KTS Construction featured services"
    >

      {/* CAROUSEL SLIDES */}

      {slides.map((slide, index) => (

        <div
          key={index}
          className={`kts-hero-slide ${
            index === currentSlide ? "active" : ""
          }`}
          style={{
            backgroundImage: `url("${slide.image}")`
          }}
          aria-hidden={index !== currentSlide}
        >

          {/* DARK OVERLAY */}

          <div className="kts-hero-overlay"></div>

          {/* HERO CONTENT */}

          <div className="kts-hero-content">

            <span className="kts-hero-subtitle">
              {slide.subtitle}
            </span>

            <h1>{slide.title}</h1>

            <p>{slide.description}</p>

            <div className="kts-hero-buttons">

              <Link
                to={slide.path}
                className="kts-hero-primary"
                tabIndex={index === currentSlide ? 0 : -1}
              >
                {slide.button}
                <span>↗</span>
              </Link>

              <Link
                to="/contact"
                className="kts-hero-secondary"
                tabIndex={index === currentSlide ? 0 : -1}
              >
                Get a Quote
                <span>→</span>
              </Link>

            </div>

          </div>

        </div>

      ))}

      {/* PREVIOUS BUTTON */}

      <button
        type="button"
        className="kts-hero-arrow kts-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#10094;
      </button>

      {/* NEXT BUTTON */}

      <button
        type="button"
        className="kts-hero-arrow kts-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;
      </button>

      {/* CAROUSEL DOTS */}

      <div className="kts-hero-dots">

        {slides.map((_, index) => (

          <button
            type="button"
            key={index}
            className={`kts-hero-dot ${
              currentSlide === index ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentSlide === index}
          />

        ))}

      </div>

      {/* SLIDE NUMBER */}

      <div className="kts-hero-count">

        <span>
          0{currentSlide + 1}
        </span>

        <div className="kts-count-line"></div>

        <span>
          0{slides.length}
        </span>

      </div>

    </section>

  );
};