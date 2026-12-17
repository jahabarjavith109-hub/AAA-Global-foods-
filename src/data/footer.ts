export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_LINKS: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Our Brands', href: '/our-brands' },
      { label: 'The Catalogue', href: '/our-brands#catalogue' },
      { label: 'Digital Showroom', href: '/our-brands#showroom' },
      { label: 'Our Services', href: '/our-services' },
    ],
  },
  {
    title: 'Catalogue',
    links: [
      { label: 'Chocolates & Confectionery', href: '/our-brands#confectionery' },
      { label: 'Coffee & Beverages', href: '/our-brands#coffee' },
      { label: 'Food & Cooking', href: '/our-brands#food' },
      { label: 'Snacks & Chewing Gum', href: '/our-brands#snacks' },
      { label: 'Natural Food Products', href: '/our-brands#natural' },
    ],
  },
  {
    title: 'Trade',
    links: [
      { label: 'Import & Export', href: '/our-services#import-export' },
      { label: 'Distribution Enquiry', href: '/our-services#distribution' },
      { label: 'Supply Chain', href: '/our-services#supply-chain' },
      { label: 'Become a Supplier', href: '/contact-us' },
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
