import ExperienceList from "./ExperienceList";

export default function Experiences() {
    return (
        <section className="section memorable_experiences_section">
            <div className="container">
                <div className="section_header">
                    <h2>MEMORABLE EXPERIENCES</h2>
                    <div className="divider_line"></div>
                </div>

                <ExperienceList />
            </div>
        </section>
    );
}