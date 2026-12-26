/**
 * Demo mode is the GitHub Pages build: a static site with no server, so there is no
 * login and you browse as a demo student. Turned on with VITE_DEMO=true at build time.
 */
export const DEMO = import.meta.env.VITE_DEMO === 'true';

/** Path to a file in public/, which works whether the site lives at / or /Boro/. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
