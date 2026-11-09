type GalleryImageProps = {
    image: string;
    index: number;
};

export default function GalleryImage({
    image,
    index,
}: GalleryImageProps) {
    return (
        <div className="gallery_item">
            <div className="media gallery_item_image">
                <img
                    src={image}
                    alt={`Gallery Image ${index + 1}`}
                    loading="lazy"
                />
            </div>
        </div>
    );
}