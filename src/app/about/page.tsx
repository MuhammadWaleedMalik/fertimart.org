import Link from "next/link";
import { FaUsers, FaLeaf, FaHandshake, FaGlobe } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="bg-white pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://fertfinda.co.nz/wp-content/uploads/2023/06/Dairy_MainImage1.jpg" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Mission at FertiMart</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed">
              We're revolutionizing the way farmers source and apply fertilizers, 
              ensuring productivity meets sustainability for a better tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The FertiMart Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                FertiMart was born out of a simple observation: the fertilizer market was complex, 
                opaque, and often didn't prioritize the long-term health of the soil or the 
                environment.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We set out to create a marketplace where farmers could find exactly what they 
                need—whether it's conventional fertilizer, organic certified soil conditioners, 
                or specialized foliar mixes—all in one place, with transparent pricing and 
                expert advice.
              </p>
              <div className="flex space-x-4">
                <Link href="/products" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors">
                  Shop Our Range
                </Link>
                <Link href="/contact" className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-colors">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://fertfinda.co.nz/wp-content/uploads/2023/06/mike.png" 
                alt="Our Founder" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-500 text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-2xl font-bold">10+ Years</p>
                <p className="text-sm">Of Industry Expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">What Drives Us</h2>
            <p className="text-gray-600 mt-4">Our core values guide every decision we make.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ValueCard 
              icon={<FaUsers />} 
              title="Farmer First" 
              description="We exist to serve the people who feed the world."
            />
            <ValueCard 
              icon={<FaLeaf />} 
              title="Sustainability" 
              description="Protecting our environment for future generations."
            />
            <ValueCard 
              icon={<FaHandshake />} 
              title="Transparency" 
              description="Honest pricing and clear information, always."
            />
            <ValueCard 
              icon={<FaGlobe />} 
              title="Innovation" 
              description="Bringing modern solutions to age-old challenges."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
      <div className="text-4xl text-green-600 mb-4 flex justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
