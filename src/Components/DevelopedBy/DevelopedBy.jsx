import React from "react";
import "./DevelopedBy.css";

export const DevelopedBy = () => {

  return (

    <div className="kts-developed-by">

      <div className="kts-developed-track">

        {Array.from({ length: 2 }).map((_, group) => (

          <div
            className="kts-developed-group"
            key={group}
            aria-hidden={group !== 0}
          >

            {Array.from({ length: 6 }).map((_, index) => (

              <span
                className="kts-developed-item"
                key={index}
              >

                <span className="kts-developed-star">
                  ✦
                </span>

                <span className="kts-developed-text">
                  Developed by
                </span>

                <a
                  href="https://www.syrilinfotech.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kts-developed-brand"
                  tabIndex={
                    group === 0 && index === 0 ? 0 : -1
                  }
                >
                  Syril Info Tech
                </a>

                <span className="kts-developed-star">
                  ✦
                </span>

              </span>

            ))}

          </div>

        ))}

      </div>

    </div>

  );

};