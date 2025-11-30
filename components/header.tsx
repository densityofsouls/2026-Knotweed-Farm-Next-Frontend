'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG, ALLLEAVES_CONFIG } from '@/lib/config';
import { ShoppingCartButton } from '@/components/shopping-cart';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

const navLinks = [
  { href: '/products', label: 'Products' },
  { href: '/orders', label: 'Orders' },
  { href: '/about', label: 'About Us' },
  { href: '/education', label: 'Education' },
  { href: '/account', label: 'My Account' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsAuthenticated(!!session);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="bg-[#5A3FF6] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-medium">
            NYS License #: {SITE_CONFIG.licenseNumber}
          </span>
          <span className="hidden lg:block font-medium text-center">
            For Use Only By Adults 21 Years Of Age Or Older
          </span>
          <span className="font-medium">
            Retail Location: {SITE_CONFIG.address}
          </span>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`}
              className="flex items-center gap-2 text-[#285A3C] hover:text-[#5F8F53] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">{SITE_CONFIG.phone}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-2 text-[#285A3C] hover:text-[#5F8F53] transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">{SITE_CONFIG.email}</span>
            </a>
          </div>
          <span className="hidden md:block text-gray-600">
            {SITE_CONFIG.address}
          </span>
        </div>
      </div>

      <nav className="bg-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Knotweed Farm"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1A1A1A] hover:text-[#285A3C] font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <ShoppingCartButton />

            {isAuthenticated ? (
              <Button
                onClick={handleSignOut}
                className="bg-[#5A3FF6] hover:bg-[#4830d4] text-white rounded-lg px-6"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            ) : (
              <Button
                asChild
                className="bg-[#5A3FF6] hover:bg-[#4830d4] text-white rounded-lg px-6"
              >
                <Link href="/account">
                  <User className="mr-2 h-4 w-4" />
                  Sign In
                </Link>
              </Button>
            )}

            <button
              className="md:hidden text-[#285A3C]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#1A1A1A] hover:text-[#285A3C] font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
