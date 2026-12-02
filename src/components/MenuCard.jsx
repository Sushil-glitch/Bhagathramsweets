export default function MenuCard({ item, category, onPreviewStart, onPreviewMove, onPreviewEnd }) {
  const color = category?.color || '#5B1725';

  const handleFocus = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onPreviewStart(item, color, { x: rect.right - 20, y: rect.top + rect.height / 2 });
  };

  return (
    <div
      className="menu-row"
      tabIndex={0}
      style={{ '--cat-color': color }}
      onMouseEnter={(e) => onPreviewStart(item, color, { x: e.clientX, y: e.clientY })}
      onMouseMove={(e) => onPreviewMove({ x: e.clientX, y: e.clientY })}
      onMouseLeave={onPreviewEnd}
      onFocus={handleFocus}
      onBlur={onPreviewEnd}
    >
      <div className="menu-row-content">
        <div className="menu-row-head">
          <h3 className="menu-row-name">{item.name}</h3>
          {item.price && <span className="menu-row-price">{item.price}</span>}
        </div>
        <p className="menu-row-desc">{item.description}</p>
        {category && <span className="menu-row-cat">{category.label}</span>}
      </div>

      {/* Shown on touch devices where hover is unavailable */}
      <div className="menu-row-thumb" aria-hidden="true">
        {item.image?.src ? (
          <img src={item.image.src} alt="" loading="lazy" />
        ) : (
          <div className="menu-row-thumb-soon">Photo soon</div>
        )}
      </div>
    </div>
  );
}
