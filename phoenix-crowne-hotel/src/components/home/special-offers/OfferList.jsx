import OfferItem from "./OfferItem";
import { offersData } from "./offersData";

export default function OfferList() {
    return (
        <div className="offer_list">
            {offersData.map((offer, index) => (
                <OfferItem
                    key={index}
                    image={offer.image}
                    alt={offer.alt}
                    title={offer.title}
                    titleExtra={offer.titleExtra}
                    description={offer.description}
                    bookDate={offer.bookDate}
                    stayDate={offer.stayDate}
                />
            ))}
        </div>
    );
}