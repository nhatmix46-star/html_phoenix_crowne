
export default function SpecialOffers() {
  return (
    <section className="section special_offers_section">
      <div className="container">
        <div className="section_header">
          <h2>SPECIAL OFFERS</h2>
          <div className="divider_line"></div>
        </div>

        <div className="offer_list">
          <article className="offer_item">
            <div className="offer_item_inner">
              <div className="media offer_item_media">
                <img
                  src="/images2/sp1.png"
                  alt="Opening promotion"
                  loading="lazy"
                />
              </div>

              <div className="offer_item_content">
                <div className="offer_item_header">
                  <h3>OPENING PROMOTION</h3>
                  <p className="desc">
                    Opening Promotion offers are available for all room
                    types at Phoenix Crowne Vinh Hotel.
                  </p>
                </div>

                <div className="offer_item_dates">
                  <p>Book date : 16/06/2026 - 31/12/2026</p>
                  <p>Stay date : </p>
                </div>

                <div className="offer_item_actions">
                  <a href="#" className="link_arrow link_arrow--light">
                    READ MORE{" "}
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-chevron" />
                    </svg>
                  </a>
                  <a href="#" className="btn btn_offer_book">
                    BOOK NOW
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className="offer_item">
            <div className="offer_item_inner">
              <div className="media offer_item_media">
                <img
                  src="/images2/sp2.png"
                  alt="Phoenix Staycation"
                  loading="lazy"
                />
              </div>

              <div className="offer_item_content">
                <div className="offer_item_header">
                  <h3>
                    PHOENIX STAYCATION ESCAPE : 699,000 VND/PERSON
                  </h3>
                  <p className="desc">
                    Experience a luxurious resort getaway from just
                    699,000 VND/person.
                  </p>
                </div>

                <div className="offer_item_dates">
                  <p>Book date: 16/06/2026 - 31/07/2026</p>
                  <p>Stay date: 16/06/2026 - 31/07/2026</p>
                </div>

                <div className="offer_item_actions">
                  <a href="#" className="link_arrow link_arrow--light">
                    READ MORE{" "}
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-chevron" />
                    </svg>
                  </a>
                  <a href="#" className="btn btn_offer_book">
                    BOOK NOW
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className="offer_item">
            <div className="offer_item_inner">
              <div className="media offer_item_media">
                <img
                  src="/images2/sp3.png"
                  alt="Afternoon Tea"
                  loading="lazy"
                />
              </div>

              <div className="offer_item_content">
                <div className="offer_item_header">
                  <h3>
                    THE CROWNE AFTERNOON TEA <span>139K++/PAX</span>
                  </h3>
                  <p className="desc">
                    LUXURIOUS SUNSET TICKETS STARTING FROM ONLY
                    139K++/pax
                  </p>
                </div>

                <div className="offer_item_dates">
                  <p>Book date: 01/01/2026</p>
                  <p>Stay date: 15/05/2026 - 31/12/2026</p>
                </div>

                <div className="offer_item_actions">
                  <a href="#" className="link_arrow link_arrow--light">
                    READ MORE{" "}
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-chevron" />
                    </svg>
                  </a>
                  <a href="#" className="btn btn_offer_book">
                    BOOK NOW
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="offer_cta">
          <a href="#" className="btn btn_explore">
            EXPLORE SPECIAL OFFERS
          </a>
        </div>
      </div>
    </section>
  );
}
