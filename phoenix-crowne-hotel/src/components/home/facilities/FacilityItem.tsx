type FacilityItemProps = {
    image: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
    reverse: boolean;
};

export default function FacilityItem({
    image,
    alt,
    title,
    subtitle,
    description,
    reverse,
}: FacilityItemProps) {
    return (
        <article
            className={`facility_item ${
                reverse ? "facility_item--reverse" : ""
            }`}
        >
            <div className="facility_item_inner">
                <div className="media facility_item_media">
                    <img
                        src={image}
                        alt={alt}
                        loading="lazy"
                    />
                </div>

                <div className="facility_item_content">
                    <div className="facility_item_header">
                        <h3>{title}</h3>
                        <h4>{subtitle}</h4>
                    </div>

                    <p className="clamp">
                        {description}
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
    );
}