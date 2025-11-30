export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/about-hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-lora text-5xl md:text-6xl font-bold text-white text-center px-4">
            About Knotweed Farm
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <section className="mb-16">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-[#285A3C] mb-6">
            Premium Organic Cannabis
          </h2>
          <div className="prose prose-lg text-[#1A1A1A] leading-relaxed space-y-4">
            <p>
              Knotweed Farm is a licensed cannabis cultivator and retailer dedicated to providing premium, legal cannabis products to New York residents. We prioritize sustainable growing methods and high-quality standards to ensure the best experience for our customers. Our partnership with Top Tier Reserve guarantees exceptional flower and concentrates that meet the highest industry benchmarks. At Knotweed Farms, we understand that the finest cannabis begins with the healthiest plants. That is why our Top Tier Reserve is grown exclusively using organic farming practices, ensuring that every bud is free from harmful pesticides and synthetic fertilizers. Our dedication to organic cultivation not only protects the environment but also enhances the natural flavors and potency of our cannabis, providing you with a cleaner, more enjoyable experience.
            </p>
            <p>
              Located in the scenic Western Catskills in Delaware County in the Southern Tier region of New York, our cannabis farm uses only environmentally responsible practices and advanced cultivation technology to grow cannabis safely and responsibly. We are proud to serve the community with products that are fully compliant with NYS regulations. Our plants are watered by the mighty Delaware River in the Upper Delaware Watershed, and adjacent to the National Park Service's Upper Delaware Scenic and Recreational River region.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-[#285A3C] mb-6">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F8F7F2] rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Quality First
              </h3>
              <p className="text-[#1A1A1A]">
                We maintain the highest standards in cultivation, processing, and product selection to ensure every purchase meets our rigorous quality criteria.
              </p>
            </div>

            <div className="bg-[#F8F7F2] rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Community Focused
              </h3>
              <p className="text-[#1A1A1A]">
                As a locally-owned business, we're invested in the Hancock community and the broader Western Catskills region.
              </p>
            </div>

            <div className="bg-[#F8F7F2] rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Compliance & Safety
              </h3>
              <p className="text-[#1A1A1A]">
                We strictly adhere to all New York State cannabis regulations, ensuring a safe and legal experience for every customer.
              </p>
            </div>

            <div className="bg-[#F8F7F2] rounded-xl p-6">
              <h3 className="text-xl font-bold text-[#285A3C] mb-3">
                Education & Transparency
              </h3>
              <p className="text-[#1A1A1A]">
                We believe informed consumers make better choices. We're committed to providing clear, honest information about our products and responsible use.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-[#285A3C] mb-6 text-center">
            Farm Gallery
          </h2>
          <p className="text-center text-[#1A1A1A] mb-10 max-w-2xl mx-auto">
            Take a look at our outdoor fields and greenhouse operations where we cultivate premium organic cannabis in the heart of the Western Catskills.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3]">
              <img
                src="/DEEF9A7D-DC3D-47A3-BC75-C0F82B7B7FAA-scaled.jpg"
                alt="Outdoor cannabis field with mountains"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Outdoor Field</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3]">
              <img
                src="/E4249120-4291-432C-A719-3CDB0CA48EF1-scaled.jpg"
                alt="Close-up of outdoor cannabis plants"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Thriving Plants</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3]">
              <img
                src="/20190618_192355-980x487.jpg"
                alt="Greenhouse with young cannabis plants"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Greenhouse Cultivation</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3]">
              <img
                src="/images-2.jpg"
                alt="Greenhouse interior with mature plants"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Indoor Growing</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3]">
              <img
                src="/20230521_085340-1-scaled.jpg"
                alt="Greenhouse with seedling trays"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Seedling Propagation</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative aspect-[4/3] md:col-span-2 lg:col-span-1">
              <img
                src="/farm-hero-real.jpg"
                alt="Expansive outdoor cannabis farm"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">Farm Overview</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16 bg-[#285A3C] text-white rounded-2xl p-8 md:p-12">
          <h2 className="font-lora text-3xl md:text-4xl font-bold mb-6">
            Visit Us
          </h2>
          <div className="space-y-3 mb-8">
            <p className="text-lg">
              <strong>Retail Location:</strong>
              <br />
              87 E Front Street
              <br />
              Hancock, NY 13783
            </p>
            <p className="text-lg">
              <strong>Phone:</strong>{' '}
              <a href="tel:5185429632" className="hover:text-[#5F8F53] transition-colors">
                (518) 542-9632
              </a>
            </p>
            <p className="text-lg">
              <strong>Email:</strong>{' '}
              <a href="mailto:info@knotweedfarm.com" className="hover:text-[#5F8F53] transition-colors">
                info@knotweedfarm.com
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="rounded-lg overflow-hidden shadow-lg aspect-square">
              <img
                src="/546500046_122131358582923186_6218334646728923361_n.jpg"
                alt="Knotweed Farm product display"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg aspect-square">
              <img
                src="/547267692_122131358510923186_3608569494496940178_n.jpg"
                alt="Knotweed Farm interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg aspect-square">
              <img
                src="/546189854_122131358438923186_3454522740919029419_n.jpg"
                alt="Knotweed Farm menu board"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg aspect-square">
              <img
                src="/547283967_122131358360923186_7210435035227590681_n.jpg"
                alt="Knotweed Farm welcome display"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/20">
            <p className="text-sm opacity-90">
              Valid government-issued ID showing you are 21+ years of age is required for all purchases.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
