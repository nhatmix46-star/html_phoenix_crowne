import { diningData } from "./diningData";
import DiningList from "./DiningList";

export default function Dining() {
    return (
        <section className="section dining_signature_section">
            <div className="container">
                <div className="section_header">
                    <h2>DINING SIGNATURE</h2>
                    <p className="section_subtitle">
                        CRAFTED CULINARY EXPERIENCES
                    </p>
                    <div className="divider_line"></div>
                </div>

                <DiningList items={diningData} /> 
            </div>
        </section>
    );
}