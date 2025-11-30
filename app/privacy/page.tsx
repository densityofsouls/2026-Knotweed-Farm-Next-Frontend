export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-lora text-4xl md:text-5xl font-bold text-[#285A3C] mb-8">
          Cookie & Privacy Policy
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-[#1A1A1A] mb-6">
            <em>Last Updated: {new Date().toLocaleDateString()}</em>
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Introduction</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              Knotweed Farm ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and retail location.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Information We Collect</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
              <li>Make a purchase at our retail location</li>
              <li>Create an account through our third-party platform</li>
              <li>Contact us via email or phone</li>
              <li>Visit our website</li>
            </ul>
            <p className="text-[#1A1A1A] leading-relaxed mt-4">
              This information may include your name, email address, phone number, date of birth, government-issued ID information (as required by law), and purchase history.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Cookies & Tracking Technologies</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              We use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device. We use cookies to remember your age verification status and improve website functionality. You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">How We Use Your Information</h2>
            <p className="text-[#1A1A1A] leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4">
              <li>Process transactions and fulfill orders</li>
              <li>Comply with New York State cannabis regulations</li>
              <li>Communicate with you about orders and updates</li>
              <li>Improve our products and services</li>
              <li>Maintain security and prevent fraud</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Data Security</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We strive to use commercially acceptable means to protect your data but cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Your Rights</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us using the information provided below.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#285A3C] mb-4">Contact Us</h2>
            <p className="text-[#1A1A1A] leading-relaxed">
              If you have questions or concerns about this Privacy Policy, please contact us:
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
