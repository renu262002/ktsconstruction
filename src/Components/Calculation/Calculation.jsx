import React, { useState } from "react";
import "./Calculation.css";

// =====================================
// PRICING CONFIGURATION
// =====================================

const CIVIL_RATE = 1700;
const WHATSAPP_NUMBER = "916383263524";
const CONVERSION_FACTOR = 10.7639104167;

// Optional rates are sample prices.
// Confirm with KTS before publishing.

const basementOptions = [
  {
    id: "standard",
    name: "Standard (Assumed Included)",
    rate: 0
  },
  {
    id: "3feet",
    name: "3 Feet Basement",
    rate: 100
  },
  {
    id: "4feet",
    name: "4 Feet Basement",
    rate: 150
  }
];

const extraOptions = [
  {
    id: "cupboard",
    name: "Cupboard Slab",
    price: 25000
  },
  {
    id: "floor",
    name: "Premium Floor Design",
    price: 50000
  },
  {
    id: "ceiling",
    name: "False Ceiling",
    price: 45000
  },
  {
    id: "interior",
    name: "Interior Design",
    price: 100000
  },
  {
    id: "elevation",
    name: "3D Elevation",
    price: 15000
  }
];

// =====================================
// CURRENCY FORMAT
// =====================================

const formatPrice = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

// =====================================
// CALCULATOR COMPONENT
// =====================================

