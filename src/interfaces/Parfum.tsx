interface Note {
  category: string;
  items: string[];
}

export interface ParfumCardProps {
  name: string;
  brand: string;
  description: string;
  notes: Note[];
  family: string;
  concentration: string;
  price: string;
  image: string;
}