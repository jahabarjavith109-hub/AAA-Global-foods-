export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us',
    children: [
      { label: 'Our Story', href: '/about-us#story' },
      { label: 'Import & Export', href: '/about-us#trade' },
      { label: 'Certifications', href: '/about-us#certifications' },
    ],
  },
  {
    label: 'Our Brands',
    href: '/our-brands',
    children: [
      { label: 'All Brands', href: '/our-brands' },
      { label: 'The Catalogue', href: '/our-brands#catalogue' },
      { label: 'Digital Showroom', href: '/our-brands#showroom' },
      { label: 'Chocolates & Confectionery', href: '/our-brands#confectionery' },
      { label: 'Coffee & Beverages', href: '/our-brands#coffee' },
      { label: 'Food & Cooking', href: '/our-brands#food' },
      { label: 'Snacks & Chewing Gum', href: '/our-brands#snacks' },
      { label: 'Natural Foods', href: '/our-brands#natural' },
    ],
  },
  {
    label: 'Services',
    href: '/our-services',
    children: [
      { label: 'Import & Export', href: '/our-services#import-export' },
      { label: 'Distribution', href: '/our-services#distribution' },
      { label: 'Supply Chain', href: '/our-services#supply-chain' },
    ],
  },
  { label: 'Contact Us', href: '/contact-us' },
];
