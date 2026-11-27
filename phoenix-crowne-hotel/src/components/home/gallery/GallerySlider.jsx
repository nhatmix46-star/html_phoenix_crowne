import GalleryImage from "./GalleryImage";

export default function GallerySlider({
    images,
    onScroll,
    viewportRef,
    trackRef,
    firstItemRef,
}) {
    return (
        <div className="gallery_slider">
            <div className="gallery_viewport" ref={viewportRef}>
                <div className="gallery_track" ref={trackRef}>
                    {images.map((image, index) => (
                        <GalleryImage
                            key={index}
                            image={image}
                            index={index}
                            itemRef={index === 0 ? firstItemRef : null} // kiểm tra xem ảnh hiện tại có phải ảnh đầu tiên hay không , Nếu là ảnh đầu tiên thì gắn ref, nếu không thì không gắn ref.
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