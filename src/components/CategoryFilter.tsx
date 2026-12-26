import { CATEGORIES } from '../data';

interface Props {
  value: string;
  onChange: (c: string) => void;
}

export default function CategoryFilter({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="Categories" className="chips">
      {CATEGORIES.map((c) => (
        <button key={c} className="chip" aria-pressed={value === c} onClick={() => onChange(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}
