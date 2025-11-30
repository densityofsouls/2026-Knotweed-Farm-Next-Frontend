'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Package, ExternalLink } from 'lucide-react';

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-[#285A3C] w-20 h-20 rounded-full flex items-center justify-center">
              <Package className="h-10 w-10 text-white" />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#285A3C] mb-4">
            Order History & Account
          </h1>

          <p className="text-lg text-[#1A1A1A] mb-8 max-w-2xl mx-auto">
            View your order history, track deliveries, and manage your account preferences through our secure customer portal.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-[#285A3C] hover:bg-[#1d4229] text-white px-10 py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl"
          >
            <Link
              href="/account"
              className="inline-flex items-center gap-3"
            >
              Access My Account
              <ExternalLink className="h-5 w-5" />
            </Link>
          </Button>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Need help with an order? Contact us at{' '}
              <a
                href="mailto:info@knotweedfarm.com"
                className="text-[#285A3C] hover:text-[#5F8F53] font-medium"
              >
                info@knotweedfarm.com
              </a>{' '}
              or call{' '}
              <a
                href="tel:5185429632"
                className="text-[#285A3C] hover:text-[#5F8F53] font-medium"
              >
                (518) 542-9632
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
