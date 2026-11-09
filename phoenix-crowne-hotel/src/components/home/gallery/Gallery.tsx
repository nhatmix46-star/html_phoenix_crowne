"use client";

import { useRef, useState } from "react";

import { galleryImages } from "./galleryData";
import GallerySlider from "./GallerySlider";
import GalleryLightbox from "./GalleryLightbox";

export default function Gallery() {
    const galleryViewportRef = useRef<HTMLDivElement>(null);

    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

    const scrollGallery = (direction: "left" | "right") => {
        const viewport = galleryViewportRef.current;

        if (!viewport) return;

        const track = viewport.querySelector(".gallery_track");
        const firstItem = track?.querySelector(".gallery_item");

        if (!firstItem) return;

        const itemWidth = firstItem.getBoundingClientRect().width;
        const trackStyle = window.getComputedStyle(track!);
        const gap = parseFloat(trackStyle.columnGap) || 0;

        viewport.scrollBy({
            left:
                direction === "right"
                    ? itemWidth + gap
                    : -(itemWidth + gap),
            behavior: "smooth",
        });
    };

    const previousImage = () => {
        setActiveGalleryIndex(
            (current) =>
                (current - 1 + galleryImages.length) % galleryImages.length
        );
    };

    const nextImage = () => {
        setActiveGalleryIndex(
            (current) => (current + 1) % galleryImages.length
        );
    };

    return (
        <section className="gallery_section" id="gallery">
            <div className="gallery_inner">
                <GallerySlider
                    images={galleryImages}
                    onScroll={scrollGallery}
                    viewportRef={galleryViewportRef}
                />

                <button
                    type="button"
                    className="link_arrow link_arrow--lg"
                    onClick={() => {
                        setActiveGalleryIndex(0);
                        setIsGalleryOpen(true);
                    }}
                >
                    <span>View All Photos</span>
                    <svg className="icon" aria-hidden="true">
                        <use href="#i-arrow" />
                    </svg>
                </button>
            </div>

            {isGalleryOpen && (
                <GalleryLightbox
                    images={galleryImages}
                    activeIndex={activeGalleryIndex}
                    onClose={() => setIsGalleryOpen(false)}
                    onPrevious={previousImage}
                    onNext={nextImage}
                />
            )}
        </section>
    );
}