export const Calculation = () => {

  const [projectName, setProjectName] = useState("");
  const [landArea, setLandArea] = useState("");
  const [constructionArea, setConstructionArea] = useState("");
  const [unit, setUnit] = useState("sqft");

  const [basement, setBasement] = useState("standard");

  const [selectedExtras, setSelectedExtras] = useState([]);

  // =====================================
  // UNIT CONVERSION
  // =====================================

  const changeUnit = (newUnit) => {

    if (newUnit === unit) return;

    const factor =
      newUnit === "sqm"
        ? 1 / CONVERSION_FACTOR
        : CONVERSION_FACTOR;

    const convert = (value) => {
      if (value === "") return "";

      return String(
        Number((Number(value) * factor).toFixed(6))
      );
    };

    setLandArea(convert(landArea));

    setConstructionArea(
      convert(constructionArea)
    );

    setUnit(newUnit);
  };

  // =====================================
  // VALIDATION
  // =====================================

  const validArea =
    constructionArea !== "" &&
    Number.isFinite(Number(constructionArea)) &&
    Number(constructionArea) > 0;

  const validLand =
    landArea === "" ||
    (
      Number.isFinite(Number(landArea)) &&
      Number(landArea) > 0
    );

  const validInput = validArea && validLand;

  // =====================================
  // CALCULATE CONSTRUCTION AREA
  // =====================================

  const areaInSqft = validInput
    ? Number(constructionArea) *
      (unit === "sqm" ? CONVERSION_FACTOR : 1)
    : 0;

  // =====================================
  // CIVIL STRUCTURE COST
  // =====================================

  const civilCost = areaInSqft * CIVIL_RATE;

  // =====================================
  // BASEMENT COST
  // =====================================

  const selectedBasement =
    basementOptions.find(
      (item) => item.id === basement
    ) || basementOptions[0];

  const basementCost =
    areaInSqft * selectedBasement.rate;

  // =====================================
  // ADDITIONAL SERVICE COST
  // =====================================

  const activeExtras = extraOptions.filter(
    (item) => selectedExtras.includes(item.id)
  );

  const additionalCost = validInput
    ? activeExtras.reduce(
        (total, item) => total + item.price,
        0
      )
    : 0;

  // =====================================
  // TOTAL COST
  // =====================================

  const totalCost =
    civilCost +
    basementCost +
    additionalCost;

  const canSubmit =
    validInput && Number.isFinite(totalCost);

  // =====================================
  // SELECT / REMOVE EXTRA SERVICES
  // =====================================

  const toggleExtra = (id) => {

    setSelectedExtras((previous) =>

      previous.includes(id)
        ? previous.filter(
            (item) => item !== id
          )
        : [...previous, id]

    );
  };

  // =====================================
  // RESET CALCULATOR
  // =====================================

  const resetCalculator = () => {

    setProjectName("");
    setLandArea("");
    setConstructionArea("");
    setUnit("sqft");
    setBasement("standard");
    setSelectedExtras([]);

  };

  // =====================================
  // WHATSAPP ENQUIRY
  // =====================================

  const sendWhatsApp = (event) => {

    event.preventDefault();

    if (!canSubmit) return;

    const unitLabel =
      unit === "sqft" ? "sq. ft." : "m²";

    const message = `
KTS CONSTRUCTION - ESTIMATION ENQUIRY

Project Name: ${projectName.trim() || "Not specified"}

Available Land:
${landArea ? `${landArea} ${unitLabel}` : "Not specified"}

Construction Area:
${areaInSqft.toFixed(2)} sq. ft.

Civil Structure:
${formatPrice(civilCost)}

Basement:
${selectedBasement.name}

Basement Cost:
${formatPrice(basementCost)}

Additional Requirements:
${
  activeExtras.length > 0
    ? activeExtras
        .map(
          (item) =>
            `${item.name} - ${formatPrice(item.price)}`
        )
        .join("\n")
    : "None"
}

Total Estimated Cost:
${formatPrice(totalCost)}

Please confirm the final quotation.
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}` +
      `?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (

    <section className="kts-calculation">

      <div className="kts-calc-container">

        {/* SECTION HEADING */}

        <div className="kts-calc-heading">

          <div className="kts-calc-label">
            <span></span>
            PLAN YOUR DREAM HOME
            <span></span>
          </div>

          <h2>
            Construction Cost
            <span> Estimator.</span>
          </h2>

          <p>
            Plan smarter, build better. Calculate your
            estimated construction budget based on your
            space, preferences and additional requirements.
          </p>

        </div>

        <form
          className="kts-calc-layout"
          onSubmit={sendWhatsApp}
        >

          {/* LEFT SIDE - CALCULATOR FORM */}

          <div className="kts-calc-form">

            {/* PROJECT DETAILS */}

            <div className="kts-calc-section-title">
              <span>01</span>
              <h3>Project Details</h3>
            </div>

            <div className="kts-calc-fields">

              <div className="kts-calc-field full">

                <label htmlFor="kts-project">
                  House / Project Name
                </label>

                <input
                  id="kts-project"
                  type="text"
                  placeholder="Enter your project name"
                  maxLength={120}
                  value={projectName}
                  onChange={(e) =>
                    setProjectName(e.target.value)
                  }
                />

              </div>

              {/* MEASUREMENT UNIT */}

              <div className="kts-calc-field full">

                <label>
                  Measurement Unit
                </label>

                <div className="kts-unit-buttons">

                  <button
                    type="button"
                    className={
                      unit === "sqft" ? "active" : ""
                    }
                    aria-pressed={unit === "sqft"}
                    onClick={() => changeUnit("sqft")}
                  >
                    Square Feet (sq. ft.)
                  </button>

                  <button
                    type="button"
                    className={
                      unit === "sqm" ? "active" : ""
                    }
                    aria-pressed={unit === "sqm"}
                    onClick={() => changeUnit("sqm")}
                  >
                    Square Meter (m²)
                  </button>

                </div>

              </div>

              {/* LAND AREA */}

              <div className="kts-calc-field">

                <label htmlFor="kts-land">
                  Available Land Area
                </label>

                <div className="kts-calc-input-wrapper">

                  <input
                    id="kts-land"
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="1500"
                    value={landArea}
                    onChange={(e) =>
                      setLandArea(e.target.value)
                    }
                  />

                  <span>
                    {unit === "sqft" ? "sq. ft." : "m²"}
                  </span>

                </div>

              </div>

              {/* CONSTRUCTION AREA */}

              <div className="kts-calc-field">

                <label htmlFor="kts-area">
                  Total Construction Area *
                </label>

                <div className="kts-calc-input-wrapper">

                  <input
                    id="kts-area"
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="1000"
                    required
                    value={constructionArea}
                    onChange={(e) =>
                      setConstructionArea(e.target.value)
                    }
                  />

                  <span>
                    {unit === "sqft" ? "sq. ft." : "m²"}
                  </span>

                </div>

              </div>

            </div>

            <p className="kts-calc-help">
              Enter the total built-up area across all
              floors. Land area is recorded for reference.
            </p>

            {/* CIVIL STRUCTURE BASE RATE */}

            <div className="kts-civil-package">

              <div className="kts-civil-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 10 9-7 9 7v11H3Z" />
                  <path d="M9 21v-8h6v8" />
                </svg>

              </div>

              <div className="kts-civil-content">

                <h4>Civil Structure Package</h4>

                <p>Base Construction Rate</p>

              </div>

              <div className="kts-civil-price">

                <strong>
                  {formatPrice(CIVIL_RATE)}
                </strong>

                <span>/ sq. ft.</span>

              </div>

            </div>

            {/* BASEMENT SECTION */}

            <div className="kts-calc-section-title">
              <span>02</span>
              <h3>Basement Height</h3>
            </div>

            <div className="kts-basement-options">

              {basementOptions.map((item) => (

                <label
                  key={item.id}
                  className={`kts-calc-option ${
                    basement === item.id
                      ? "selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="basement"
                    checked={basement === item.id}
                    onChange={() =>
                      setBasement(item.id)
                    }
                  />

                  <span className="kts-option-name">
                    {item.name}
                  </span>

                  <strong>
                    {item.rate === 0
                      ? "Included*"
                      : `+${formatPrice(item.rate)}/sq. ft.`}
                  </strong>

                </label>

              ))}

            </div>

            <p className="kts-calc-help">
              *Standard basement inclusion is assumed.
              Upgrade costs are calculated on total
              built-up area in this estimate.
            </p>

            {/* ADDITIONAL REQUIREMENTS */}

            <div className="kts-calc-section-title">
              <span>03</span>
              <h3>Additional Requirements</h3>
            </div>

            <p className="kts-calc-help">
              Select your preferred upgrades.
              Additional prices are illustrative.
            </p>

            <div className="kts-extra-options">

              {extraOptions.map((item) => (

                <label
                  key={item.id}
                  className={`kts-calc-option ${
                    selectedExtras.includes(item.id)
                      ? "selected"
                      : ""
                  }`}
                >

                  <input
                    type="checkbox"
                    checked={
                      selectedExtras.includes(item.id)
                    }
                    onChange={() =>
                      toggleExtra(item.id)
                    }
                  />

                  <span className="kts-option-name">
                    {item.name}
                  </span>

                  <strong>
                    +{formatPrice(item.price)}
                  </strong>

                </label>

              ))}

            </div>

            {(
              (constructionArea !== "" && !validArea) ||
              !validLand
            ) && (

              <p
                className="kts-calc-error"
                role="alert"
              >
                Please enter a valid positive area.
              </p>

            )}

          </div>

          {/* RIGHT SIDE - ESTIMATION SUMMARY */}

          <aside className="kts-calc-summary">

            <div className="kts-summary-heading">

              <div className="kts-summary-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="5"
                    y="2"
                    width="14"
                    height="20"
                    rx="2"
                  />
                  <path d="M8 6h8M8 10h1m3 0h1m3 0h1M8 14h1m3 0h1m3 0h1M8 18h1m3 0h1m3 0h1" />
                </svg>

              </div>

              <div>
                <span>LIVE ESTIMATION</span>
                <h3>Your Cost Estimate</h3>
              </div>

            </div>

            {projectName.trim() && (

              <div className="kts-summary-project">
                Project: {projectName}
              </div>

            )}

            <div className="kts-summary-breakdown">

              <div className="kts-summary-row">
                <span>Construction Area</span>

                <strong>
                  {areaInSqft.toLocaleString("en-IN", {
                    maximumFractionDigits: 2
                  })} sq. ft.
                </strong>
              </div>

              <div className="kts-summary-row">
                <span>Civil Structure</span>
                <strong>
                  {formatPrice(civilCost)}
                </strong>
              </div>

              <div className="kts-summary-row">
                <span>Basement Upgrade</span>
                <strong>
                  {formatPrice(basementCost)}
                </strong>
              </div>

              {activeExtras.map((item) => (

                <div
                  className="kts-summary-row"
                  key={item.id}
                >

                  <span>{item.name}</span>

                  <strong>
                    {formatPrice(
                      validInput ? item.price : 0
                    )}
                  </strong>

                </div>

              ))}

              <div className="kts-summary-row addons">

                <span>Total Add-ons</span>

                <strong>
                  {formatPrice(
                    basementCost + additionalCost
                  )}
                </strong>

              </div>

            </div>

            {/* TOTAL ESTIMATION */}

            <div
              className="kts-calc-total"
              aria-live="polite"
            >

              <span>
                TOTAL ESTIMATED COST
              </span>

              <h2>
                {formatPrice(
                  Number.isFinite(totalCost)
                    ? totalCost
                    : 0
                )}
              </h2>

              <p>
                Estimated construction budget
              </p>

            </div>

            {/* WHATSAPP BUTTON */}

            <button
              type="submit"
              className="kts-calc-whatsapp"
              disabled={!canSubmit}
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" />
              </svg>

              Get Detailed Quote

              <span>↗</span>

            </button>

            {/* RESET BUTTON */}

            <button
              type="button"
              className="kts-calc-reset"
              onClick={resetCalculator}
            >
              ↻ Reset Calculator
            </button>

            {/* CONTACT DETAILS */}

            <div className="kts-calc-contact">

              <p>

                <a href="tel:+919994493053">
                  99944 93053
                </a>

                {" | "}

                <a href="tel:+916383263524">
                  63832 63524
                </a>

              </p>

              <p>Tenkasi | Coimbatore</p>

            </div>

            {/* DISCLAIMER */}

            <div className="kts-calc-disclaimer">

              <strong>Important Note</strong>

              <p>
                This is an indicative estimate only.
                Optional rates are illustrative until
                confirmed by KTS Construction.
                Land purchase, taxes, approvals and
                items outside the agreed scope are
                not separately calculated.
                Final pricing is subject to site
                inspection and project specifications.
              </p>

            </div>

          </aside>

        </form>

      </div>

    </section>

  );
};