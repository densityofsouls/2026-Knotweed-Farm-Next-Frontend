import './globals.css';
import type { Metadata } from 'next';
import { Inter, Lora } from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AgeGate } from '@/components/age-gate';
import { AdminLoginButton } from '@/components/admin-login-button';
import { Toaster } from '@/components/ui/toaster';
import { SITE_CONFIG } from '@/lib/config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.siteName} - NYS Licensed Cannabis Dispensary`,
  description: 'Cultivated in the Western Catskills. NYS licensed cannabis dispensary offering quality adult-use cannabis products.',
  keywords: 'cannabis, dispensary, Hancock NY, New York cannabis, Knotweed Farm',
  metadataBase: new URL('https://knotweedfarm.com'),
  openGraph: {
    title: `${SITE_CONFIG.siteName}`,
    description: 'Cultivated in the Western Catskills.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  themeColor: '#285A3C',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className={`${inter.className} flex flex-col min-h-screen bg-[#F8F7F2]`}>
        <AgeGate />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <AdminLoginButton />
        <Toaster />
      </body>
    </html>
  );
}
