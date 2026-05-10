export interface Product {
  id: string;
  name: string;
  category: 'Men' | 'Women' | 'Accessories' | 'New Arrivals' | 'Footwear';
  subCategory?: string;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  // --- MEN'S SECTION (20 Items) ---
  {
    id: 'm1',
    name: 'Royalty Crown Hoodie',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    description: 'A premium heavyweight hoodie with golden embroidery.'
  },
  {
    id: 'm2',
    name: 'Elevated Silk Shirt',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&q=80&w=800',
    description: 'Luxury silk-blend shirt for a sophisticated evening look.'
  },
  {
    id: 'm3',
    name: 'Imperial Velvet Blazer',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
    description: 'Deep black velvet with gold silk lining.'
  },
  {
    id: 'm4',
    name: 'Sovereign Slim Chinos',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?auto=format&fit=crop&q=80&w=800',
    description: 'Tailored fit chinos in premium midnight cotton.'
  },
  {
    id: 'm5',
    name: 'Auspicious Tracksuit Set',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1516257984812-70df57da5889?auto=format&fit=crop&q=80&w=800',
    description: 'Signature street-luxe coordination set.'
  },
  {
    id: 'm6',
    name: 'Monarch Polo Shirt',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&q=80&w=800',
    description: 'Fine-knit piqué polo with crest embroidery.'
  },
  {
    id: 'm7',
    name: 'Elevated Cargo Pants',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1624371414361-e6e0ed2ad437?auto=format&fit=crop&q=80&w=800',
    description: 'Multi-pocket cargo in high-density nylon.'
  },
  {
    id: 'm8',
    name: 'Heritage Trench Coat',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800',
    description: 'Long-line coat for the modern monarch.'
  },
  {
    id: 'm9',
    name: 'Regal Linen Trousers',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1598954340258-20cf0163351d?auto=format&fit=crop&q=80&w=800',
    description: 'Breathable luxury for the tropical climate.'
  },
  {
    id: 'm10',
    name: 'Street Royalty Bomber',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800',
    description: 'Technical satin bomber jacket.'
  },
  { id: 'm11', name: 'Elite Oversized Tee', category: 'Men', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800', description: 'Heavy cotton drop-shoulder tee.' },
  { id: 'm12', name: 'Empire Denim Jacket', category: 'Men', image: 'https://images.unsplash.com/photo-1576905341939-402d24277560?auto=format&fit=crop&q=80&w=800', description: 'Distressed vintage wash with crest pins.' },
  { id: 'm13', name: 'Royal Puffer Vest', category: 'Men', image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=800', description: 'Matte black quilted insulation.' },
  { id: 'm14', name: 'Majesty Knit Sweater', category: 'Men', image: 'https://images.unsplash.com/photo-1610384072758-3844f9aea33a?auto=format&fit=crop&q=80&w=800', description: 'Soft mohair blend luxury knit.' },
  { id: 'm15', name: 'Sovereign Leather Jacket', category: 'Men', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800', description: 'Premium lambskin biker aesthetic.' },
  { id: 'm16', name: 'Crown Printed Shorts', category: 'Men', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800', description: 'Luxury swim/leisure shorts.' },
  { id: 'm17', name: 'Imperial Turtleneck', category: 'Men', image: 'https://images.unsplash.com/photo-1621072138722-cc0619090204?auto=format&fit=crop&q=80&w=800', description: 'Structured neck in fine merino wool.' },
  { id: 'm18', name: 'Elevated Flannel Shirt', category: 'Men', image: 'https://images.unsplash.com/photo-1588484628369-dd7a85bd799a?auto=format&fit=crop&q=80&w=800', description: 'Heavyweight check for layered style.' },
  { id: 'm19', name: 'Monarch Distressed Jeans', category: 'Men', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800', description: 'Premium Japanese selvedge denim.' },
  { id: 'm20', name: 'Royal Oxford Shirt', category: 'Men', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800', description: 'The fundamental building block of the royal wardrobe.' },

  // --- WOMEN'S SECTION (20 Items) ---
  {
    id: 'w1',
    name: 'Imperial Evening Gown',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1618932260643-8555e7178f89?auto=format&fit=crop&q=80&w=800',
    description: 'Black satin gown with gold accents.'
  },
  {
    id: 'w2',
    name: 'Queen’s Silk Scarf',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-painted silk with traditional royalty motifs.'
  },
  {
    id: 'w3',
    name: 'Empress Blazer Dress',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=800',
    description: 'Sharp tailoring meets feminine grace.'
  },
  {
    id: 'w4',
    name: 'Golden Hour Bodysuit',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1613915611249-0106114ec0b5?auto=format&fit=crop&q=80&w=800',
    description: 'Shimmering metallic gold compression fabric.'
  },
  {
    id: 'w5',
    name: 'Royal Corset Top',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=800',
    description: 'Structured silhouette for an elevated presence.'
  },
  { id: 'w6', name: 'Ascendant Maxi Skirt', category: 'Women', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800', description: 'Flowing pleated silk in midnight black.' },
  { id: 'w7', name: 'Monarch Knitted Dress', category: 'Women', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800', description: 'Body-con fit in premium stretch wool.' },
  { id: 'w8', name: 'Sovereign Leather Skirt', category: 'Women', image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800', description: 'High-waist lambskin with gold zippers.' },
  { id: 'w9', name: 'Imperial Wrap Jacket', category: 'Women', image: 'https://images.unsplash.com/photo-1511130547944-54778b273060?auto=format&fit=crop&q=80&w=800', description: 'Japanese-inspired wrap in technical fabric.' },
  { id: 'w10', name: 'Golden Crest Bloomers', category: 'Women', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800', description: 'Elevated loungewear staple.' },
  { id: 'w11', name: 'Regal Lace Blouse', category: 'Women', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800', description: 'Intricate Nigerian lace with modern cuts.' },
  { id: 'w12', name: 'Empire Satin Pants', category: 'Women', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800', description: 'Wide-leg luxury in heavy satin.' },
  { id: 'w13', name: 'Sovereign Halter Neck', category: 'Women', image: 'https://images.unsplash.com/photo-1618333234901-b358a5bc3838?auto=format&fit=crop&q=80&w=800', description: 'Elegant evening top with gold hardware.' },
  { id: 'w14', name: 'Monarch Crop Hoodie', category: 'Women', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', description: 'The streetwear classic, elevated.' },
  { id: 'w15', name: 'Imperial Sun Dress', category: 'Women', image: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&q=80&w=800', description: 'Lightweight linen for royal leisure.' },
  { id: 'w16', name: 'Elite Palazzo Trousers', category: 'Women', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&q=80&w=800', description: 'Maximum drape, maximum elegance.' },
  { id: 'w17', name: 'Regal Velvet Skirt', category: 'Women', image: 'https://images.unsplash.com/photo-1518770665338-903799d6c73f?auto=format&fit=crop&q=80&w=800', description: 'Rich velvet texture with thigh-high slit.' },
  { id: 'w18', name: 'Ascendant Trench Coat', category: 'Women', image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=800', description: 'The ultimate outerwear for the empire builder.' },
  { id: 'w19', name: 'Monarch Biker Shorts', category: 'Women', image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800', description: 'Athleisure refined for high-street.' },
  { id: 'w20', name: 'Sovereign Silk Kimono', category: 'Women', image: 'https://images.unsplash.com/photo-1582234373443-49038ba9663f?auto=format&fit=crop&q=80&w=800', description: 'Versatile layering piece in premium silk.' },

  // --- FOOTWEAR (Sneakers, Shoes, Trackers) ---
  {
    id: 'f1',
    name: 'Royalty Street Runner',
    category: 'Footwear',
    subCategory: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
    description: 'Black technical mesh with gold accents.'
  },
  {
    id: 'f2',
    name: 'Sovereign Leather Derby',
    category: 'Footwear',
    subCategory: 'Shoes',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-crafted Italian leather dress shoes.'
  },
  {
    id: 'f3',
    name: 'Apex Mountain Tracker',
    category: 'Footwear',
    subCategory: 'Trackers',
    image: 'https://images.unsplash.com/photo-1592543451554-188730926d83?auto=format&fit=crop&q=80&w=800',
    description: 'Heavy-duty aesthetic for the urban explorer.'
  },
  {
    id: 'f4',
    name: 'Monarch High-Top',
    category: 'Footwear',
    subCategory: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    description: 'Premium suede high-top with crown lace lock.'
  },
  {
    id: 'f5',
    name: 'Velvet Loafers',
    category: 'Footwear',
    subCategory: 'Shoes',
    image: 'https://images.unsplash.com/photo-1616406432452-07bc5938759d?auto=format&fit=crop&q=80&w=800',
    description: 'Rich velvet loafers with golden crest embroidery.'
  },
  {
    id: 'f6',
    name: 'Imperial Sandal tracker',
    category: 'Footwear',
    subCategory: 'Trackers',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800',
    description: 'Chunky tactical sandals for the elevated street look.'
  },

  // --- ACCESSORIES & NEW ARRIVALS ---
  {
    id: 'a1',
    name: 'Golden Crest Chain',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    description: '18K gold plated signature crest chain.'
  },
  {
    id: 'n1',
    name: 'New Era Royal Cap',
    category: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    description: 'Premium structured cap with embroidery.'
  },
];
