'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type CartItem = { id: string; name: string; price: number; image: string; quantity: number };

function money(cents: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}

export default function CartPage() {
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        try { setItems(JSON.parse(localStorage.getItem('vandor-cart') ?? '[]')); } catch { setItems([]); }
    }, []);

    const save = (next: CartItem[]) => {
        setItems(next);
        localStorage.setItem('vandor-cart', JSON.stringify(next));
        window.dispatchEvent(new Event('vandor-cart-updated'));
    };

    const changeQuantity = (id: string, quantity: number) => {
        if (quantity < 1) return save(items.filter((item) => item.id !== id));
        save(items.map((item) => item.id === id ? { ...item, quantity } : item));
    };

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 15000 ? 0 : 1200;

    return (
        <main className="min-h-screen bg-[#f7f7f4] px-4 py-12 dark:bg-slate-950 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Your selection</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight">Shopping cart</h1>
                {items.length === 0 ? (
                    <div className="mt-10 rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-800 dark:bg-slate-900">
                        <h2 className="text-xl font-semibold">Your cart is waiting</h2>
                        <p className="mt-2 text-sm text-slate-500">Explore the collection and add something considered.</p>
                        <Link href="/products" className="mt-6 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white">Browse products</Link>
                    </div>
                ) : (
                    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
                        <div className="overflow-hidden rounded-[1.75rem] bg-white dark:bg-slate-900">
                            {items.map((item) => (
                                <div key={item.id} className="grid grid-cols-[100px_1fr_auto] gap-4 border-b border-slate-100 p-5 last:border-0 dark:border-slate-800 sm:grid-cols-[140px_1fr_auto]">
                                    <div className="relative h-28 overflow-hidden rounded-2xl bg-slate-100 sm:h-36"><Image src={item.image} alt={item.name} fill sizes="140px" unoptimized className="object-cover"/></div>
                                    <div className="py-1"><p className="font-semibold">{item.name}</p><p className="mt-2 text-sm text-slate-500">In stock</p><div className="mt-5 inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700"><button onClick={() => changeQuantity(item.id, item.quantity - 1)} className="h-9 w-9" aria-label="Decrease quantity">−</button><span className="w-8 text-center text-sm">{item.quantity}</span><button onClick={() => changeQuantity(item.id, item.quantity + 1)} className="h-9 w-9" aria-label="Increase quantity">+</button></div></div>
                                    <div className="flex flex-col items-end justify-between py-1"><p className="font-semibold">{money(item.price * item.quantity)}</p><button onClick={() => save(items.filter((entry) => entry.id !== item.id))} className="text-xs text-slate-400 underline underline-offset-4">Remove</button></div>
                                </div>
                            ))}
                        </div>
                        <aside className="rounded-[1.75rem] bg-slate-950 p-6 text-white lg:sticky lg:top-28">
                            <h2 className="text-lg font-semibold">Order summary</h2>
                            <div className="mt-6 space-y-4 text-sm"><div className="flex justify-between text-slate-300"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="flex justify-between text-slate-300"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div></div>
                            <div className="mt-6 flex justify-between border-t border-white/10 pt-5 text-lg font-semibold"><span>Total</span><span>{money(subtotal + shipping)}</span></div>
                            <Link href="/checkout" className="mt-6 flex w-full justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950">Continue to checkout</Link>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}
