'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { getProducts, Product } from '@/lib/api';

const PAGE_SIZE = 12;

function formatPrice(cents: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

function ProductCard({ product }: { product: Product }) {
    const image = product.images[0]?.url ?? '/images/placeholder.jpg';
    const salePrice = product.discountPrice ?? product.price;

    return (
        <Link
            href={`/products/${product.id}`}
            className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-glow dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-slate-100 dark:bg-slate-800">
                <Image src={image} alt={product.images[0]?.altText ?? product.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" unoptimized className="object-cover transition duration-500 group-hover:scale-105" />
                {product.discountPrice && <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">Sale</span>}
            </div>
            <div className="mt-4">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{product.brand?.name ?? 'Vandor collection'}</p>
                        <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{product.name}</h2>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold text-brand-600 dark:text-brand-300">{formatPrice(salePrice)}</p>
                        {product.discountPrice && <p className="text-xs text-slate-400 line-through">{formatPrice(product.price)}</p>}
                    </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{product.shortDescription}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>★ {product.rating.toFixed(1)} ({product.totalReviews})</span>
                    <span>{product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
                </div>
            </div>
        </Link>
    );
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState<'newest' | 'price_asc' | 'price_desc' | 'rating'>('newest');
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const result = await getProducts({ page, limit: PAGE_SIZE, search, sort });
            setProducts(result.data);
            setTotal(result.total);
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Unable to load products');
        } finally {
            setLoading(false);
        }
    }, [page, search, sort]);

    useEffect(() => {
        const timer = window.setTimeout(loadProducts, search ? 300 : 0);
        return () => window.clearTimeout(timer);
    }, [loadProducts, search]);

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">Catalog</p>
                        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Shop premium collections</h1>
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{total} products connected to the catalog API</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                            aria-label="Search products"
                            value={search}
                            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                            placeholder="Search products..."
                            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-800 dark:bg-slate-900"
                        />
                        <select
                            aria-label="Sort products"
                            value={sort}
                            onChange={(event) => { setSort(event.target.value as typeof sort); setPage(1); }}
                            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900"
                        >
                            <option value="newest">Newest</option>
                            <option value="price_asc">Price: low to high</option>
                            <option value="price_desc">Price: high to low</option>
                            <option value="rating">Highest rated</option>
                        </select>
                    </div>
                </header>

                {error && (
                    <div role="alert" className="mb-6 flex items-center justify-between rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                        <span>{error}</span>
                        <button onClick={loadProducts} className="font-semibold underline">Retry</button>
                    </div>
                )}

                {loading ? (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => <div key={index} className="h-96 animate-pulse rounded-[2rem] bg-slate-200 dark:bg-slate-900" />)}
                    </div>
                ) : products.length === 0 ? (
                    <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-700 dark:bg-slate-900">
                        <h2 className="text-xl font-semibold">No products found</h2>
                        <p className="mt-2 text-sm text-slate-500">Try a different search term.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
                )}

                {totalPages > 1 && (
                    <nav aria-label="Product pagination" className="mt-10 flex items-center justify-center gap-4">
                        <button disabled={page === 1} onClick={() => setPage((current) => current - 1)} className="rounded-full border border-slate-200 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800">Previous</button>
                        <span className="text-sm text-slate-500">Page {page} of {totalPages}</span>
                        <button disabled={page === totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-full border border-slate-200 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800">Next</button>
                    </nav>
                )}
            </div>
        </main>
    );
}
