import { Link } from './Link';
import type { Item } from '../data';
import { CommentIcon, HeartIcon, SendIcon } from './Icons';

interface Props {
  item: Item;
  /** Browse shows the lender row on top and the save / comment / message row below. */
  variant?: 'home' | 'browse';
  saved?: boolean;
  onToggleSave?: () => void;
}

export default function ItemCard({ item, variant = 'home', saved = false, onToggleSave }: Props) {
  const browse = variant === 'browse';
  return (
    <article className="card item-card">
      {browse && (
        <div className="lender-row">
          <span className="avatar">{item.own ? 'S' : item.lender[0]}</span>
          <span>{item.own ? 'Your item' : item.lender}</span>
        </div>
      )}
      <img src={item.image} alt={item.name} className="item-img" loading="lazy" decoding="async" width={960} height={720} style={{ viewTransitionName: `item-${item.id}` }} />
      <div className="item-title">
        <h3>{item.name}</h3>
        <span className="tag">{item.category}</span>
      </div>
      <div className="item-foot">
        <div>
          <div className="price">{item.price} coins per day</div>
          <div className="small">{item.forSale ? 'Borrow or buy' : 'Borrow only'}</div>
        </div>
        {item.own ? (
          <Link to="/lend" className="btn btn-outline btn-sm">
            Your item
          </Link>
        ) : (
          <Link to={`/items/${item.id}`} className="btn btn-primary btn-sm" aria-label={`Borrow ${item.name}`}>
            Borrow
          </Link>
        )}
      </div>
      {browse && (
        <div className="card-actions">
          <button className="icon-plain accent" aria-label={`Save ${item.name}`} aria-pressed={saved} onClick={onToggleSave}>
            <HeartIcon filled={saved} />
          </button>
          <button className="icon-plain" aria-label="Comment">
            <CommentIcon />
          </button>
          <button className="icon-plain" aria-label="Send message">
            <SendIcon />
          </button>
        </div>
      )}
    </article>
  );
}
