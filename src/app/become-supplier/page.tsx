"use client";

import { FaHandshake, FaGlobe, FaChartLine, FaTruck } from "react-icons/fa";

export default function BecomeSupplierPage() {
  return (
    <div className="bg-white pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="bg-[#1a1a2e] rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden mb-24 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6db341]/20 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="relative z-10 max-w-3xl">
             <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full mb-8 border border-white/20">
                <FaHandshake className="text-[#6db341]" />
                <span className="text-sm font-bold uppercase tracking-widest">Partner with us</span>
              </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none uppercase">
              Join the <span className="text-[#6db341]">FertiMart</span> Network
            </h1>
            <p className="text-xl md:text-2xl opacity-80 leading-relaxed font-medium mb-12">
              We connect high-quality fertilizer manufacturers with farmers across New Zealand. Expand your reach and grow your brand with FertiMart.
            </p>
            <button className="bg-[#6db341] text-white px-12 py-5 rounded-2xl text-xl font-bold hover:bg-white hover:text-[#1a1a2e] transition-all">
              Apply to Supply
            </button>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <BenefitCard 
            icon={<FaGlobe />} 
            title="Nationwide Reach" 
            desc="Access a vast network of farmers and agricultural businesses throughout New Zealand."
          />
          <BenefitCard 
            icon={<FaChartLine />} 
            title="Growth Analytics" 
            desc="Detailed insights into how your products are performing and market demand trends."
          />
          <BenefitCard 
            icon={<FaTruck />} 
            title="Logistics Support" 
            desc="We handle the distribution logistics, making it easier for you to fulfill orders."
          />
        </div>

        {/* Application Form Banner */}
        <div className="bg-gray-50 rounded-[4rem] p-12 md:p-24 border border-gray-100 flex flex-col items-center text-center">
           <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tighter uppercase">Start the Application</h2>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 font-medium">
             Tell us about your company and products. Our procurement team will review your application and get back to you within 5 business days.
           </p>
           <form className="w-full max-w-2xl space-y-6">
              <input type="text" className="w-full bg-white border border-gray-200 rounded-2xl p-6 focus:ring-2 focus:ring-[#6db341] outline-none" placeholder="Company Name" />
              <input type="email" className="w-full bg-white border border-gray-200 rounded-2xl p-6 focus:ring-2 focus:ring-[#6db341] outline-none" placeholder="Email Address" />
              <textarea rows={4} className="w-full bg-white border border-gray-200 rounded-2xl p-6 focus:ring-2 focus:ring-[#6db341] outline-none" placeholder="Brief description of your products..."></textarea>
              <button className="w-full bg-[#1a1a2e] text-white py-6 rounded-[2rem] text-xl font-bold hover:bg-[#6db341] transition-all shadow-xl">
                Submit Interest
              </button>
           </form>
        </div>

      </div>
    </div>
  );
}

function BenefitCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-12 rounded-[3rem] border border-gray-50 shadow-lg hover:shadow-2xl transition-all group">
      <div className="text-5xl text-[#6db341] mb-8 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight">{title}</h3>
      <p className="text-gray-600 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}
