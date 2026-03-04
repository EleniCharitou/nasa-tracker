export interface Geometry {
  date: string;
  type: string;
  coordinates: number[];
}

export interface Category {
  id: string;
  title: string;
}

export interface Source {
  id: string;
  url: string;
}

export interface EonetEvent {
  id: string;
  title: string;
  description: string | null;
  link: string;
  closed: string | null;
  categories: Category[];
  sources: Source[];
  geometries: Geometry[];
}
