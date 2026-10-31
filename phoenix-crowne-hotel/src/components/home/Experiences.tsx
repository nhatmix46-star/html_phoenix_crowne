
export default function Experiences() {
  const experiences = [
    {
      image: "/images2/me1.png",
      alt: "",
      featured: true,
    },
    {
      image: "/images2/me2.png",
      alt: "",
    },
    {
      image: "/images2/me3.png",
      alt: "",
    },
    {
      image: "/images2/me4.png",
      alt: "",
    },
    {
      image: "/images2/me5.png",
      alt: "",
    },
    {
      image: "/images2/d2.png",
      alt: "",
    },
    {
      image: "/images2/me7.png",
      alt: "",
    },
  ];

  return (
    <section className="section memorable_experiences_section">
      <div className="container">
        <div className="section_header">
          <h2>MEMORABLE EXPERIENCES</h2>
          <div className="divider_line"></div>
        </div>

        <div className="experience_list">
          {experiences.map((experience, index) => (
            <button
              type="button"
              className={`experience_item ${
                experience.featured ? "experience_item--featured" : ""
              }`}
              aria-label={`View photo ${index + 1}`}
              key={index}
            >
              <div className="media">
                <img
                  src={experience.image}
                  alt={experience.alt}
                  loading="lazy"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
