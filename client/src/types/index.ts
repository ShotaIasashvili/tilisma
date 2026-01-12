export interface MenuItem {
  id: number;
  name: string;
  name_en?: string;
  name_ka?: string;
  description: string;
  description_en?: string;
  description_ka?: string;
  weight: string;
  price: number;
  allergens: string;
  category_slug: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  name_en?: string;
  name_ka?: string;
  slug: string;
  sort_order: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id?: number;
  items: CartItem[];
  total: number;
  customer_name?: string;
  customer_phone?: string;
  order_type: 'whatsapp' | 'glovo';
  status?: string;
  created_at?: string;
}

export const ALLERGENS: Record<string, string> = {
  '1': 'obilniny obsahujúce lepok',
  '2': 'kôrovce',
  '3': 'vajcia',
  '4': 'ryby',
  '5': 'arašidy',
  '6': 'sója',
  '7': 'mlieko',
  '8': 'orechy',
  '9': 'zeler',
  '10': 'horčica',
  '11': 'sezamové semienka',
  '12': 'oxid siričitý a siričitany',
  '13': 'vlčí bôb',
  '14': 'mäkkýše'
};
