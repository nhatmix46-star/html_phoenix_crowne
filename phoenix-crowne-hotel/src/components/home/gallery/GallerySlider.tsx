import type { RefObject } from "react";
import GalleryImage from "./GalleryImage";

type GallerySliderProps = {
    images: string[];
    onScroll: (direction: "left" | "right") => void;
    viewportRef: RefObject<HTMLDivElement | null>;
};

export default function GallerySlider({
    images,
    onScroll,
    viewportRef,
}: GallerySliderProps) {
    return (
        <div className="gallery_slider">
            <div className="gallery_viewport" ref={viewportRef}>
                <div className="gallery_track">
                    {images.map((image, index) => (
                        <GalleryImage
                            key={index}
                            image={image}
                            index={index}
                        />
                    ))}
                </div>
            </div>

            <button
                type="button"
                className="gallery_nav gallery_nav--prev"
                aria-label="Previous images"
                onClick={() => onScroll("left")}
            >
                <svg aria-hidden="true">
                    <use href="#i-chevron" />
                </svg>
            </button>

            <button
                type="button"
                className="gallery_nav gallery_nav--next"
                aria-label="Next images"
                onClick={() => onScroll("right")}
            >
                <svg aria-hidden="true">
                    <use href="#i-chevron" />
                </svg>
            </button>
        </div>
    );
}