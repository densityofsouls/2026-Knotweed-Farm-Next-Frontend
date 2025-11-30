import { Button } from '@/components/ui/button';
import { Download, DollarSign } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="bg-gradient-to-br from-[#285A3C] to-[#1d4229] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center">
              <DollarSign className="h-8 w-8" />
            </div>
          </div>
          <h1 className="font-lora text-4xl md:text-5xl font-bold mb-4">
            Transparent Pricing
          </h1>
          <p className="text-xl opacity-90">
            Quality products at honest prices
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
        <section className="bg-white rounded-2xl p-8 md:p-12 shadow-xl mb-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#285A3C] mb-6">
            Current Product Pricing
          </h2>
          <p className="text-lg text-[#1A1A1A] mb-8 leading-relaxed">
            We believe in transparent, straightforward pricing with no hidden fees or surprises. Our pricing reflects our commitment to quality and fair value for every customer.
          </p>

          <Button
            size="lg"
            className="bg-[#285A3C] hover:bg-[#1d4229] text-white px-10 py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl"
          >
            <Download className="h-5 w-5 mr-3" />
            Download Current Price List (PDF)
          </Button>

          <p className="text-sm text-gray-600 mt-6">
            Pricing and availability subject to change. Updated weekly.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 md:p-12 shadow-xl mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#285A3C] mb-6">
            What's Included
          </h2>
          <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
            <p>
              <strong>All Taxes Included:</strong> The prices you see include all applicable New York State cannabis excise taxes and sales tax. No surprises at checkout.
            </p>
            <p>
              <strong>Lab Tested:</strong> Every product is independently tested for potency, purity, and safety as required by NYS regulations.
            </p>
            <p>
              <strong>Compliant Packaging:</strong> All products come in child-resistant, opaque packaging that meets state requirements.
            </p>
            <p>
              <strong>Product Information:</strong> Full cannabinoid profiles, strain information, and usage guidelines included with every purchase.
            </p>
          </div>
        </section>

        <section className="bg-[#F8F7F2] rounded-2xl p-8 md:p-12 border-2 border-[#285A3C]">
          <h2 className="text-2xl md:text-3xl font-bold text-[#285A3C] mb-4">
            Questions About Pricing?
          </h2>
          <p className="text-[#1A1A1A] mb-6 leading-relaxed">
            Our knowledgeable staff is here to help you find the right products for your needs and budget. Visit us in person or reach out with any questions.
          </p>
          <div className="space-y-2 text-[#1A1A1A]">
            <p>
              <strong>Phone:</strong>{' '}
              <a
                href="tel:5185429632"
                className="text-[#285A3C] hover:text-[#5F8F53] font-medium"
              >
                (518) 542-9632
              </a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:info@knotweedfarm.com"
                className="text-[#285A3C] hover:text-[#5F8F53] font-medium"
              >
                info@knotweedfarm.com
              </a>
            </p>
            <p>
              <strong>Location:</strong> 87 E Front Street, Hancock NY 13783
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
