import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <div className="bg-gradient-to-br from-[#285A3C] to-[#1d4229] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-lora text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-xl opacity-90">
            We're here to help
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-lora text-3xl font-bold text-[#285A3C] mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-[#285A3C] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#285A3C] mb-2">
                      Visit Us
                    </h3>
                    <p className="text-[#1A1A1A] leading-relaxed">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-[#285A3C] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#285A3C] mb-2">
                      Call Us
                    </h3>
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`}
                      className="text-[#285A3C] hover:text-[#5F8F53] text-lg font-medium transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-[#285A3C] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#285A3C] mb-2">
                      Email Us
                    </h3>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#285A3C] hover:text-[#5F8F53] text-lg font-medium transition-colors break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-[#285A3C] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#285A3C] mb-2">
                      Store Hours
                    </h3>
                    <div className="text-[#1A1A1A] space-y-1">
                      <p className="font-semibold">Open 7 Days a Week</p>
                      <p>Monday - Saturday: 11:00 AM - 6:00 PM</p>
                      <p>Sunday: 11:00 AM - 4:00 PM</p>
                      <p className="text-sm text-gray-600 pt-2">
                        Hours subject to change on holidays
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-lora text-3xl font-bold text-[#285A3C] mb-8">
              Find Us
            </h2>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img
                src="/storefront.png"
                alt="Knotweed Farm Storefront at 87 E Front St, Hancock, NY"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="mt-8 bg-[#285A3C] text-white rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">
                Important Reminder
              </h3>
              <p className="leading-relaxed">
                Valid government-issued photo ID showing you are 21+ years of age is required for all visits and purchases. We are licensed by the New York State Office of Cannabis Management (License #: {SITE_CONFIG.licenseNumber}).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl text-center">
          <h2 className="font-lora text-3xl font-bold text-[#285A3C] mb-4">
            We're Here to Help
          </h2>
          <p className="text-lg text-[#1A1A1A] max-w-2xl mx-auto">
            Whether you have questions about our products, need assistance with an order, or want to learn more about cannabis, our knowledgeable team is ready to assist you. We look forward to serving you!
          </p>
        </div>
      </div>
    </div>
  );
}
