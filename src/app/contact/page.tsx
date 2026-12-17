"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="bg-white pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-black text-gray-900 mb-6 tracking-tighter uppercase">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            Have questions about our products or need agricultural advice? Our team is here to help you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
              <div className="space-y-8">
                <ContactItem 
                  icon={<FaPhoneAlt />} 
                  title="Call Us" 
                  content="0800 FERT MART" 
                  sub="Mon-Fri, 8am - 5pm"
                />
                <ContactItem 
                  icon={<FaEnvelope />} 
                  title="Email Us" 
                  content="contact@fertimart.invalid" 
                  sub="Support within 24h"
                />
                <ContactItem 
                  icon={<FaMapMarkerAlt />} 
                  title="Our Location" 
                  content="123 Fert Lane, Waikato" 
                  sub="New Zealand"
                />
              </div>
            </div>

            <div className="bg-[#363795] p-10 rounded-[3rem] text-white">
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">Need a Consultation?</h3>
              <p className="opacity-90 mb-6 font-medium">
                Our agronomists are available for on-site visits and soil health analysis.
              </p>
              <button className="bg-[#6db341] text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-[#363795] transition-all">
                Book Visit
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl border border-gray-50">
            <h2 className="text-3xl font-bold text-gray-900 mb-10">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Full Name</label>
                  <input type="text" className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-[#6db341] transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-[#6db341] transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Subject</label>
                <input type="text" className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-[#6db341] transition-all" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Message</label>
                <textarea rows={5} className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-[#6db341] transition-all" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button className="w-full bg-[#6db341] text-white py-6 rounded-[2rem] text-xl font-bold shadow-xl hover:shadow-green-500/20 hover:-translate-y-1 transition-all flex items-center justify-center space-x-3">
                <FaPaperPlane />
                <span>Send Message</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon, title, content, sub }: { icon: React.ReactNode, title: string, content: string, sub: string }) {
  return (
    <div className="flex items-start space-x-6">
      <div className="text-2xl text-[#6db341] bg-white p-4 rounded-2xl shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</h4>
        <p className="text-xl font-black text-gray-900">{content}</p>
        <p className="text-sm text-gray-500 font-medium">{sub}</p>
      </div>
    </div>
  );
}
