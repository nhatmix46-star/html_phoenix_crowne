type RoomCounterProps = {
    activeIndex: number;
    total: number;
};

export default function RoomCounter({
    activeIndex,
    total,
}: RoomCounterProps) {
    return (
        <div className="room_counter">
            <span id="current_room">{activeIndex + 1}</span> / {total}
        </div>
    );
}