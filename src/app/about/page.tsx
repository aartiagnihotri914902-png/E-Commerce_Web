import Link from 'next/link';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">About Vandor</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Thoughtful essentials for modern living.</h1>
                <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
                    Vandor Luxe Market is a curated storefront concept built for a premium, accessible shopping experience. Browse the live product catalog, search by name, and explore products served through the REST API.
                </p>
                <Link href="/products" className="mt-8 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
                    Browse the catalog
                </Link>
            </div>
        </main>
    );
}
