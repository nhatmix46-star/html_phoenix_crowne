import DiningItem from "./DiningItem";

type DiningItemData = {
    image: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
};

type DiningListProps = {
    items: DiningItemData[];
};

export default function DiningList({ items }: DiningListProps) {
    return (
        <div className="dining_list">
            {items.map((item, index) => (
                <DiningItem
                    key={index}
                    {...item}
                />
            ))}
        </div>
    );
}