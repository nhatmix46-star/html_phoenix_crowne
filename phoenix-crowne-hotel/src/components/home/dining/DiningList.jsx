import DiningItem from "./DiningItem";

export default function DiningList({ items }) {
    const diningItems = [];

    for (let i = 0; i < items.length; i++) {
        diningItems.push(
            <DiningItem
                key={i}
                {...items[i]}
            />
        );
    }

    return (
        <div className="dining_list">
            {diningItems}
        </div>
    );
}