import React from "react";
import "./WhyChooseus.css";

export const WhyChooseus = () => {

  const features = [
    {
      id: "01",
      icon: "shield",
      title: "Quality Construction",
      description:
        "We focus on durable materials, skilled workmanship and attention to detail in every project."
    },
    {
      id: "02",
      icon: "wallet",
      title: "Transparent Pricing",
      description:
        "Clear cost estimates and thoughtful budget planning help you make confident construction decisions."
    },
    {
      id: "03",
      icon: "clock",
      title: "Timely Execution",
      description:
        "Structured planning and efficient project management help keep your construction journey on track."
    },
    {
      id: "04",
      icon: "design",
      title: "Innovative Designs",
      description:
        "We combine modern architecture and creative ideas to develop functional and beautiful spaces."
    },
    {
      id: "05",
      icon: "building",
      title: "Complete Solutions",
      description:
        "From property selection to construction and interior finishing, everything under one roof."
    },
    {
      id: "06",
      icon: "users",
      title: "Customer Commitment",
      description:
        "Your vision, requirements and satisfaction remain our priorities throughout the construction journey."
    }
  ];

  const icons = {
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 8V5l14-3v3" />
        <path d="M21 11h-6v5h6" />
        <path d="M17 13.5h.01" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l4 2" />
      </>
    ),
    design: (
      <>
        <path d="m3 21 7-2 11-11-5-5L5 14l-2 7Z" />
        <path d="m13 6 5 5" />
        <path d="m5 14 5 5" />
      </>
    ),
    building: (
      <>
        <rect x="4" y="3" width="16" height="19" rx="1" />
        <path d="M9 22v-5h6v5M8 7h2m4 0h2M8 11h2m4 0h2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-4a6 6 0 0 1 12 0v4" />
        <path d="M17 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5v3" />
      </>
    )
  };

  return (

    <section className="kts-why">

      <div className="kts-why-container">

        {/* SECTION HEADING */}

        <div className="kts-why-heading">

          <div className="kts-why-label">
            <span></span>
            THE KTS ADVANTAGE
            <span></span>
          </div>

          <h2>
            Why Choose
            <span> KTS Construction?</span>
          </h2>

          <p>
            More than building structures, we focus on
            building trust, delivering quality and creating
            spaces that reflect your dreams.
          </p>

        </div>

        {/* MAIN CONTENT */}

        <div className="kts-why-layout">

          {/* LEFT SIDE IMAGE */}

          <div className="kts-why-image">

            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85"
              alt="Construction professionals working at a building site"
              loading="lazy"
            />

            <div className="kts-why-overlay"></div>

            <div className="kts-why-image-content">

              <span>BUILT WITH PURPOSE</span>

              <h3>
                Strong Foundations.
                <br />
                Stronger Relationships.
              </h3>

              <p>
                From planning to interior,
                all under one roof.
              </p>

            </div>

            <div className="kts-why-image-border"></div>

          </div>

          {/* RIGHT SIDE FEATURES */}

          <div className="kts-why-grid">

            {features.map((feature) => (

              <article
                className="kts-why-card"
                key={feature.id}
              >

                <div className="kts-why-card-top">

                  <div className="kts-why-icon">

                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {icons[feature.icon]}
                    </svg>

                  </div>

                  <span className="kts-why-number">
                    {feature.id}
                  </span>

                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="kts-why-card-line"></div>

              </article>

            ))}

          </div>

        </div>

        {/* BOTTOM HIGHLIGHTS */}

        <div className="kts-why-highlights">

          <div className="kts-why-highlight">
            <h3>07</h3>
            <p>Professional Services</p>
          </div>

          <div className="kts-why-highlight">
            <h3>02</h3>
            <p>Service Locations</p>
          </div>

          <div className="kts-why-highlight">
            <h3>360°</h3>
            <p>Building Solutions</p>
          </div>

          <div className="kts-why-highlight">
            <h3>01</h3>
            <p>Commitment to Quality</p>
          </div>

        </div>

      </div>

    </section>

  );
};