export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-lora text-4xl md:text-5xl font-bold text-[#285A3C] mb-8">
          Terms & Conditions
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-[#1A1A1A] mb-6">
            <em>Last Updated: {new Date().toLocaleDateString()}</em>
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Agreement to Terms</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              By accessing our website or purchasing products from Knotweed Farm, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not access our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Age Requirement</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              You must be at least 21 years of age to purchase cannabis products in New York State. By making a purchase, you confirm that you meet this age requirement. Valid government-issued photo identification is required for all purchases.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Product Information</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              We strive to provide accurate product descriptions, pricing, and availability information. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free. Prices and availability are subject to change without notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Purchase Limits</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              In accordance with New York State law, adults may purchase up to 3 ounces of cannabis flower or 24 grams of concentrated cannabis per transaction. We reserve the right to limit quantities and refuse service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Prohibited Activities</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              You agree not to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
              <li>Purchase products for anyone under 21 years of age</li>
              <li>Resell or distribute products obtained from us</li>
              <li>Use products in a manner inconsistent with applicable laws</li>
              <li>Provide false information or fraudulent identification</li>
              <li>Attempt to circumvent age verification measures</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Health & Safety Warnings</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              Cannabis products can impair concentration, coordination, and judgment. Do not operate vehicles or machinery under the influence. Keep all products out of reach of children and pets. If you are pregnant, nursing, or have medical conditions, consult your healthcare provider before use.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Limitation of Liability</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              Knotweed Farm shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our products or services. Your use of cannabis products is at your own risk.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Governing Law</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Changes to Terms</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of our services after changes constitutes acceptance of the modified Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Contact Information</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              Questions about these Terms should be directed to:
            </p>
            <div className="mt-4 text-[#1A1A1A]">
              <p>Knotweed Farm</p>
              <p>87 E Front Street, Hancock NY 13783</p>
              <p>Email: info@knotweedfarm.com</p>
              <p>Phone: (518) 542-9632</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
