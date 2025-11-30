import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="bg-[#285A3C] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl opacity-90">
            Find answers to common questions
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                What do I need to purchase cannabis at Knotweed Farm?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                You must be at least 21 years old and present a valid government-issued photo ID (driver's license, passport, or state ID). We verify all IDs before completing any sale.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                How much cannabis can I purchase at one time?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                New York State law allows adults 21+ to purchase up to 3 ounces of cannabis flower or up to 24 grams of concentrated cannabis products per transaction.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Do you accept credit cards?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                We are a cash-only business. For your convenience, we have an ATM on site.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Are your products tested?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                Yes! All cannabis products sold in New York State must be tested by independent, state-licensed laboratories. Tests verify potency, check for contaminants (pesticides, heavy metals, microbials), and ensure product safety. Lab results are available for all products.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Can I return or exchange products?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                Unopened products with intact seals may be eligible for exchange within 7 days with proof of purchase. Defective products can be returned within 48 hours. See our Return Policy page for full details.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Where can I consume cannabis legally?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                You can consume cannabis anywhere tobacco smoking is allowed under NY law, including private residences (with permission). You cannot consume in schools, most workplaces, motor vehicles, or public indoor spaces where smoking is prohibited. Visit our NYS Cannabis Laws page for more details.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                I'm new to cannabis. What should I try first?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                We recommend starting with low-dose products and waiting to see how they affect you before consuming more. Our staff can help you select appropriate products based on your experience level and preferences. Visit our Education page to learn more, or speak with our knowledgeable team in-store.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Do you offer delivery?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                Not at this time, but we hope to when the laws allow it more accessibly.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                Can I travel with cannabis products?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                Cannabis remains illegal under federal law, so transporting it across state lines (even to states where it's legal) is prohibited. Keep cannabis in its original, sealed packaging and store it securely during transport within New York State. Never consume cannabis while driving.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                How should I store cannabis products?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                Store all cannabis products in a cool, dry place away from direct sunlight. Keep products in their original child-resistant packaging and out of reach of children and pets. Proper storage helps maintain product quality and safety.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-11">
              <AccordionTrigger className="text-left text-lg font-semibold text-[#285A3C]">
                What's the difference between THC and CBD?
              </AccordionTrigger>
              <AccordionContent className="text-[#1A1A1A] leading-relaxed">
                THC (tetrahydrocannabinol) is the primary psychoactive compound in cannabis that produces the "high" feeling. CBD (cannabidiol) is non-intoxicating and does not produce a high. Both have different effects and potential benefits. Our staff can help you understand which products may be right for you.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="mt-12 bg-[#285A3C] text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="mb-6 text-lg">
            Our knowledgeable team is here to help.
          </p>
          <div className="space-y-2">
            <p>
              <strong>Phone:</strong>{' '}
              <a href="tel:5185429632" className="hover:text-[#5F8F53] transition-colors">
                (518) 542-9632
              </a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:info@knotweedfarm.com" className="hover:text-[#5F8F53] transition-colors">
                info@knotweedfarm.com
              </a>
            </p>
            <p>
              <strong>Visit Us:</strong> 87 E Front Street, Hancock NY 13783
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
