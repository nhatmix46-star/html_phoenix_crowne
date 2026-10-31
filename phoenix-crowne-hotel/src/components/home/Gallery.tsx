"use client";

import { useRef, useState } from "react";

const galleryImages = [
  "https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png",
  "https://api.phoenixcrownehotel.vn/data/file/1epho5j0.png",
  "https://api.phoenixcrownehotel.vn/data/file/kknuauni.png",
  "https://api.phoenixcrownehotel.vn/data/file/xtbpoczr.png",
  "https://api.phoenixcrownehotel.vn/data/file/rz1xvfkr.png",
  "https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png",
];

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

  return (
    <section className="gallery_section" id="gallery">
      <div className="gallery_inner">
        <div className="gallery_slider">
          <div
            className="gallery_viewport"
            ref={galleryViewportRef}
          >
            <div className="gallery_track">
              {galleryImages.map((image, index) => (
                <div className="gallery_item" key={index}>
                  <div className="media gallery_item_image">
                    <img
                      src={image}
                      alt={`Gallery Image ${index + 1}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="gallery_nav gallery_nav--prev"
            aria-label="Previous images"
            onClick={() => scrollGallery("left")}
          >
            <svg aria-hidden="true">
              <use href="#i-chevron" />
            </svg>
          </button>

          <button
            type="button"
            className="gallery_nav gallery_nav--next"
            aria-label="Next images"
            onClick={() => scrollGallery("right")}
          >
            <svg aria-hidden="true">
              <use href="#i-chevron" />
            </svg>
          </button>
        </div>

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
        <div
          className="gallery_lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Hotel photo gallery"
        >
          <div className="lightbox_stage">
            <button
              type="button"
              className="lightbox_close"
              aria-label="Close gallery"
              onClick={() => setIsGalleryOpen(false)}
            >
              ×
            </button>

            <button
              type="button"
              className="lightbox_arrow lightbox_prev"
              aria-label="Previous photo"
              onClick={() =>
                setActiveGalleryIndex(
                  (current) =>
                    (current - 1 + galleryImages.length) %
                    galleryImages.length
                )
              }
            >
              ‹
            </button>

            <img
              className="lightbox_image"
              src={galleryImages[activeGalleryIndex]}
              alt={`Hotel photo ${activeGalleryIndex + 1}`}
            />

            <button
              type="button"
              className="lightbox_arrow lightbox_next"
              aria-label="Next photo"
              onClick={() =>
                setActiveGalleryIndex(
                  (current) =>
                    (current + 1) % galleryImages.length
                )
              }
            >
              ›
            </button>

            <div className="lightbox_counter">
              <span>
                Photo {activeGalleryIndex + 1}/{galleryImages.length}
              </span>

              <div className="lightbox_counter_buttons">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setActiveGalleryIndex(
                      (current) =>
                        (current - 1 + galleryImages.length) %
                        galleryImages.length
                    )
                  }
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setActiveGalleryIndex(
                      (current) =>
                        (current + 1) % galleryImages.length
                    )
                  }
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}