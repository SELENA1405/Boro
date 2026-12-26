import { asset } from './config';

export type Category = 'Study' | 'Events' | 'Tools' | 'Sport';

export interface Item {
  id: string;
  name: string;
  category: Category;
  /** Coins per day to borrow. */
  price: number;
  /** Deposit, and the buy price when the item is for sale. */
  value: number;
  forSale: boolean;
  image: string;
  lender: string;
  /** True when the signed-in user owns this item. */
  own?: boolean;
  rating?: string;
  care?: string;
  description?: string;
  rules?: string[];
}

export const CATEGORIES: ('All' | Category)[] = ['All', 'Study', 'Events', 'Tools', 'Sport'];

const standardRules = ['Take photos at handover and return', 'Return by the agreed time', 'You pay for any damage'];

export const ITEMS: Item[] = [
  {
    id: 'lights',
    name: 'Party lights, 10 m',
    category: 'Events',
    price: 15,
    value: 250,
    forSale: true,
    image: asset('images/party-lights.jpg'),
    lender: 'Sun',
    rating: '4.8',
    care: 'Careful use, follow instructions',
    description: 'Warm string lights for birthdays, weddings and club events.',
    rules: ['Indoors only, keep away from water', ...standardRules],
  },
  {
    id: 'calc',
    name: 'Scientific Calculator',
    category: 'Study',
    price: 10,
    value: 300,
    forSale: false,
    image: asset('images/calculator.jpg'),
    lender: 'Nan',
    rating: '4.7',
    care: 'Normal use',
    description: 'Spare calculator, clean and in good condition, perfect for engineering.',
    rules: ['Keep it dry', ...standardRules],
  },
  {
    id: 'racket',
    name: 'Badminton racket',
    category: 'Sport',
    price: 20,
    value: 400,
    forSale: false,
    image: asset('images/badminton-racket.jpg'),
    lender: 'Beam',
    rating: '4.6',
    care: 'Normal use',
    description: 'Light racket for a game after class.',
    rules: ['Do not change the strings', ...standardRules],
  },
  {
    id: 'glue',
    name: 'Glue gun',
    category: 'Tools',
    price: 10,
    value: 150,
    forSale: true,
    image: asset('images/glue-gun.jpg'),
    lender: 'Sun',
    rating: '4.8',
    care: 'Careful use, follow instructions',
    description: 'For craft projects, models and decorations.',
    rules: ['Never leave it on alone', ...standardRules],
  },
  {
    id: 'book',
    name: 'Statistics book',
    category: 'Study',
    price: 5,
    value: 350,
    forSale: false,
    image: asset('images/statistics-book.jpg'),
    lender: 'You',
    own: true,
  },
  {
    id: 'umbrella',
    name: 'Umbrella',
    category: 'Tools',
    price: 5,
    value: 120,
    forSale: true,
    image: asset('images/umbrella.jpg'),
    lender: 'You',
    own: true,
  },
];

export function findItem(id: string | undefined): Item | undefined {
  return ITEMS.find((i) => i.id === id && !i.own);
}
