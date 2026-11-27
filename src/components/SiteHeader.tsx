'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function SiteHeader() {
    const [cartCount, setCartCount] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const updateCart = () => {
            try {
                const cart = JSON.parse(localStorage.getItem('vandor-cart') ?? '[]') as { quantity: number }[];
                setCartCount(cart.reduce((total, item) => total + item.quantity, 0));
            } catch {
                setCartCount(0);
            }
        };
        updateCart();
        window.addEventListener('vandor-cart-updated', updateCart);
        window.addEventListener('storage', updateCart);
        return () => {
            window.removeEventListener('vandor-cart-updated', updateCart);
            window.removeEventListener('storage', updateCart);
        };
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-3" aria-label="Vandor home">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">V</span>
                    <span>
                        <span className="block text-lg font-bold leading-none tracking-tight">VANDOR</span>
                        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] text-slate-500">Luxe Market</span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
                    <Link href="/" className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">Home</Link>
                    <Link href="/products" className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">Shop</Link>
                    <Link href="/about" className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">Our story</Link>
                </nav>

                <div className="flex items-center gap-2">
                    <Link href="/products" aria-label="Search products" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 transition hover:border-slate-400 dark:border-slate-800">
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
                    </Link>
                    <Link href="/cart" aria-label={`Shopping cart with ${cartCount} items`} className="relative grid h-11 w-11 place-items-center rounded-full border border-slate-200 transition hover:border-slate-400 dark:border-slate-800">
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
                        {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">{cartCount}</span>}
                    </Link>
                    <button onClick={() => setMenuOpen((open) => !open)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 md:hidden dark:border-slate-800" aria-label="Toggle menu" aria-expanded={menuOpen}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
                    </button>
                </div>
            </div>
            {menuOpen && (
                <nav className="border-t border-slate-100 px-4 py-4 md:hidden dark:border-slate-800" aria-label="Mobile navigation">
                    <div className="mx-auto flex max-w-7xl flex-col gap-3">
                        <Link onClick={() => setMenuOpen(false)} href="/" className="rounded-xl px-3 py-2 text-sm font-medium">Home</Link>
                        <Link onClick={() => setMenuOpen(false)} href="/products" className="rounded-xl px-3 py-2 text-sm font-medium">Shop</Link>
                        <Link onClick={() => setMenuOpen(false)} href="/about" className="rounded-xl px-3 py-2 text-sm font-medium">Our story</Link>
                    </div>
                </nav>
            )}
        </header>
    );
}
