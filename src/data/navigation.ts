export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about#brands',
    children: [
      { label: 'Our Story', href: '/about#story' },
      { label: 'Import & Export', href: '/about#trade' },
      { label: 'Certifications', href: '/about#certifications' },
    ],
  },
  {
    label: 'About & Brands',
    href: '/about#brands',
    children: [
      { label: 'All Brands', href: '/about#brands' },
      { label: 'The Catalogue', href: '/about#catalogue' },
    ],
  },
  { label: 'Contact Us', href: '/contact-us' },
];