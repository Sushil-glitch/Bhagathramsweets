import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import MenuCard from './MenuCard.jsx';
import { categories, menuItems } from '../data/menu.js';
import { ease } from '../motionPresets.js';

const ALL = 'all';

export default function MenuSection() {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');

  // Lets the favourites tiles pre-fill the search box.
  useEffect(() => {
    const onSearch = (e) => {
      setCategory(ALL);
      setQuery(e.detail || '');
    };
    window.addEventListener('menu:search', onSearch);
    return () => window.removeEventListener('menu:search', onSearch);
  }, []);

  const labels = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter(
      (i) => (category === ALL || i.category === category) && (!q || i.name.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const reset = () => {
    setCategory(ALL);
    setQuery('');
  };

  const activeLabel = category === ALL ? 'All items' : labels[category];

  return (
    <section id="menu" className="section menu" aria-labelledby="menu-title">
      <div className="container">
        <SectionHeading id="menu-title" eyebrow="Explore the menu" title="From Mithai to Chaat">
          Browse by category or search by name.
        </SectionHeading>
        <p className="menu__notice" style={{ marginTop: '-1.8rem', marginBottom: '2.2rem' }}>
          Sample listing for presentation. Items and availability are to be confirmed by the shop.
        </p>

        <div className="menu__controls">
          <div className="menu-search">
            <Search size={18} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="menu-search">
              Search the menu by name
            </label>
            <input
              id="menu-search"
              type="search"
              placeholder="Search e.g. Jalebi"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="tabs" role="tablist" aria-label="Menu categories">
            {[{ id: ALL, label: 'View all' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={category === c.id}
                aria-controls="menu-panel"
                className="tab"
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category}`} aria-live="polite">
          <span className="visually-hidden">
            {activeLabel}: {visible.length} {visible.length === 1 ? 'item' : 'items'}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            {visible.length > 0 ? (
              <motion.ul
                key={`${category}-${query}`}
                className="menu-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease }}
              >
                {visible.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    categoryLabel={labels[item.category]}
                    showCategory={category === ALL}
                  />
                ))}
              </motion.ul>
            ) : (
              <motion.div
                key="empty"
                className="menu-empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
              >
                <h3>{query ? 'Nothing matched your search' : 'Items coming soon'}</h3>
                <p>
                  {query
                    ? 'Try a different spelling, or browse a category.'
                    : 'This category has no sample items yet. The shop can add them in the menu data file.'}
                </p>
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  Show all items
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
