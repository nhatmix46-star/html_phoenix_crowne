import OfferList from "./OfferList";

export default function SpecialOffers() {
    return (
        <section className="section special_offers_section">
            <div className="container">
                <div className="section_header">
                    <h2>SPECIAL OFFERS</h2>
                    <div className="divider_line"></div>
                </div>

                <OfferList />

                <div className="offer_cta">
                    <a href="#" className="btn btn_explore">
                        EXPLORE SPECIAL OFFERS
                    </a>
                </div>
            </div>
        </section>
    );
}