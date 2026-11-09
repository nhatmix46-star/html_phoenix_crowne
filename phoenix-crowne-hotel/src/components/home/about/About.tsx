import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";

export default function About() {
    return (
        <section className="about_section" id="about">
            <div className="about_inner">
                <div className="about_spacing">
                    <div className="about_grid">
                        <AboutContent />
                        <AboutImage />
                    </div>
                </div>
            </div>
        </section>
    );
}