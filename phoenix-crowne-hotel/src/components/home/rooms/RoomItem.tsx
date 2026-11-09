type RoomItemProps = {
    id: string;
    image: string;
    name: string;
    alt: string;
    previousRoom: string;
    nextRoom: string;
    onPrevious: () => void;
    onNext: () => void;
};

export default function RoomItem({
    id,
    image,
    name,
    alt,
    previousRoom,
    nextRoom,
    onPrevious,
    onNext,
}: RoomItemProps) {
    return (
        <div className="room_item" id={id}>
            <img src={image} alt={alt} />

            <a
                href={`#${previousRoom}`}
                className="room_arrow room_arrow--prev"
                aria-label="Previous room"
                onClick={onPrevious}
            >
                ←
            </a>

            <a
                href={`#${nextRoom}`}
                className="room_arrow room_arrow--next"
                aria-label="Next room"
                onClick={onNext}
            >
                →
            </a>

            <h3>{name}</h3>

            <a href="#" className="room_link">
                VIEW DETAILS →
            </a>
        </div>
    );
}