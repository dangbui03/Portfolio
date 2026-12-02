export type PortfolioRoute = '/' | '/about' | '/projects' | '/blog' | '/contact';

export interface RouteInfo {
  href: PortfolioRoute;
  numeral: string;
  label: string;
  pageTitle: string;
  subtitle: string;
}

export const ROUTE_META: Record<PortfolioRoute, RouteInfo> = {
  '/': {
    href: '/',
    numeral: '00',
    label: 'Workstation',
    pageTitle: 'Workstation | Portfolio',
    subtitle: '3D hardware studies & web engineering',
  },
  '/about': {
    href: '/about',
    numeral: 'I',
    label: 'About',
    pageTitle: 'About | Portfolio',
    subtitle: 'Craft, background & engineering focus',
  },
  '/projects': {
    href: '/projects',
    numeral: 'II',
    label: 'Projects',
    pageTitle: 'Projects | Portfolio',
    subtitle: 'Interactive 3D works & tools',
  },
  '/blog': {
    href: '/blog',
    numeral: 'III',
    label: 'Journal',
    pageTitle: 'Journal | Portfolio',
    subtitle: 'Field notes & technical essays',
  },
  '/contact': {
    href: '/contact',
    numeral: 'IV',
    label: 'Contact',
    pageTitle: 'Contact | Portfolio',
    subtitle: 'Direct correspondence & inquiries',
  },
};

export const NAV_OPTIONS: RouteInfo[] = [
  ROUTE_META['/about'],
  ROUTE_META['/projects'],
  ROUTE_META['/blog'],
  ROUTE_META['/contact'],
];

/**
 * Configure a real email address here when ready to enable direct mailto links.
 */
export const CONTACT_EMAIL: string | null = null;
