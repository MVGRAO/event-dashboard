import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.scss';
import '../styles/layout.scss';
import { QueryClientProvider } from '@/lib/react-query';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Event & Attendee Manager',
  description: 'Manage your events and attendees with ease',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryClientProvider>
          <div className="main-layout">
            <header className="header">
              <div className="container header__content">
                <Link href="/" className="header__logo">
                  Event<span>Manager</span>
                </Link>
                {/* Add simple nav if needed */}
              </div>
            </header>

            <main className="main-content container">
              {children}
            </main>

            {/* Global Toast Container is styled in layout.scss */}
            {/* Actual toasts are rendered by individual components for simplicity in this demo */}
          </div>
        </QueryClientProvider>
      </body>
    </html>
  );
}
