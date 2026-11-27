'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { catalogProducts } from '@/data/catalog';

const categories = [
    { name: 'Electronics', image: 'photo-1498049794561-7780e7231661' },
    { name: 'Fashion', image: 'photo-1445205170230-053b83016050' },
    { name: 'Home', image: 'photo-1618221195710-dd6b41faaea6' },
];

function money(cents: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

export default function HomePage() {
    const featured = catalogProducts.filter((product) => product.isFeatured).slice(0, 4);

    return (
        <main className="overflow-hidden bg-[#f7f7f4] text-slate-950 dark:bg-slate-950 dark:text-white">
            <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
                <div className="relative isolate min-h-[620px] overflow-hidden rounded-[2rem] bg-[#dfe5dc] px-6 py-16 sm:px-12 lg:flex lg:items-center lg:px-16">
                    <div className="absolute right-[-12%] top-[-18%] h-[700px] w-[58%] rounded-full bg-[#c8d2c1] blur-3xl" />
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 max-w-xl">
                        <p className="inline-flex rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em]">The Autumn Edit · 2026</p>
                        <h1 className="mt-7 text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-7xl">Objects for<br />better living.</h1>
                        <p className="mt-7 max-w-md text-base leading-7 text-slate-700">A considered collection of everyday essentials, selected for enduring design and exceptional quality.</p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link href="/products" className="rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-brand-700">Shop the collection</Link>
                            <Link href="/about" className="rounded-full border border-slate-950/20 bg-white/60 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1">Discover Vandor</Link>
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 60, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.15 }} className="relative mx-auto mt-12 h-[390px] w-full max-w-[520px] lg:absolute lg:right-10 lg:top-10 lg:mt-0 lg:h-[540px]">
                        <div className="absolute inset-5 rotate-3 rounded-[42%] border border-white/60" />
                        <Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=90" alt="Curated contemporary fashion collection" fill sizes="(max-width: 1024px) 90vw, 520px" priority className="rounded-[18rem] object-cover shadow-[0_30px_80px_rgba(44,55,44,0.25)]" />
                    </motion.div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mb-9 flex items-end justify-between">
                    <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Curated for you</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Shop by category</h2></div>
                    <Link href="/products" className="hidden text-sm font-semibold underline decoration-slate-300 underline-offset-8 sm:block">View all</Link>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                    {categories.map((category, index) => (
                        <motion.div key={category.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                            <Link href={`/products?category=${category.name.toLowerCase()}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-200">
                                <Image src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=86`} alt={category.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 p-7 text-white"><p className="text-xs uppercase tracking-[0.2em] text-white/70">Explore</p><h3 className="mt-2 text-2xl font-semibold">{category.name}</h3></div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="bg-white py-20 dark:bg-slate-900">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-9 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600">Most wanted</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Featured this week</h2></div><Link href="/products" className="text-sm font-semibold underline decoration-slate-300 underline-offset-8">Explore all</Link></div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featured.map((product) => (
                            <Link key={product.id} href={`/products/${product.id}`} className="group">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-100">
                                    <Image src={product.images[0].url} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                                    {product.discountPrice && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-sm">Sale</span>}
                                </div>
                                <div className="mt-4 flex items-start justify-between gap-3"><div><p className="text-xs text-slate-400">{product.brand?.name}</p><h3 className="mt-1 font-semibold">{product.name}</h3></div><p className="font-semibold">{money(product.discountPrice ?? product.price)}</p></div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="grid items-center gap-10 rounded-[2rem] bg-slate-950 px-6 py-12 text-white sm:px-12 lg:grid-cols-[1fr_0.8fr]">
                    <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-300">The Vandor standard</p><h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight">Quality you can feel. Service you can trust.</h2></div>
                    <div className="grid grid-cols-3 gap-4 text-center"><div><p className="text-2xl font-semibold">30-day</p><p className="mt-2 text-xs text-slate-400">Easy returns</p></div><div><p className="text-2xl font-semibold">Free</p><p className="mt-2 text-xs text-slate-400">Shipping $150+</p></div><div><p className="text-2xl font-semibold">24/7</p><p className="mt-2 text-xs text-slate-400">Support</p></div></div>
                </div>
            </section>
        </main>
    );
}
