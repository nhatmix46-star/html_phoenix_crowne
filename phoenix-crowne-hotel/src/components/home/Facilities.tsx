
export default function Facilities() {
  return (
    <section className="section other_facilities_section">
      <div className="container">
        <div className="section_header">
          <h2>OTHER FACILITIES</h2>
          <div className="divider_line"></div>
        </div>

        <div className="facility_list">
          <article className="facility_item">
            <div className="facility_item_inner">
              <div className="media facility_item_media">
                <img
                  src="/images2/other1.png"
                  alt="SERENITY SPA"
                  loading="lazy"
                />
              </div>

              <div className="facility_item_content">
                <div className="facility_item_header">
                  <h3>SERENITY SPA</h3>
                  <h4>Where Perfect Balance Is Restored</h4>
                </div>

                <p className="clamp">
                  Serenity Spa is a refined sanctuary designed to awaken
                  inner calm, where body and mind gently rediscover their
                  natural rhythm after hustle and bustle of modern life.
                  Set within an atmosphere of understated luxury,
                  tranquility, and elegance, the spa offers a deeply
                  immersive escape defined by attentive, graceful, and
                </p>

                <a href="#" className="link_arrow">
                  Read More{" "}
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-chevron" />
                  </svg>
                </a>
              </div>
            </div>
          </article>

          <article className="facility_item facility_item--reverse">
            <div className="facility_item_inner">
              <div className="media facility_item_media">
                <img
                  src="/images2/other2.png"
                  alt="SWIMMING POOL"
                  loading="lazy"
                />
              </div>

              <div className="facility_item_content">
                <div className="facility_item_header">
                  <h3>SWIMMING POOL</h3>
                  <h4>A Serene Escape Above the City</h4>
                </div>

                <p className="clamp">
                  Located on the 5th floor of Phoenix Crowne Vinh Hotel,
                  the outdoor swimming pool offers an open and refreshing
                  retreat, where comfort and refined resort-style leisure
                  come together in a space filled with natural light.
                </p>

                <a href="#" className="link_arrow">
                  Read More{" "}
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-chevron" />
                  </svg>
                </a>
              </div>
            </div>
          </article>

          <article className="facility_item">
            <div className="facility_item_inner">
              <div className="media facility_item_media">
                <img
                  src="/images2/other3.png"
                  alt="GYM"
                  loading="lazy"
                />
              </div>

              <div className="facility_item_content">
                <div className="facility_item_header">
                  <h3>GYM</h3>
                  <h4>Where fitness meets refined living</h4>
                </div>

                <p className="clamp">
                  The gym at Phoenix Crowne Vinh Hotel is designed as a
                  modern and refined training space, where physical
                  fitness becomes a natural part of a balanced lifestyle.
                </p>

                <a href="#" className="link_arrow">
                  Read More{" "}
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-chevron" />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
