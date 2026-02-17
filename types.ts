
export type Theme = 'light' | 'dark';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string; // Cover image
  description: string;
  gallery: string[]; // Collection of works
  displayType?: 'grid' | 'scroll'; // How the work should be presented
}

export interface NavLink {
  label: string;
  href: string;
}
