import LightboxControls from "./LightboxControls";

type GalleryLightboxProps = {
    images: string[];
    activeIndex: number;
    onClose: () => void;
    onPrevious: () => void;
    onNext: () => void;
};

export default function GalleryLightbox({
    images,
    activeIndex,
    onClose,
    onPrevious,
    onNext,
}: GalleryLightboxProps) {
    return (
        <div
            className="gallery_lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Hotel photo gallery"
        >
            <div className="lightbox_stage">
                <LightboxControls
                    total={images.length}
                    activeIndex={activeIndex}
                    onClose={onClose}
                    onPrevious={onPrevious}
                    onNext={onNext}
                />

                <img
                    className="lightbox_image"
                    src={images[activeIndex]}
                    alt={`Hotel photo ${activeIndex + 1}`}
                />
            </div>
        </div>
    );
}