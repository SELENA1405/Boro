type IconProps = { size?: number; filled?: boolean };

const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const BellIcon = ({ size = 24 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2.2 2.2 0 0 0 4 0" />
  </svg>
);

export const ChatIcon = ({ size = 24 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <path d="M4 5h16v11h-9l-4 4v-4H4z" />
  </svg>
);

export const BackIcon = ({ size = 20 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2.2}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const StarIcon = ({ size = 20, filled = true }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round">
    <path d="M12 2.5l3 6.3 6.9.9-5 4.8 1.2 6.9L12 18l-6.1 3.4 1.2-6.9-5-4.8 6.9-.9z" />
  </svg>
);

export const HeartIcon = ({ size = 24, filled = false }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
    <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z" />
  </svg>
);

export const CommentIcon = ({ size = 24 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" />
  </svg>
);

export const SendIcon = ({ size = 24 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
    <path d="M22 3L2 10l8 4 4 8 8-19zM10 14l12-11" />
  </svg>
);

export const PlusIcon = ({ size = 36 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const LockIcon = ({ size = 34 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <path d="M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const CloseIcon = ({ size = 16 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2.5}>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

export const GiftIcon = ({ size = 26 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C9 8 7 7 7 5s3-3 5 3c2-6 5-5 5-3s-2 3-5 3z" />
  </svg>
);

export const ThumbIcon = ({ size = 26 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <path d="M7 11v10H3V11zM7 11l5-8c2 0 3 1 2 6h6c1 0 2 1 1.5 3l-2 8c-.3.7-1 1-2 1H7" />
  </svg>
);

export const CoinIcon = ({ size = 26 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15 9c-1-2-6-2-6 .5s6 2 6 5-5 2.5-6 .5M12 6v12" />
  </svg>
);
