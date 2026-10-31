
export default function Dining() {
  return (
    <section className="section dining_signature_section">
      <div className="container">
        <div className="section_header">
          <h2>DINING SIGNATURE</h2>
          <p className="section_subtitle">
            CRAFTED CULINARY EXPERIENCES
          </p>
          <div className="divider_line"></div>
        </div>

        <div className="dining_list">
          <div className="dining_item">
            <div className="media">
              <img
                src="/images2/d1.png"
                alt="Golden Phoenix Restaurant"
              />
            </div>
            <div className="dining_item_content">
              <h3>GOLDEN PHOENIX RESTAURANT</h3>
              <h4>Signature All-Day Dining</h4>
              <p className="clamp">
                Perched on the 4th floor with panoramic views over the vibrant
                city of Vinh, Golden Phoenix Restaurant is the signature
                all-day dining destination of Phoenix Crowne Vinh Hotel,
                where refined flavors meet elevated perspectives.
              </p>
              <a href="#" className="link_arrow">
                Read More{" "}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-chevron" />
                </svg>
              </a>
            </div>
          </div>

          <div className="dining_item">
            <div className="media">
              <img src="/images2/d2.png" alt="Pool Bar" />
            </div>
            <div className="dining_item_content">
              <h3>POOL BAR</h3>
              <h4>A Refined Escape by the Water</h4>
              <p className="clamp">
                Located on the 5th floor of Phoenix Crowne Vinh Hotel, Pool
                Bar offers a serene retreat where the rhythm of the city
                gently fades into moments of relaxation by the crystal-clear
                water.
              </p>
              <a href="#" className="link_arrow">
                Read More{" "}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-chevron" />
                </svg>
              </a>
            </div>
          </div>

          <div className="dining_item">
            <div className="media">
              <img
                src="/images2/d3.png"
                alt="Roof Top Lounge Bar"
              />
            </div>
            <div className="dining_item_content">
              <h3>ROOF TOP LOUNGE BAR</h3>
              <h4>Above the City. Beyond Expectations</h4>
              <p className="clamp">
                Perched on the 18th floor of Phoenix Crowne Vinh Hotel, Sky
                Bar is an elevated destination where refined nightlife meets
                breath-taking city views. From golden sunsets to the city
                lights after dark, the skyline of Vinh unfolds in a
                captivating panorama beneath you.
              </p>
              <a href="#" className="link_arrow">
                Read More{" "}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-chevron" />
                </svg>
              </a>
            </div>
          </div>

          <div className="dining_item">
            <div className="media">
              <img
                src="/images2/d4.png"
                alt="Meeting & Event"
              />
            </div>
            <div className="dining_item_content">
              <h3>MEETING &amp; EVENT</h3>
              <h4>
                Where Business Connects and Celebrations Shine
              </h4>
              <p className="clamp">
                With elegant design, modern audio-visual facilities,
                flexible event configurations, a professional event
                management team, curated culinary services, and attentive
                hospitality, Phoenix Crowne Vinh Hotel ensures every event
                is thoughtfully crafted into a seamless, refined, and
                truly...
              </p>
              <a href="#" className="link_arrow">
                Read More{" "}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-chevron" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
