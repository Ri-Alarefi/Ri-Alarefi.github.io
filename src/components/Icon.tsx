// A small hand-drawn icon set (24px grid, 1.6 stroke) so the site needs no icon package.
const paths = {
  mail: 'M3.5 6.5h17v11h-17z M3.5 7l8.5 6.2L20.5 7',
  copy: 'M9 9h10.5v11H9z M15 9V4.5H4.5V15H9',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  pin: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  shield: 'M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z M9 12l2.2 2.2L15.5 10',
  server: 'M4 4.5h16v6H4z M4 13.5h16v6H4z M7.5 7.5h.01 M7.5 16.5h.01',
  layers: 'M12 3.5l8.5 4.5-8.5 4.5L3.5 8z M3.5 12.5l8.5 4.5 8.5-4.5 M3.5 16.5l8.5 4.5 8.5-4.5',
  external: 'M14 4.5h5.5V10 M19.5 4.5L11 13 M17.5 14v5.5h-13v-13H10',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z',
  linkedin: 'M4.5 4.5h15v15h-15z M8.5 10.5v5.5 M8.5 8v.01 M12 16v-5.5 M12 13a2.5 2.5 0 0 1 5 0v3',
  github:
    'M9 19c-4 1.3-4-2-5.6-2.4 M14.6 21v-3.2c0-1 .1-1.4-.5-2 2.6-.3 5.3-1.3 5.3-5.8 0-1.2-.4-2.3-1.2-3.1.1-.3.5-1.5-.1-3.1 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.9 3.5 5.9 3.8 5.9 3.8c-.6 1.6-.2 2.8-.1 3.1-.8.8-1.2 1.9-1.2 3.1 0 4.5 2.7 5.5 5.3 5.8-.6.6-.6 1.2-.5 2V21',
  flask: 'M9.5 3.5h5 M10.5 3.5v5.5L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5.5-10V3.5 M7.5 15h9'
} as const;

export type IconName = keyof typeof paths;

export const Icon = ({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={paths[name]} />
  </svg>
);
