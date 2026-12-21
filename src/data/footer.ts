export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_LINKS: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about#brands' },
      { label: 'About & Brands', href: '/about#brands' },
      { label: 'The Catalogue', href: '/about#catalogue' },
    ],
  },
  {
    title: 'Catalogue',
    links: [
      { label: 'Chocolates & Confectionery', href: '/about#catalogue' },
      { label: 'Coffee & Beverages', href: '/about#catalogue' },
      { label: 'Food & Cooking', href: '/about#catalogue' },
      { label: 'Snacks & Chewing Gum', href: '/about#catalogue' },
      { label: 'Natural Food Products', href: '/about#catalogue' },
    ],
  },
  {
    title: 'Trade',
    links: [
      { label: 'Import & Export', href: '/contact-us' },
      { label: 'Brand Enquiry', href: '/contact-us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
];
