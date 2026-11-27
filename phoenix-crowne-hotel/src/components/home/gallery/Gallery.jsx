"use client";

import { useRef, useState } from "react";

import { galleryImages } from "./galleryData";
import GallerySlider from "./GallerySlider";
import GalleryLightbox from "./GalleryLightbox";

export default function Gallery() {
    const galleryViewportRef = useRef(null);
    const galleryTrackRef = useRef(null);
    const firstGalleryItemRef = useRef(null);

    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

    const scrollGallery = (direction) => {
        const viewport = galleryViewportRef.current;
        const track = galleryTrackRef.current;
        const firstItem = firstGalleryItemRef.current;

        if (!viewport || !track || !firstItem) return;

        const itemWidth = firstItem.offsetWidth;
        const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const amount = itemWidth + gap;

        viewport.scrollBy({
            left: direction === "right" ? amount : -amount,
            behavior: "smooth",
        });
    };

    const previousImage = () => {
        if (activeGalleryIndex === 0) {
            setActiveGalleryIndex(galleryImages.length - 1);
        } else {
            setActiveGalleryIndex(activeGalleryIndex - 1);
        }
    };

    const nextImage = () => {
        if (activeGalleryIndex === galleryImages.length - 1) {
            setActiveGalleryIndex(0);
        } else {
            setActiveGalleryIndex(activeGalleryIndex + 1);
        }
    };

    return (
        <section className="gallery_section" id="gallery">
            <div className="gallery_inner">
                <GallerySlider
                    images={galleryImages}
                    onScroll={scrollGallery}
                    viewportRef={galleryViewportRef}
                    trackRef={galleryTrackRef}
                    firstItemRef={firstGalleryItemRef}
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
