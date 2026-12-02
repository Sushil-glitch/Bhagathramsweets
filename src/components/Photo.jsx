// Renders an image from src/data/images.js, or an honest "photo to be added" slot when src is null.
export default function Photo({ image, className = '', eager = false, sizes }) {
  if (!image?.src) {
    return (
      <div className={`photo photo--empty ${className}`} role="img" aria-label={image?.alt || 'Photo to be added'}>
        <span>Photo to be added</span>
      </div>
    );
  }
  return (
    <div className={`photo ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={eager ? 'high' : undefined}
      />
    </div>
  );
}
