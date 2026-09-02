export type ProductImage = {
    id: string;
    url: string;
    altText: string | null;
    position: number;
};

export type Product = {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    price: number;
    discountPrice: number | null;
    rating: number;
    totalReviews: number;
    stock: number;
    images: ProductImage[];
    brand: { name: string; slug: string } | null;
    category: { name: string; slug: string };
};

export type ProductResponse = {
    data: Product[];
    total: number;
    page: number;
    limit: number;
};

export async function getProducts(params: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    sort?: 'newest' | 'price_asc' | 'price_desc' | 'rating';
} = {}): Promise<ProductResponse> {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== '') query.set(key, String(value));
    });

    const response = await fetch(`/api/products?${query.toString()}`);
    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? 'Unable to load products');
    }
    return response.json();
}
