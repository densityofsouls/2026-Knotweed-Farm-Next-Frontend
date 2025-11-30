import { Leaf, Shield, BookOpen, AlertCircle } from 'lucide-react';

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="bg-[#285A3C] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold mb-4">
            Cannabis Education
          </h1>
          <p className="text-xl opacity-90">
            Knowledge empowers responsible use
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Understanding Cannabis
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                  Product Types
                </h3>
                <p className="text-[#1A1A1A] leading-relaxed mb-4">
                  Cannabis products come in various forms, each with different characteristics and methods of consumption:
                </p>
                <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
                  <li><strong>Flower:</strong> Traditional dried cannabis buds for smoking or vaporizing</li>
                  <li><strong>Edibles:</strong> Cannabis-infused foods and beverages with delayed onset</li>
                  <li><strong>Concentrates:</strong> Highly potent extracts in various forms</li>
                  <li><strong>Topicals:</strong> Lotions and balms for localized application</li>
                  <li><strong>Tinctures:</strong> Liquid extracts taken orally or sublingually</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                  Cannabinoids & Effects
                </h3>
                <p className="text-[#1A1A1A] leading-relaxed">
                  Cannabis contains hundreds of compounds, but THC and CBD are the most well-known. THC is the primary psychoactive compound, while CBD is non-intoxicating. Different strains and products offer varying ratios and effects. Start with low doses and wait to understand how products affect you before consuming more.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Responsible Use
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
              <p>
                <strong>Start Low, Go Slow:</strong> Especially with edibles and new products, begin with the lowest dose and wait at least 2 hours before consuming more.
              </p>
              <p>
                <strong>Do Not Drive:</strong> Cannabis impairs coordination and judgment. Never operate a vehicle or machinery under the influence.
              </p>
              <p>
                <strong>Keep Secure:</strong> Store all cannabis products in child-resistant containers, out of reach of children and pets.
              </p>
              <p>
                <strong>Know Your Limits:</strong> Everyone's tolerance is different. Pay attention to how products affect you personally.
              </p>
              <p>
                <strong>Medical Conditions:</strong> Consult with your healthcare provider if you have medical conditions or take medications.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              New York State Regulations
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
              <p>
                <strong>Age Requirement:</strong> You must be 21 years or older to purchase, possess, or consume adult-use cannabis in New York State.
              </p>
              <p>
                <strong>Purchase Limits:</strong> Adults may purchase up to 3 ounces of cannabis flower or 24 grams of concentrated cannabis per transaction.
              </p>
              <p>
                <strong>Public Consumption:</strong> Cannabis may be consumed anywhere tobacco smoking is allowed, with certain restrictions. It is prohibited where smoking is banned.
              </p>
              <p>
                <strong>Workplace & Housing:</strong> Employers and landlords may have their own cannabis policies. Private property owners can prohibit consumption on their premises.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Resources & Support
            </h2>
          </div>
          <div className="bg-[#285A3C] text-white rounded-xl p-8 shadow-md">
            <div className="space-y-4">
              <p>
                <strong>NYS Office of Cannabis Management:</strong>
                <br />
                <a
                  href="https://cannabis.ny.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5F8F53] transition-colors underline"
                >
                  cannabis.ny.gov
                </a>
              </p>
              <p>
                <strong>NYS HOPELINE (Substance Use Support):</strong>
                <br />
                Call: 1-877-8-HOPENY (467369)
                <br />
                Text: HOPENY (467369)
              </p>
              <p>
                <strong>Emergency Services:</strong>
                <br />
                For any cannabis-related medical emergency, call 911 immediately.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
