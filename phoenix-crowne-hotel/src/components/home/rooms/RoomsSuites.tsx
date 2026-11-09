"use client";

import { useState } from "react";

import { rooms } from "./roomsData";
import RoomList from "./RoomList";
import RoomCounter from "./RoomCounter";

export default function RoomsSuites() {
    const [activeRoomIndex, setActiveRoomIndex] = useState(0);

    return (
        <section className="section rooms_suites_section">
            <div className="container room_container">
                <div className="section_header">
                    <h2>OUR ROOMS &amp; SUITE</h2>
                    <p className="section_subtitle">ELEVATE YOUR STAY</p>
                    <div className="divider_line"></div>
                </div>

                <RoomList
                    rooms={rooms}
                    onChangeRoom={setActiveRoomIndex}
                />

                <RoomCounter
                    activeIndex={activeRoomIndex}
                    total={rooms.length}
                />
            </div>
        </section>
    );
}