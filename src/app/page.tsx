'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const featuredProducts = [
    { id: '1', title: 'Luna Travel Backpack', price: '$129', image: '/images/product-1.jpg' },
    { id: '2', title: 'Aurora Smartwatch', price: '$199', image: '/images/product-2.jpg' },
    { id: '3', title: 'Eclipse Wireless Earbuds', price: '$89', image: '/images/product-3.jpg' },
];

export default function HomePage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <section className="relative overflow-hidden py-6 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
                        <p className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-1 text-sm font-semibold text-brand-700 dark:bg-brand-900/20 dark:text-brand-200">
                            New arrivals are here
                        </p>
                        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
                            <div>
                                <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                                    Shop modern essentials built for the next-level lifestyle.
                                </motion.h1>
                                <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                                    Discover premium home, tech, and fashion collections with elegant experiences, fast checkout, and curated flash sales.
                                </motion.p>
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                                    <Link href="/products" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700">
                                        Explore products
                                    </Link>
                                    <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
                                        Learn about the brand
                                    </Link>
                                </motion.div>
                            </div>
                            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-brand-100/50 to-transparent opacity-70"></div>
                                <div className="relative grid gap-4 sm:grid-cols-2">
                                    {featuredProducts.map((product) => (
                                        <div key={product.id} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950">
                                            <Image src={product.image} alt={product.title} width={320} height={160} className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                                            <div className="mt-4">
                                                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Featured</p>
                                                <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{product.title}</h3>
                                                <p className="mt-2 text-sm font-semibold text-brand-600 dark:text-brand-300">{product.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
