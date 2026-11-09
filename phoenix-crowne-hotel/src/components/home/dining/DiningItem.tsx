type DiningItemProps = {
    image: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
};

export default function DiningItem({
    image,
    alt,
    title,
    subtitle,
    description,
}: DiningItemProps) {
    return (
        <div className="dining_item">
            <div className="media">
                <img src={image} alt={alt} />
            </div>

            <div className="dining_item_content">
                <h3>{title}</h3>
                <h4>{subtitle}</h4>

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
    );
}