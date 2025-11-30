import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';

const footerLinks = [
  { href: '/privacy', label: 'Cookie & Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/returns', label: 'Return Policy' },
  { href: '/nys-cannabis-laws', label: 'NYS Cannabis Laws' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact Us' },
];

export function Footer() {
  return (
    <footer className="bg-[#285A3C] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{SITE_CONFIG.siteName}</h3>
            <p className="text-sm opacity-90 mb-2">{SITE_CONFIG.address}</p>
            <p className="text-sm opacity-90 mb-1">Phone: {SITE_CONFIG.phone}</p>
            <p className="text-sm opacity-90">Email: {SITE_CONFIG.email}</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-[#5F8F53] transition-colors opacity-90 hover:opacity-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="bg-gradient-to-br from-yellow-400 via-yellow-300 to-amber-300 rounded-2xl p-8 mb-6 shadow-xl border-2 border-yellow-500/30">
            <h4 className="text-lg font-bold mb-4 text-center text-black tracking-tight">
              NYS Cannabis Use Warning
            </h4>
            <div className="text-sm leading-relaxed space-y-3 text-black/90">
              <p>
                <strong className="text-black">Cannabis can impair concentration, coordination, and judgment.</strong> Do not operate a vehicle or machinery under the influence of cannabis. Keep out of reach of children. For use only by adults 21 years of age or older.
              </p>
              <p>
                If you or someone you know is experiencing a cannabis-related medical emergency, <strong className="text-black">call 911 immediately</strong>.
              </p>
              <p>
                If you or someone you know is struggling with substance use, call the <strong className="text-black">NYS HOPELINE at 1-877-8-HOPENY (467369)</strong> or text <strong className="text-black">HOPENY (467369)</strong> for help.
              </p>
              <p className="pt-2 border-t border-black/10 mt-4">
                Licensed by the <strong className="text-black">New York State Office of Cannabis Management</strong>.
              </p>
            </div>
          </div>

          <div className="text-center text-xs opacity-75">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.siteName}. All rights reserved.</p>
            <p className="mt-1">NYS License #: {SITE_CONFIG.licenseNumber}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
