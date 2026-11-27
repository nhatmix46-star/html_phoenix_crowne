import FacilityItem from "./FacilityItem";

export default function FacilityList({ items }) {
    const facilityItems = [];

    for (let i = 0; i < items.length; i++) {
        facilityItems.push(
            <FacilityItem
                key={i}
                {...items[i]}
            />
        );
    }

    return (
        <div className="facility_list">
            {facilityItems}
        </div>
    );
}