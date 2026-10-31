"use client";

import { useState } from "react";

const rooms = [
  {
    id: "room1",
    image: "/images2/r1.jpeg",
    name: "DELUXE ROOM",
    alt: "Deluxe Room",
  },
  {
    id: "room2",
    image: "/images2/r2.jpeg",
    name: "EXECUTIVE ROOM",
    alt: "Executive Room",
  },
  {
    id: "room3",
    image: "/images2/r3.jpeg",
    name: "TERRACE PREMIUM",
    alt: "Terrace Premium",
  },
  {
    id: "room4",
    image: "/images2/r4.jpeg",
    name: "CROWNE SUITE",
    alt: "Crowne Suite",
  },
  {
    id: "room5",
    image: "/images2/r5.jpeg",
    name: "PHOENIX RESIDENCE SUITE",
    alt: "Phoenix Residence Suite",
  },
  {
    id: "room6",
    image: "/images2/r6.jpeg",
    name: "ROYAL SUITE",
    alt: "Royal Suite",
  },
  {
    id: "room7",
    image: "/images2/r7.jpeg",
    name: "ROYAL FAMILY SUITE",
    alt: "Royal Family Suite",
  },
];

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

        <div className="room_list">
          {rooms.map((room, index) => {
            const previousRoom = (index - 1 + rooms.length) % rooms.length;
            const nextRoom = (index + 1) % rooms.length;

            return (
              <div className="room_item" id={room.id} key={room.id}>
                <img src={room.image} alt={room.alt} />

                <a
                  href={`#${rooms[previousRoom].id}`}
                  className="room_arrow room_arrow--prev"
                  aria-label="Previous room"
                  onClick={() => setActiveRoomIndex(previousRoom)}
                >
                  ←
                </a>

                <a
                  href={`#${rooms[nextRoom].id}`}
                  className="room_arrow room_arrow--next"
                  aria-label="Next room"
                  onClick={() => setActiveRoomIndex(nextRoom)}
                >
                  →
                </a>

                <h3>{room.name}</h3>
                <a href="#" className="room_link">
                  VIEW DETAILS →
                </a>
              </div>
            );
          })}
        </div>

        <div className="room_counter">
          <span id="current_room">{activeRoomIndex + 1}</span> / 7
        </div>
      </div>
    </section>
  );
}