export default function RoomItem({
    id,
    image,
    name,
    alt,
    previousRoom,
    nextRoom,
    onPrevious,
    onNext,
}) {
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