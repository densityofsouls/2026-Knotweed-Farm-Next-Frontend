import { Scale, ShieldCheck, AlertTriangle, Home } from 'lucide-react';

export default function NYSLawsPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="bg-gradient-to-br from-[#285A3C] to-[#1d4229] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Scale className="h-16 w-16 mx-auto mb-6" />
          <h1 className="font-lora text-4xl md:text-5xl font-bold mb-4">
            New York State Cannabis Laws
          </h1>
          <p className="text-xl opacity-90">
            Understanding your rights and responsibilities
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Legal Adult Use
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
              <p>
                <strong>Age Requirement:</strong> You must be 21 years or older to purchase, possess, or consume adult-use cannabis in New York State.
              </p>
              <p>
                <strong>Purchase Limits:</strong> Adults 21+ may purchase up to 3 ounces of cannabis flower or up to 24 grams of concentrated cannabis products per transaction from licensed dispensaries.
              </p>
              <p>
                <strong>Possession Limits:</strong> Adults may possess up to 3 ounces of cannabis for personal use outside of their home. At home, adults may possess up to 5 pounds of cannabis.
              </p>
              <p>
                <strong>Home Cultivation:</strong> Adults may grow up to 3 mature and 3 immature cannabis plants for personal use, with a maximum of 6 mature and 6 immature plants per household.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Home className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Where You Can Consume
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                  Permitted Locations
                </h3>
                <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
                  <li>Private residences (with property owner permission)</li>
                  <li>Anywhere tobacco smoking is currently allowed under the NY Clean Indoor Air Act</li>
                  <li>Licensed on-site consumption locations (when available)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                  Prohibited Locations
                </h3>
                <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
                  <li>Schools and school grounds</li>
                  <li>Workplaces (unless employer permits)</li>
                  <li>Inside motor vehicles</li>
                  <li>Public indoor spaces where smoking is prohibited</li>
                  <li>Within 100 feet of a school</li>
                </ul>
              </div>

              <div className="bg-[#F8F7F2] rounded-lg p-4">
                <p className="text-sm text-[#1A1A1A]">
                  <strong>Note:</strong> Private property owners, landlords, and employers may establish their own cannabis policies and restrictions.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="h-8 w-8 text-[#285A3C]" />
            <h2 className="font-lora text-3xl font-bold text-[#285A3C]">
              Important Prohibitions
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-md border-l-4 border-red-500">
            <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
              <p>
                <strong>Driving Under the Influence:</strong> It is illegal to drive while impaired by cannabis. Penalties include fines, license suspension, and potential jail time.
              </p>
              <p>
                <strong>Providing to Minors:</strong> It is illegal to provide cannabis to anyone under 21 years of age. Severe penalties apply.
              </p>
              <p>
                <strong>Unlicensed Sales:</strong> Selling cannabis without a state license is illegal and subject to criminal penalties.
              </p>
              <p>
                <strong>Public Consumption Violations:</strong> Consuming cannabis in prohibited public spaces may result in fines.
              </p>
              <p>
                <strong>Transporting Out of State:</strong> It is illegal to transport cannabis across state lines, even to states where it is legal.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h2 className="font-lora text-2xl font-bold text-[#285A3C] mb-4">
              Employment & Housing
            </h2>
            <div className="space-y-4 text-[#1A1A1A] leading-relaxed">
              <p>
                <strong>Employment Rights:</strong> Employers generally cannot discriminate against employees for legal cannabis use outside of work hours. However, employers may maintain drug-free workplace policies and restrict use during work hours.
              </p>
              <p>
                <strong>Housing Rights:</strong> Landlords cannot prohibit tenants from consuming cannabis in permitted forms within their residence, but they may restrict smoking and require use of smokeless consumption methods.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h2 className="font-lora text-2xl font-bold text-[#285A3C] mb-4">
              Medical Cannabis Program
            </h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              New York also operates a separate Medical Cannabis Program for patients with qualifying conditions. Medical cannabis patients have additional protections and access to higher potency products. For more information about the medical program, visit the NYS Office of Cannabis Management website.
            </p>
          </div>
        </section>

        <section className="bg-[#285A3C] text-white rounded-2xl p-8 md:p-12">
          <h2 className="font-lora text-2xl md:text-3xl font-bold mb-6">
            Additional Resources
          </h2>
          <div className="space-y-4">
            <p>
              <strong>NYS Office of Cannabis Management</strong>
              <br />
              Website:{' '}
              <a
                href="https://cannabis.ny.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5F8F53] transition-colors underline"
              >
                cannabis.ny.gov
              </a>
              <br />
              Email: info@ocm.ny.gov
            </p>
            <p className="text-sm opacity-90 pt-4 border-t border-white/20">
              This page provides general information about New York cannabis laws and is not legal advice. Laws and regulations are subject to change. For specific legal questions, consult with a qualified attorney.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
