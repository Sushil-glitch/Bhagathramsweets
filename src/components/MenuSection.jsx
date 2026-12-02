import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import MenuCard from './MenuCard.jsx';
import HoverPreview from './HoverPreview.jsx';
import { categories, categoryMap, menuItems } from '../data/menu.js';
import { ease } from '../motionPresets.js';

const allTab = { id: 'all', label: 'View all', color: '#5B1725', textOnColor: '#F8F2E8' };
const tabs = [allTab, ...categories];

export default function MenuSection({ searchQuery, onSearchChange }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [preview, setPreview] = useState({ item: null, color: '#5B1725', pointer: null });

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (categoryMap[item.category]?.label.toLowerCase().includes(q) ?? false);
      return catMatch && textMatch;
    });
  }, [activeCategory, searchQuery]);

  const isEmptyCategory =
    activeCategory !== 'all' &&
    !searchQuery.trim() &&
    menuItems.every((item) => item.category !== activeCategory);

  const handlePreviewStart = (item, color, pointer) => {
    setPreview({ item, color, pointer });
  };

  const handlePreviewMove = (pointer) => {
    setPreview((prev) => (prev.item ? { ...prev, pointer } : prev));
  };

  const handlePreviewEnd = () => {
    setPreview({ item: null, color: '#5B1725', pointer: null });
  };

  return (
    <section id="menu" className="section menu-section" data-nav-theme="light">
      <div className="container">
        <SectionHeading
          eyebrow="Our Menu"
          title="Sweets, Snacks & Chaats"
          subtitle="Browse our demo catalogue by category or search by name. Hover over any item to preview its dish."
        />

        <div className="menu-controls">
          <div className="menu-search-wrap">
            <Search size={18} className="menu-search-icon" aria-hidden="true" />
            <label htmlFor="menu-search-input" className="sr-only">
              Search menu items
            </label>
            <input
              id="menu-search-input"
              type="search"
              className="menu-search"
              placeholder="Search gulab jamun, pani puri, samosa..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (e.target.value && activeCategory !== 'all') {
                  setActiveCategory('all');
                }
              }}
            />
            {searchQuery && (
              <button
                type="button"
                className="menu-search-clear"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="menu-tabpanel"
                  className={`menu-tab ${isActive ? 'is-active' : ''}`}
                  style={{
                    '--tab-color': tab.color,
                    '--tab-text': tab.textOnColor,
                  }}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setPreview({ item: null, color: '#5B1725', pointer: null });
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      className="menu-tab-pill"
                      transition={{ duration: 0.28, ease }}
                    />
                  )}
                  <span className="menu-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="menu-tabpanel" role="tabpanel">
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${searchQuery}`}
                className="menu-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease }}
              >
                {filtered.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    category={categoryMap[item.category]}
                    onPreviewStart={handlePreviewStart}
                    onPreviewMove={handlePreviewMove}
                    onPreviewEnd={handlePreviewEnd}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="menu-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease }}
              >
                <p>
                  {isEmptyCategory
                    ? 'Items coming soon for this category.'
                    : `No menu items matched "${searchQuery}".`}
                </p>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => {
                    setActiveCategory('all');
                    onSearchChange('');
                  }}
                >
                  Show all items
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="menu-disclaimer">
          Demo menu listing. Availability, portion sizes and prices are to be confirmed by the store.
        </p>
      </div>

      <HoverPreview item={preview.item} color={preview.color} pointer={preview.pointer} />
    </section>
  );
}
