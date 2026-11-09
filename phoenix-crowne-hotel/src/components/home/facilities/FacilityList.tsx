import FacilityItem from "./FacilityItem";

type FacilityItemData = {
    image: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
    reverse: boolean;
};

type FacilityListProps = {
    items: FacilityItemData[];
};

export default function FacilityList({ items }: FacilityListProps) {
    return (
        <div className="facility_list">
            {items.map((item, index) => (
                <FacilityItem
                    key={index}
                    {...item}
                />
            ))}
        </div>
    );
}