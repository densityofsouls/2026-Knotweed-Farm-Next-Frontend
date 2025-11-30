import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Leaf, BookOpen, ShoppingBag } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-b from-white to-[#F8F7F2] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="relative h-[400px] md:h-[600px]">
              <Image
                src="/farm-hero-real.jpg"
                alt="Knotweed Farm landscape in the Western Catskills"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
                <h1 className="font-lora text-5xl md:text-7xl font-bold mb-4">
                  Knotweed Farm
                </h1>
                <p className="text-xl md:text-3xl mb-8 font-light tracking-wide">
                  Cultivated in the Western Catskills
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#285A3C] hover:bg-[#1d4229] text-white px-10 py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl"
                >
                  <Link href="/products">Shop Now</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-[#7A5E44] font-medium">
              For adults 21+ only. Valid ID required.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-lora text-3xl md:text-4xl font-bold text-[#285A3C] mb-4">
              Rooted in Nature. Guided by Quality.
            </h2>
            <p className="text-lg text-[#1A1A1A] max-w-2xl mx-auto">
              A responsible, legal, adult-use cannabis experience from the heart of Hancock, New York.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              href="/products"
              className="group bg-[#F8F7F2] rounded-2xl p-8 hover:shadow-lg transition-all border-2 border-transparent hover:border-[#5F8F53]"
            >
              <div className="bg-[#285A3C] w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Leaf className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Premium Products
              </h3>
              <p className="text-[#1A1A1A] leading-relaxed">
                Browse our carefully curated selection of cannabis products, cultivated with care in the Western Catskills.
              </p>
            </Link>

            <Link
              href="/education"
              className="group bg-[#F8F7F2] rounded-2xl p-8 hover:shadow-lg transition-all border-2 border-transparent hover:border-[#5F8F53]"
            >
              <div className="bg-[#285A3C] w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Cannabis Education
              </h3>
              <p className="text-[#1A1A1A] leading-relaxed">
                Learn about responsible cannabis use, product types, and New York State regulations.
              </p>
            </Link>

            <Link
              href="/orders"
              className="group bg-[#F8F7F2] rounded-2xl p-8 hover:shadow-lg transition-all border-2 border-transparent hover:border-[#5F8F53]"
            >
              <div className="bg-[#285A3C] w-14 h-14 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Easy Ordering
              </h3>
              <p className="text-[#1A1A1A] leading-relaxed">
                Browse products, place orders, and pick up at our Hancock location. Simple and convenient.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F8F7F2]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-lora text-3xl md:text-4xl font-bold text-[#285A3C] mb-6">
                Where Agriculture Meets Modern Wellness
              </h2>
              <p className="text-lg text-[#1A1A1A] leading-relaxed mb-6">
                At Knotweed Farm, we honor the agricultural traditions of the Western Catskills while embracing responsible cannabis cultivation. Our commitment to quality, community, and compliance ensures every product meets the highest standards.
              </p>
              <Button
                asChild
                variant="outline"
                className="border-2 border-[#285A3C] text-[#285A3C] hover:bg-[#285A3C] hover:text-white rounded-xl px-8 py-6 text-lg"
              >
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/about-preview.jpg"
                alt="Knotweed Farm cultivation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
