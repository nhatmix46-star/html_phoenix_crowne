type OfferItemProps = {
    image: string;
    alt: string;
    title: string;
    titleExtra?: string;
    description: string;
    bookDate: string;
    stayDate: string;
};

export default function OfferItem({
    image,
    alt,
    title,
    titleExtra,
    description,
    bookDate,
    stayDate,
}: OfferItemProps) {
    return (
        <article className="offer_item">
            <div className="offer_item_inner">
                <div className="media offer_item_media">
                    <img src={image} alt={alt} loading="lazy" />
                </div>

                <div className="offer_item_content">
                    <div className="offer_item_header">
                        <h3>
                            {title}
                            {titleExtra && <span> {titleExtra}</span>}
                        </h3>

                        <p className="desc">{description}</p>
                    </div>

                    <div className="offer_item_dates">
                        <p>Book date: {bookDate}</p>
                        <p>Stay date: {stayDate}</p>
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
    );
}