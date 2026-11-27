export default function LightboxControls({
    total,
    activeIndex,
    onClose,
    onPrevious,
    onNext,
}) {
    return (
        <>
            <button
                type="button"
                className="lightbox_close"
                aria-label="Close gallery"
                onClick={onClose}
            >
                ×
            </button>

            <button
                type="button"
                className="lightbox_arrow lightbox_prev"
                aria-label="Previous photo"
                onClick={onPrevious}
            >
                ‹
            </button>

            <button
                type="button"
                className="lightbox_arrow lightbox_next"
                aria-label="Next photo"
                onClick={onNext}
            >
                ›
            </button>

            <div className="lightbox_counter">
                <span>
                    Photo {activeIndex + 1}/{total}
                </span>

                <div className="lightbox_counter_buttons">
                    <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={onPrevious}
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        aria-label="Next photo"
                        onClick={onNext}
                    >
                        ›
                    </button>
                </div>
            </div>
        </>
    );
}