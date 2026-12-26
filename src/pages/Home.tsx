import { useRef, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Link } from '../components/Link';
import CategoryFilter from '../components/CategoryFilter';
import ItemCard from '../components/ItemCard';
import { useItemFilter } from '../useItemFilter';
import { asset } from '../config';

const STEPS = [
  { title: 'Find an item', text: 'See the price, the deposit and the rules in one place before you ask.' },
  { title: 'Borrow it', text: 'Accept the rules, meet on campus and save photos at handover.' },
  { title: 'Return it', text: 'The lender compares the photos, then your deposit comes back.' },
  { title: 'Lend and earn', text: 'List your own things and collect coins each time someone borrows them.' },
];

export default function Home() {
  const { query, setQuery, category, setCategory, items } = useItemFilter();
  const nearRef = useRef<HTMLElement>(null);
  const { user } = useAuth();

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nearRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      {user && (
      <div className="container">
        <div className="due-banner">
          <div className="due-text">
            <strong>Calculator is due back today</strong>
            <span>Library entrance, 17:00</span>
          </div>
          <Link to="/track" className="due-link">
            Track
          </Link>
        </div>
      </div>
      )}

      <section className="container hero">
        <div className="hero-copy">
          <h1 className="hero-title">Why Buy?</h1>
          <p className="hero-sub">When You Can Borrow</p>
          <p className="hero-lead">Borrow what you need from other students, and earn coins by lending what you already own.</p>
          <form className="search-row" onSubmit={onSearch} role="search">
            <input className="input" aria-label="Search items" placeholder="Search items" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
          <Link to={user ? '/lend' : '/signup?next=%2Flend'} className="btn btn-outline">
            List your item
          </Link>
        </div>
        <div className="hero-art">
          <img src={asset('images/hero.webp')} alt="Two people clasping hands in a park" width={1110} height={1110} fetchPriority="high" />
        </div>
      </section>

      <section id="near" ref={nearRef} className="container section">
        <div className="section-head">
          <h2 className="h2">Near you on campus</h2>
          <CategoryFilter value={category} onChange={setCategory} />
        </div>
        <div className="grid-items">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
        {items.length === 0 && (
          <p role="status" className="empty">
            No items match your search.
          </p>
        )}
        <Link to="/browse" className="text-link">
          See all items
        </Link>
      </section>

      <section id="how" className="how">
        <div className="container how-inner">
          <h2 className="h2">How it works</h2>
          <div className="how-grid">
            {STEPS.map((s, i) => (
              <div key={s.title} className="how-step">
                <span className="how-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
