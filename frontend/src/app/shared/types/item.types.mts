export interface Item {
  id: number;
  name: string;
  location: string;
  price: number;
}

export type ItemMode = 'tr' | 'card';