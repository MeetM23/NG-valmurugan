export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup extends NavItem {
  children?: NavItem[];
}
