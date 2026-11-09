import ExperienceItem from "./ExperienceItem";
import { experiencesData } from "./experiencesData";

export default function ExperienceList() {
    return (
        <div className="experience_list">
            {experiencesData.map((experience, index) => (
                <ExperienceItem
                    key={index}
                    image={experience.image}
                    alt={experience.alt}
                    featured={experience.featured}
                    index={index}
                />
            ))}
        </div>
    );
}