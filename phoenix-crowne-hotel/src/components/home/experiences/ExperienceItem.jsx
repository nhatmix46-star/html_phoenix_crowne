export default function ExperienceItem({
    image,
    alt,
    featured,
    index,
}) {
    return (
        <button
            type="button"
            className={`experience_item ${
                featured ? "experience_item--featured" : ""
            }`} // ${} dùng để đưa biến hoặc biểu thức JavaScript vào chuỗi.
            aria-label={`View photo ${index + 1}`}
        >
            <div className="media">
                <img src={image} alt={alt} loading="lazy" />
            </div>
        </button>
    );
}
