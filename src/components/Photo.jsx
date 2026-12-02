export default function Photo({ image, eager = false, className = '', label }) {
  if (!image?.src) {
    return (
      <div className={`photo-placeholder ${className}`} role="img" aria-label={image?.alt || label || 'Photo coming soon'}>
        <span>{label || 'Photo coming soon'}</span>
        <small>Photo to be added</small>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      className={className}
    />
  );
}
