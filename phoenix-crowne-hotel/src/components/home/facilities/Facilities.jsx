import { facilitiesData } from "./facilitiesData";
import FacilityList from "./FacilityList";

export default function Facilities() {
    return (
        <section className="section other_facilities_section">
            <div className="container">
                <div className="section_header">
                    <h2>OTHER FACILITIES</h2>
                    <div className="divider_line"></div>
                </div>

                <FacilityList items={facilitiesData} />
            </div>
        </section>
    );
}