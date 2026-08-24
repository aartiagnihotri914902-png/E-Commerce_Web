import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Vandor Luxe Market',
    description: 'A premium e-commerce experience with curated products, fast checkout, and modern shopping features.',
    icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
