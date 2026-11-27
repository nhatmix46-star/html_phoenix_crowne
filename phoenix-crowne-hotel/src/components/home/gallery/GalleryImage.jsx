export default function GalleryImage({ 
    image,
    index,
    itemRef,
}) {
    return (
        <div className="gallery_item" ref={itemRef}>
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