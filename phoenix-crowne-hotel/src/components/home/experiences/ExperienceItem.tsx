type ExperienceItemProps = {
    image: string;
    alt: string;
    featured?: boolean;
    index: number;
};

export default function ExperienceItem({
    image,
    alt,
    featured,
    index,
}: ExperienceItemProps) {
    return (
        <button
            type="button"
            className={`experience_item ${
                featured ? "experience_item--featured" : ""
            }`}
            aria-label={`View photo ${index + 1}`}
        >
            <div className="media">
                <img src={image} alt={alt} loading="lazy" />
            </div>
        </button>
    );
}