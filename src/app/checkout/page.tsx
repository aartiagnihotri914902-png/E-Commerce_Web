'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type CartItem = { id: string; name: string; price: number; quantity: number };

export default function CheckoutPage() {
    const [items, setItems] = useState<CartItem[]>([]);
    const [complete, setComplete] = useState(false);

    useEffect(() => {
        try { setItems(JSON.parse(localStorage.getItem('vandor-cart') ?? '[]')); } catch { setItems([]); }
    }, []);

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = subtotal >= 15000 ? 0 : 1200;

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        localStorage.removeItem('vandor-cart');
        window.dispatchEvent(new Event('vandor-cart-updated'));
        setComplete(true);
    }

    if (complete) {
        return (
            <main className="grid min-h-[70vh] place-items-center bg-[#f7f7f4] px-4 dark:bg-slate-950">
                <div className="max-w-lg text-center"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div><h1 className="mt-6 text-4xl font-semibold">Order confirmed</h1><p className="mt-4 leading-7 text-slate-500">Thank you. Your demo order has been received and is ready for fulfillment.</p><Link href="/products" className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white">Continue shopping</Link></div>
            </main>
        );
    }

    if (items.length === 0) {
        return <main className="grid min-h-[70vh] place-items-center px-4 text-center"><div><h1 className="text-3xl font-semibold">Nothing to check out</h1><Link href="/products" className="mt-6 inline-block text-sm font-semibold underline">Return to shop</Link></div></main>;
    }

    return (
        <main className="min-h-screen bg-[#f7f7f4] px-4 py-12 dark:bg-slate-950 sm:px-6 lg:px-8">
            <form onSubmit={submit} className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_380px]">
                <div className="rounded-[1.75rem] bg-white p-6 dark:bg-slate-900 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Secure checkout</p><h1 className="mt-3 text-3xl font-semibold">Delivery details</h1>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-semibold">First name<input required name="firstName" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                        <label className="text-sm font-semibold">Last name<input required name="lastName" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                        <label className="text-sm font-semibold sm:col-span-2">Email address<input required type="email" name="email" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                        <label className="text-sm font-semibold sm:col-span-2">Street address<input required name="address" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                        <label className="text-sm font-semibold">City<input required name="city" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                        <label className="text-sm font-semibold">Postal code<input required name="postalCode" className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950"/></label>
                    </div>
                </div>
                <aside className="h-fit rounded-[1.75rem] bg-slate-950 p-6 text-white lg:sticky lg:top-28">
                    <h2 className="text-lg font-semibold">Payment summary</h2><div className="mt-6 space-y-4 text-sm text-slate-300"><div className="flex justify-between"><span>{items.reduce((t, i) => t + i.quantity, 0)} items</span><span>${(subtotal / 100).toFixed(2)}</span></div><div className="flex justify-between"><span>Shipping</span><span>{shipping ? `$${(shipping / 100).toFixed(2)}` : 'Free'}</span></div></div><div className="mt-6 flex justify-between border-t border-white/10 pt-5 text-lg font-semibold"><span>Total</span><span>${((subtotal + shipping) / 100).toFixed(2)}</span></div>
                    <button type="submit" className="mt-6 w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950">Place demo order</button><p className="mt-3 text-center text-[11px] text-slate-500">Demo checkout — no payment will be charged</p>
                </aside>
            </form>
        </main>
    );
}
