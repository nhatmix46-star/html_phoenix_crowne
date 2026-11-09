"use client";
import Header from "@/components/common/Header";
import Hero from "@/components/home/hero/Hero";
import About from "@/components/home/about/About";
import Gallery from "@/components/home/gallery/Gallery";
import RoomsSuites from "@/components/home/rooms/RoomsSuites";
import Dining from "@/components/home/dining/Dining";
import Facilities from "@/components/home/facilities/Facilities";
import SpecialOffers from "@/components/home/special-offers/SpecialOffers";
import Experiences from "@/components/home/experiences/Experiences";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <symbol
          id="i-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" />
        </symbol>
      </svg>
      
      <Header />

      <Hero />

      <About />

      <Gallery />

      <RoomsSuites />

      <Dining />

      <Facilities />

      <SpecialOffers />

      <Experiences />

      <Footer />


    </>
  );
}
