import RoomItem from "./RoomItem";


export default function RoomList({
    rooms,
    onChangeRoom,
}) {
    return (
        <div className="room_list">
            {rooms.map((room, index) => {
                const previousRoom = (index - 1 + rooms.length) % rooms.length;
                const nextRoom = (index + 1) % rooms.length;

                return (
                    <RoomItem
                        key={room.id}
                        {...room}
                        previousRoom={rooms[previousRoom].id}
                        nextRoom={rooms[nextRoom].id}
                        onPrevious={() => onChangeRoom(previousRoom)}
                        onNext={() => onChangeRoom(nextRoom)}
                    />
                );
            })}
        </div>
    );
}