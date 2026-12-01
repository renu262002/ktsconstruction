import React, { useState, useEffect } from "react";
import "./Review.css";

export const Review = () => {

  const reviews = [
    {
      id: 1,
      name: "Customer Name 1",
      location: "Tenkasi",
      service: "Residential Construction",
      rating: 5,
      initials: "C1",
      review:
        "Sample review: The team understood our requirements and provided thoughtful designs for our dream home. We appreciated their attention to detail."
    },
    {
      id: 2,
      name: "Customer Name 2",
      location: "Coimbatore",
      service: "Interior Design",
      rating: 5,
      initials: "C2",
      review:
        "Sample review: The interior design perfectly matched our preferences. The team focused on creating a beautiful and functional living space."
    },
    {
      id: 3,
      name: "Customer Name 3",
      location: "Tenkasi",
      service: "Real Estate",
      rating: 5,
      initials: "C3",
      review:
        "Sample review: We received helpful guidance throughout our property search. The process was clear, convenient and easy to understand."
    },
    {
      id: 4,
      name: "Customer Name 4",
      location: "Coimbatore",
      service: "Commercial Construction",
      rating: 5,
      initials: "C4",
      review:
        "Sample review: The team provided practical construction solutions based on our business requirements and helped us plan our commercial space."
    }
  ];

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // AUTOMATIC CAROUSEL

  useEffect(() => {

    if (paused) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const timer = setInterval(() => {
      setCurrent((prev) =>
        (prev + 1) % reviews.length
      );
    }, 5000);

    return () => clearInterval(timer);

  }, [paused, reviews.length]);

  // NEXT REVIEW

  const nextReview = () => {
    setCurrent((prev) =>
      (prev + 1) % reviews.length
    );
  };

  // PREVIOUS REVIEW

  const prevReview = () => {
    setCurrent((prev) =>
      (prev - 1 + reviews.length) % reviews.length
    );
  };

  const activeReview = reviews[current];

  return (

    <section
      className="kts-review"
      aria-label="Customer testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPaused(false);
        }
      }}
    >

      <div className="kts-review-container">

        {/* LEFT SIDE HEADING */}

        <div className="kts-review-intro">

          <div className="kts-review-label">
            <span></span>
            CLIENT TESTIMONIALS
          </div>

          <h2>
            Building Trust.
            <br />
            <span>Beyond Structures.</span>
          </h2>

          <p>
            Every project begins with a vision.
            Discover the experiences of customers
            who choose KTS Construction for their
            construction and real estate journey.
          </p>

          <div className="kts-review-decoration">
            “
          </div>

          {/* NAVIGATION BUTTONS */}

          <div className="kts-review-navigation">

            <button
              type="button"
              onClick={prevReview}
              aria-label="Previous review"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next review"
            >
              →
            </button>

          </div>

          {/* REVIEW COUNTER */}

          <div className="kts-review-counter">

            <span>
              {String(current + 1).padStart(2, "0")}
            </span>

            <div className="kts-review-counter-line"></div>

            <span>
              {String(reviews.length).padStart(2, "0")}
            </span>

          </div>

        </div>

        {/* RIGHT SIDE REVIEW CARD */}

        <div className="kts-review-wrapper">

          <article
            className="kts-review-card"
            key={activeReview.id}
          >

            <div className="kts-review-card-top">

              <div
                className="kts-review-stars"
                aria-label={`${activeReview.rating} out of 5 stars`}
              >
                {"★".repeat(activeReview.rating)}
                {"☆".repeat(5 - activeReview.rating)}
              </div>

              <span className="kts-review-quote">
                “
              </span>

            </div>

            {/* REVIEW TEXT */}

            <blockquote className="kts-review-text">
              {activeReview.review}
            </blockquote>

            <div className="kts-review-divider"></div>

            {/* CUSTOMER DETAILS */}

            <div className="kts-review-profile">

              <div className="kts-review-avatar">
                {activeReview.initials}
              </div>

              <div className="kts-review-person">

                <h3>{activeReview.name}</h3>

                <p>{activeReview.location}</p>

              </div>

              <div className="kts-review-service">
                {activeReview.service}
              </div>

            </div>

          </article>

          {/* CAROUSEL DOTS */}

          <div className="kts-review-dots">

            {reviews.map((review, index) => (

              <button
                type="button"
                key={review.id}
                className={
                  current === index ? "active" : ""
                }
                onClick={() => setCurrent(index)}
                aria-label={`View review ${index + 1}`}
                aria-current={current === index}
              />

            ))}

          </div>

        </div>

      </div>

    </section>

  );
};