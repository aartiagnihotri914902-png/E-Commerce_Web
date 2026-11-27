export type CatalogProduct = {
    id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    price: number;
    discountPrice: number | null;
    rating: number;
    totalReviews: number;
    stock: number;
    isFeatured: boolean;
    isNewArrival: boolean;
    isFlashSale: boolean;
    flashSaleEnds: null;
    brand: { name: string; slug: string } | null;
    category: { name: string; slug: string };
    images: { id: string; url: string; altText: string; position: number }[];
    variants: unknown[];
    attributes: { id: string; name: string; value: string }[];
    reviews: unknown[];
};

const image = (id: string, name: string) => ({
    id: `image-${id}`,
    url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=88`,
    altText: name,
    position: 0,
});

const makeProduct = (
    id: string,
    name: string,
    category: string,
    brand: string,
    price: number,
    discountPrice: number | null,
    imageId: string,
    extra: Partial<CatalogProduct> = {},
): CatalogProduct => ({
    id,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    description: `Designed for everyday performance and refined living, the ${name} combines premium materials, thoughtful details, and reliable quality. Suitable for modern work, travel, home, and lifestyle use.`,
    shortDescription: `Premium ${category.toLowerCase()} with a refined, everyday-ready design.`,
    price,
    discountPrice,
    rating: 4.7,
    totalReviews: 128,
    stock: 24,
    isFeatured: false,
    isNewArrival: false,
    isFlashSale: false,
    flashSaleEnds: null,
    brand: { name: brand, slug: brand.toLowerCase().replace(/ /g, '-') },
    category: { name: category, slug: category.toLowerCase().replace(/ /g, '-') },
    images: [image(imageId, name)],
    variants: [],
    attributes: [],
    reviews: [],
    ...extra,
});

export const catalogProducts: CatalogProduct[] = [
    makeProduct('traveler-backpack', 'Vela Travel Backpack', 'Fashion', 'Vela', 12900, 9900, 'photo-1553062407-98eeb64c6a62', { isFeatured: true, isNewArrival: true }),
    makeProduct('smart-watch', 'Arc Minimal Watch', 'Electronics', 'Northstar', 19900, null, 'photo-1523275335684-37898b6baf30', { isFeatured: true }),
    makeProduct('headphones', 'Studio Wireless Headphones', 'Electronics', 'Sonic', 24900, 18900, 'photo-1505740420928-5e560c06d30e', { isFeatured: true, isFlashSale: true }),
    makeProduct('desk-lamp', 'Halo Desk Lamp', 'Home', 'Forma', 8900, null, 'photo-1507473885765-e6ed057f782c', { isNewArrival: true }),
    makeProduct('running-shoes', 'Aero Running Shoes', 'Footwear', 'Stride', 14900, 11900, 'photo-1542291026-7eec264c27ff'),
    makeProduct('sneakers', 'Portland Everyday Sneakers', 'Footwear', 'Stride', 13900, null, 'photo-1549298916-b41d501d3772', { isNewArrival: true }),
    makeProduct('sunglasses', 'Soluxe Sunglasses', 'Accessories', 'Vela', 7900, null, 'photo-1511499767150-a48a237f0083'),
    makeProduct('camera', 'Frame Compact Camera', 'Electronics', 'Aperture', 59900, 54900, 'photo-1516035069371-29a1b244cc32', { isFeatured: true }),
    makeProduct('chair', 'Cove Lounge Chair', 'Furniture', 'Forma', 34900, null, 'photo-1567538096630-e0c55bd6374c'),
    makeProduct('perfume', 'Mora Eau de Parfum', 'Beauty', 'Maison', 11200, null, 'photo-1547887537-a66e3c7c5b4b'),
    makeProduct('handbag', 'Linea Leather Tote', 'Fashion', 'Vela', 18900, 15900, 'photo-1584917865442-de89df76afd3'),
    makeProduct('coffee-maker', 'Quiet Brew Coffee Maker', 'Home', 'Forma', 16900, null, 'photo-1495474472287-4d71bcdd2085'),
];
