export interface NavItem {
  readonly label: string
  readonly href: string
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Service', href: '#service' },
  { label: 'Product', href: '#product' },
  { label: 'Contact', href: '#contact' },
] as const
