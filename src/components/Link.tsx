// Router links that animate between pages with the browser's View Transitions.
import { Link as RRLink, NavLink as RRNavLink, type LinkProps, type NavLinkProps } from 'react-router';

export function Link(props: LinkProps) {
  return <RRLink viewTransition {...props} />;
}

export function NavLink(props: NavLinkProps) {
  return <RRNavLink viewTransition {...props} />;
}
