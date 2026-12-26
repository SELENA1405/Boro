import { useState } from 'react';
import CategoryFilter from '../components/CategoryFilter';
import ItemCard from '../components/ItemCard';
import { useItemFilter } from '../useItemFilter';

export default function Browse() {
  const { query, setQuery, category, setCategory, items } = useItemFilter();
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  return (
    <main className="container page">
      <div className="browse-head">
        <h1 className="h1">Borrow from students</h1>
        <input className="input" aria-label="Search items" placeholder="Search items" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <CategoryFilter value={category} onChange={setCategory} />
      <div className="grid-items">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            variant="browse"
            saved={!!saved[item.id]}
            onToggleSave={() => setSaved((s) => ({ ...s, [item.id]: !s[item.id] }))}
          />
        ))}
      </div>
      {items.length === 0 && (
        <p role="status" className="empty">
          No items match your search.
        </p>
      )}
    </main>
  );
}
