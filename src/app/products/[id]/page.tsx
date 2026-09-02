'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Product } from '@/lib/api';

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`/api/products/${params.id}`)
            .then(async (response) => {
                if (!response.ok) throw new Error('Product not found');
                return response.json();
            })
            .then(setProduct)
            .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load product'));
    }, [params.id]);

    if (error) return <main className="mx-auto min-h-screen max-w-3xl px-4 py-20 text-center"><h1 className="text-2xl font-semibold">{error}</h1><Link href="/products" className="mt-5 inline-block text-brand-600 underline">Back to catalog</Link></main>;
    if (!product) return <main className="mx-auto min-h-screen max-w-7xl animate-pulse px-4 py-10"><div className="h-[28rem] rounded-[2rem] bg-slate-200 dark:bg-slate-900" /></main>;

    const image = product.images[0]?.url ?? '/images/placeholder.jpg';
    const price = product.discountPrice ?? product.price;

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
                <div className="overflow-hidden rounded-[2rem] bg-slate-100 dark:bg-slate-900"><img src={image} alt={product.name} className="h-full min-h-[24rem] w-full object-cover" /></div>
                <div className="flex flex-col justify-center">
                    <Link href="/products" className="mb-8 text-sm font-semibold text-brand-600">← Back to catalog</Link>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{product.brand?.name ?? product.category.name}</p>
                    <h1 className="mt-3 text-4xl font-semibold tracking-tight">{product.name}</h1>
                    <p className="mt-5 text-3xl font-semibold text-brand-600">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price / 100)}</p>
                    <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{product.shortDescription}</p>
                    <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">★ {product.rating.toFixed(1)} · {product.totalReviews} reviews · {product.stock > 0 ? 'In stock' : 'Out of stock'}</div>
                    <button disabled={product.stock < 1} className="mt-8 rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50">Add to cart</button>
                </div>
            </div>
        </main>
    );
}
