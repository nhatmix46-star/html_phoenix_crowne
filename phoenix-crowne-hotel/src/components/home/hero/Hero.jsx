import HeroContent from "./HeroContent";
import BookingBar from "./BookingBar";
import StickyBookBar from "./StickyBookBar";

export default function Hero() {
    return (
        <section className="hero_section">
            <HeroContent />
            <BookingBar />
            <StickyBookBar />
        </section>
    );
}