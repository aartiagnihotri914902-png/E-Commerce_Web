import { prisma } from '@/lib/prisma';
import Link from 'next/link';

async function getProducts() {
    return prisma.product.findMany({
        take: 12,
        include: { images: true, brand: true, category: true },
        orderBy: { createdAt: 'desc' },
    });
}

export default async function ProductsPage() {
    const products = await getProducts();

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">Catalog</p>
                        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Shop premium collections</h1>
                    </div>
                    <div className="rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <p className="text-sm text-slate-600 dark:text-slate-300">Sort by newest</p>
                    </div>
                </header>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {products.map((product) => (
                        <Link key={product.id} href={`/products/${product.id}`} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-glow dark:border-slate-800 dark:bg-slate-900">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-slate-100">
                                <img src={product.images[0]?.url ?? '/images/placeholder.jpg'} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            </div>
                            <div className="mt-4">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{product.brand?.name ?? 'Brand'}</p>
                                        <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{product.name}</h2>
                                    </div>
                                    <p className="text-lg font-semibold text-brand-600 dark:text-brand-300">${(product.discountPrice ?? product.price) / 100}</p>
                                </div>
                                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{product.shortDescription}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
