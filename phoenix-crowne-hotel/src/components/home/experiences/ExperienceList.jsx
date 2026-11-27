import ExperienceItem from "./ExperienceItem";
import { experiencesData } from "./experiencesData";

export default function ExperienceList() {
    const experienceItems = [];

    for (let i = 0; i < experiencesData.length; i++) {
        experienceItems.push(
            <ExperienceItem
                key={i}
                image={experiencesData[i].image}
                alt={experiencesData[i].alt}
                featured={experiencesData[i].featured}
                index={i}
            />
        );
    }

    return (
        <div className="experience_list">
            {experienceItems}
        </div>
    );
}