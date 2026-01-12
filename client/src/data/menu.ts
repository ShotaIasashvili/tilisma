import type { MenuItem, Category } from '../types';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

export const menuData: MenuItem[] = [
  // Pizza
  { id: 1, name: 'Pizza mix', weight: '500gr', price: 13.90, description: 'Múka, soľ, cukor, drož, olivový olej, tomato sous, vičina, bekon, huba, Bulharčina, paradajkový, syr', allergens: '1, 7, 9', category_slug: 'pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
  { id: 2, name: 'Chvištar', weight: '200gr', price: 3.90, description: 'Kukuričná múka, syr, vajce', allergens: '1, 3, 7', category_slug: 'pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
  { id: 3, name: 'Mchadi', weight: '180gr', price: 2.20, description: 'Kukuričná múka, soľ', allergens: '', category_slug: 'pizza', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },

  // Cesto
  { id: 4, name: 'Chačapuri imeruli', weight: '500gr', price: 13.90, description: 'Tradičný gruzínsky syrový chlieb', allergens: '1, 3, 7', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 5, name: 'Chačapuri megruli', weight: '550gr', price: 14.90, description: 'Dvojitý syrový chlieb s vajcom', allergens: '1, 3, 7', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop' },
  { id: 6, name: 'Chačapuri ačaruli', weight: '500gr', price: 14.90, description: 'Loďkový chačapuri s vajcom a maslom', allergens: '1, 3, 7', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop' },
  { id: 7, name: 'Lobiani', weight: '500gr', price: 11.00, description: 'Chlieb plnený fazuľou', allergens: '1, 3, 6', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=400&h=300&fit=crop' },
  { id: 8, name: 'Kubdari', weight: '400gr', price: 13.00, description: 'Hovädzie mäso, korenie', allergens: '1, 7, 12', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop' },
  { id: 9, name: 'Lístkové Chačapuri', weight: '400gr', price: 12.00, description: 'Kyselina citrónová, maslo', allergens: '1, 7', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop' },
  { id: 10, name: 'Čibureki', weight: '300gr', price: 0.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'cesto', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },

  // Šaláty
  { id: 11, name: 'Caesar s kuracím mäsom', weight: '400gr', price: 15.00, description: 'šalát, paradajka, kuracie filé, parmezán', allergens: '1, 3, 7', category_slug: 'salaty', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop' },
  { id: 12, name: 'Kurací šalát', weight: '250gr', price: 10.00, description: 'kuracie filé, paprika, uhorka', allergens: '3, 8, 12', category_slug: 'salaty', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 13, name: 'VIP šalát TILISMA', weight: '300gr', price: 14.00, description: 'Hovädzie mäso, fazuľa, paprika, cibuľa, granátové jablko', allergens: '1, 3', category_slug: 'salaty', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop' },

  // Teplé jedlá
  { id: 14, name: 'Ostri', weight: '250gr', price: 12.10, description: 'Hovädzie mäso, cibuľa, tomato, koriander', allergens: '', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop' },
  { id: 15, name: 'Megruli khačo', weight: '250gr', price: 15.30, description: 'Hovädzie mäso, cibuľa, vlašské orechy, korenie', allergens: '8', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' },
  { id: 16, name: 'Teľacie rebrá s adjikou', weight: '500gr', price: 27.00, description: 'Teľacie rebrá, adjika', allergens: '', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop' },
  { id: 17, name: 'Fazuľa v hrnci', weight: '300gr', price: 11.90, description: 'Fazuľa, cibuľa, koriander, cesnak', allergens: '12', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
  { id: 18, name: 'Soko kecze sulgunit', weight: '300gr', price: 8.90, description: 'huby, syr, sulguni', allergens: '7, 9', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber7a0?w=400&h=300&fit=crop' },
  { id: 19, name: 'Tabaka', weight: '400gr', price: 15.80, description: 'kurcie mäso', allergens: '', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop' },
  { id: 20, name: 'Škmeruli', weight: '400gr', price: 12.90, description: 'Pečené kuracie mäso, maslo, mlieko, smotana', allergens: '7, 9', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop' },
  { id: 21, name: 'Huby', weight: '300gr', price: 9.00, description: 'Huby, cesnak, cibuľa, koriander, kôpor', allergens: '14', category_slug: 'teple-jedla', image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=400&h=300&fit=crop' },

  // Hlavné jedlá
  { id: 22, name: 'Ajapsandál', weight: '200gr', price: 8.90, description: 'Baklažán, paprika, cibuľa, paradajka, koriander', allergens: '1', category_slug: 'hlavne-jedla', image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&h=300&fit=crop' },
  { id: 23, name: 'Baklažán s vlašskými orechmi', weight: '200gr', price: 11.80, description: 'Baklažán, vlašské orechy, zelenina, zahraničné koreniny, sušený koriander', allergens: '8, 12', category_slug: 'hlavne-jedla', image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop' },
  { id: 24, name: 'Pxalis asorti', weight: '400gr', price: 14.90, description: 'ispanaxi, červená repa, baklažán, paprika, vlašské orechy, zelenina', allergens: '1, 8, 11, 12, 13', category_slug: 'hlavne-jedla', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop' },

  // Prílohy
  { id: 25, name: 'Hranolky', weight: '200gr', price: 6.00, description: 'Chrumkavé hranolky', allergens: '9', category_slug: 'prilohy', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop' },

  // Polievky
  { id: 26, name: 'Polievka-xarčo', weight: '250gr', price: 8.20, description: 'cibuľa, tomato, Ryža, hovädzie mäso', allergens: '9, 12', category_slug: 'polievky', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
  { id: 27, name: 'Čixirtma', weight: '350gr', price: 7.90, description: 'kuracie mäso, cibuľa, maslo, vajce, korlander', allergens: '1, 3, 9, 12', category_slug: 'polievky', image: 'https://images.unsplash.com/photo-1539755530862-00f623c00f52?w=400&h=300&fit=crop' },
  { id: 28, name: 'Sibirsky pilmen v hrniec', weight: '', price: 15.90, description: 'hovädzie mäso, bravčové mäso, cibuľa, korlander, čierne korenie, cesnak, kurací vývar', allergens: '', category_slug: 'polievky', image: 'https://images.unsplash.com/photo-1583400855893-b8f6f0cfe03c?w=400&h=300&fit=crop' },
  { id: 29, name: 'Pilmen pikantna omacka VIP', weight: '', price: 15.90, description: 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, hovädzí vývar, huby, vlašské orechy', allergens: '', category_slug: 'polievky', image: 'https://images.unsplash.com/photo-1604298458216-d2d46f0a3282?w=400&h=300&fit=crop' },

  // Grill
  { id: 30, name: 'Grilované bravčové mäso', weight: '350gr', price: 15.00, description: 'bravčové mäso', allergens: '3', category_slug: 'grill', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop' },
  { id: 31, name: 'Grilované kuracie mäso', weight: '300gr', price: 13.00, description: 'Kuracie filé, majonéza, tomato', allergens: '3', category_slug: 'grill', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  { id: 32, name: 'Grilované Bravčové rebrá', weight: '400gr', price: 16.00, description: 'Bravčové rebrá', allergens: '', category_slug: 'grill', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop' },
  { id: 33, name: 'Miešaný kebab', weight: '300gr', price: 12.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, koriander', allergens: '1, 9', category_slug: 'grill', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400&h=300&fit=crop' },

  // Khinkaly
  { id: 34, name: 'Zmiešané khinkali', weight: '1ks', price: 2.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'khinkaly', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop' },
  { id: 35, name: 'Khinkali hovädzie mäso', weight: '1ks', price: 2.00, description: 'Hovädzie mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'khinkaly', image: 'https://images.unsplash.com/photo-1583755473618-63cffe9f3faf?w=400&h=300&fit=crop' },
  { id: 36, name: 'Khinkali mtiuluri', weight: '1ks', price: 2.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika', allergens: '1, 9', category_slug: 'khinkaly', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop' },
  { id: 37, name: 'Syrové chinkali', weight: '1ks', price: 2.00, description: 'syr', allergens: '1, 3, 9', category_slug: 'khinkaly', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&h=300&fit=crop' },

  // Víno
  { id: 38, name: 'Solari furmint biele, polosuché', weight: '0.75l', price: 8.80, description: 'Biele víno, polosuché', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400&h=300&fit=crop' },
  { id: 39, name: 'Solaris biele, suché', weight: '0.75l', price: 18.80, description: 'Biele víno, suché', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop' },
  { id: 40, name: 'Solaris červené, suché', weight: '0.75l', price: 18.80, description: 'Červené víno, suché', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop' },
  { id: 41, name: 'Doppio passo červená Taliansko', weight: '0.75l', price: 18.80, description: 'Talianske červené víno', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=400&h=300&fit=crop' },
  { id: 42, name: 'Corner prosecco vino mix', weight: '0.75l', price: 19.50, description: 'Prosecco mix', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?w=400&h=300&fit=crop' },
  { id: 43, name: 'Corner prosecco', weight: '0.75l', price: 17.80, description: 'Prosecco', allergens: '', category_slug: 'vino', image: 'https://images.unsplash.com/photo-1592483648228-b35146a4330c?w=400&h=300&fit=crop' },

  // Pivo
  { id: 44, name: 'Heineken 10° fľaša', weight: '0.5l', price: 3.40, description: 'Heineken fľaškové pivo', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=300&fit=crop' },
  { id: 45, name: 'Heineken 10° čapované', weight: '0.3l', price: 3.00, description: 'Heineken čapované pivo', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=300&fit=crop' },
  { id: 46, name: 'Heineken 10° čapované', weight: '0.5l', price: 3.60, description: 'Heineken čapované pivo', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=300&fit=crop' },
  { id: 47, name: 'Zlatý bažant 73 čapované', weight: '0.5l', price: 2.90, description: 'Zlatý bažant čapované', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=400&h=300&fit=crop' },
  { id: 48, name: 'Zlatý bažant 73 čapované', weight: '0.3l', price: 2.40, description: 'Zlatý bažant čapované', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=400&h=300&fit=crop' },
  { id: 49, name: 'Zlatý bažant 73 fľaša', weight: '0.5l', price: 2.70, description: 'Zlatý bažant fľaškové', allergens: '', category_slug: 'pivo', image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=400&h=300&fit=crop' },

  // Nealko
  { id: 50, name: 'Coca-cola zero', weight: '0.2l RGB', price: 2.80, description: 'Coca-cola zero', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
  { id: 51, name: 'Coca-cola zero', weight: '0.33l CAN', price: 2.80, description: 'Coca-cola zero', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop' },
  { id: 52, name: 'Coca-cola', weight: '0.33l CAN', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop' },
  { id: 53, name: 'Coca-cola', weight: '0.33l RGB', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop' },
  { id: 54, name: 'Coca-cola', weight: '0.5l PET', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop' },
  { id: 55, name: 'Voda natura sport', weight: '0.75l', price: 2.80, description: 'Minerálna voda', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop' },
  { id: 56, name: 'Fanta pomaranč', weight: '0.2l RGB', price: 2.80, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop' },
  { id: 57, name: 'Fanta pomaranč', weight: '0.33l CAN', price: 2.80, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop' },
  { id: 58, name: 'Fanta pomaranč', weight: '0.33l RGB', price: 2.00, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop' },
  { id: 59, name: 'Fanta orange zero', weight: '0.5l PET', price: 3.00, description: 'Fanta orange zero', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop' },
  { id: 60, name: 'Monster monarch', weight: '0.5l', price: 3.90, description: 'Energy drink', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400&h=300&fit=crop' },
  { id: 61, name: 'Sprite', weight: '0.33l RGB', price: 2.80, description: 'Sprite', allergens: '', category_slug: 'nealko', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop' }
];

export const categories: Category[] = [
  { id: 1, name: 'Pizza', slug: 'pizza', sort_order: 1 },
  { id: 2, name: 'Cesto', slug: 'cesto', sort_order: 2 },
  { id: 3, name: 'Šaláty', slug: 'salaty', sort_order: 3 },
  { id: 4, name: 'Teplé jedlá', slug: 'teple-jedla', sort_order: 4 },
  { id: 5, name: 'Hlavné jedlá', slug: 'hlavne-jedla', sort_order: 5 },
  { id: 6, name: 'Prílohy', slug: 'prilohy', sort_order: 6 },
  { id: 7, name: 'Polievky', slug: 'polievky', sort_order: 7 },
  { id: 8, name: 'Grill', slug: 'grill', sort_order: 8 },
  { id: 9, name: 'Khinkaly', slug: 'khinkaly', sort_order: 9 },
  { id: 10, name: 'Víno', slug: 'vino', sort_order: 10 },
  { id: 11, name: 'Pivo', slug: 'pivo', sort_order: 11 },
  { id: 12, name: 'Nealko', slug: 'nealko', sort_order: 12 }
];

export async function fetchMenu(): Promise<MenuItem[]> {
  try {
    const response = await fetch(`${API_URL}/menu.php`);
    if (!response.ok) throw new Error('Failed to fetch menu');
    return await response.json();
  } catch {
    return menuData;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${API_URL}/categories.php`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return await response.json();
  } catch {
    return categories;
  }
}

export function getMenuByCategory(categorySlug: string): MenuItem[] {
  return menuData.filter(item => item.category_slug === categorySlug);
}
