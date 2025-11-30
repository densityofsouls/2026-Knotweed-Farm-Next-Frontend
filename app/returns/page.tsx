export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-lora text-4xl md:text-5xl font-bold text-[#285A3C] mb-8">
          Return Policy
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-[#1A1A1A] mb-6">
            <em>Last Updated: {new Date().toLocaleDateString()}</em>
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Our Commitment to Quality</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              At Knotweed Farm, we stand behind the quality of every product we sell. Your satisfaction is important to us, and we want to ensure you have a positive experience with every purchase.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Return Eligibility</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              Due to the nature of cannabis products and New York State regulations, we have specific return policies:
            </p>
            <div className="bg-[#F8F7F2] rounded-lg p-6 mb-4">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">Defective Products</h3>
              <p className="text-[#1A1A1A] leading-relaxed">
                If you receive a defective product (e.g., damaged packaging, contaminated product, or product that does not match the label), please contact us within 48 hours of purchase. We will replace the product or provide a refund at our discretion.
              </p>
            </div>
            <div className="bg-[#F8F7F2] rounded-lg p-6">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">Unopened Products</h3>
              <p className="text-[#1A1A1A] leading-relaxed">
                Unopened products with intact seals may be eligible for exchange within 7 days of purchase with proof of purchase and valid ID. Products must be in their original condition and packaging.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Non-Returnable Items</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              The following items cannot be returned or exchanged:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
              <li>Opened or used products</li>
              <li>Products with broken seals or tampered packaging</li>
              <li>Products without proof of purchase</li>
              <li>Products purchased more than 7 days ago (except for defects)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">How to Initiate a Return</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              To request a return or exchange:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-[#1A1A1A] ml-4">
              <li>Contact us within the applicable timeframe</li>
              <li>Provide your proof of purchase (receipt)</li>
              <li>Describe the issue with the product</li>
              <li>Bring the product and original packaging to our retail location, or contact us for instructions</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Refund Process</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              Approved refunds will be issued in the original form of payment. Please allow 5-10 business days for refunds to appear in your account. Exchanges will be processed immediately based on product availability.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Damaged During Transport</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              If you receive a product that was damaged during transport, please do not open it. Contact us immediately with photos of the damaged packaging. We will work with you to resolve the issue promptly.
            </p>
          </section>

          <section className="mb-8 bg-[#285A3C] text-white rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Questions About Returns?</h2>
            <p className="mb-4">
              Our team is here to help. Contact us with any questions or concerns:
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
                <strong>Location:</strong> 87 E Front Street, Hancock NY 13783
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
