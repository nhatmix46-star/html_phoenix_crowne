export default function RoomCounter({
    activeIndex,
    total,
}) {
    return (
        <div className="room_counter">
            <span id="current_room">{activeIndex + 1}</span> / {total}
        </div>
    );
}