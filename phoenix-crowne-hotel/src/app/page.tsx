"use client";
import Header from "@/components/common/Header";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Gallery from "@/components/home/Gallery";
import RoomsSuites from "@/components/home/RoomsSuites";
import Dining from "@/components/home/Dining";
import Facilities from "@/components/home/Facilities";
import SpecialOffers from "@/components/home/SpecialOffers";
import Experiences from "@/components/home/Experiences";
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
