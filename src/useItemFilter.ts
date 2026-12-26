import { useMemo, useState } from 'react';
import { ITEMS } from './data';

export function useItemFilter(initialQuery = '') {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter(
      (i) => (category === 'All' || i.category === category) && `${i.name} ${i.category}`.toLowerCase().includes(q),
    );
  }, [query, category]);

  return { query, setQuery, category, setCategory, items };
}
