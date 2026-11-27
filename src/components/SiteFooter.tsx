import Link from 'next/link';

export default function SiteFooter() {
    return (
        <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
                    <div>
                        <p className="text-xl font-bold tracking-tight">VANDOR</p>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">Considered essentials for modern living, selected for quality, utility, and enduring style.</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Discover</p>
                        <div className="mt-4 flex flex-col gap-3 text-sm"><Link href="/products">All products</Link><Link href="/about">About Vandor</Link></div>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Customer care</p>
                        <div className="mt-4 flex flex-col gap-3 text-sm"><span>Shipping & returns</span><span>Privacy policy</span><span>Support</span></div>
                    </div>
                </div>
                <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                    <p>© {new Date().getFullYear()} Vandor Luxe Market</p>
                    <p>Secure checkout · Free shipping over $150</p>
                </div>
            </div>
        </footer>
    );
}
