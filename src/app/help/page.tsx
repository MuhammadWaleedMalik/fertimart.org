"use client";

import { FaQuestionCircle, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";
import { useState } from "react";

const faqs = [
  {
    question: "How do I choose the right fertilizer?",
    answer: "The right fertilizer depends on your soil type, crop, and growth stage. We recommend starting with a soil biology test to understand exactly what your land needs. Our experts are also available for consultation."
  },
  {
    question: "What is the benefit of foliar application?",
    answer: "Foliar application allows for rapid nutrient uptake through the leaves, bypassing soil limitations. It's particularly effective for correcting micronutrient deficiencies and boosting growth during critical periods."
  },
  {
    question: "Are your products organic certified?",
    answer: "Many of our products, including Optimise Lime and certain bio-stimulants, are organic certified. Look for the 'Organic Certified' tag on our product pages for confirmation."
  },
  {
    question: "How long does delivery take?",
    answer: "Standard delivery typically takes 3-5 business days. For urgent requirements, please contact us directly and we will do our best to accommodate your needs."
  }
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white pt-48 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-black text-gray-900 mb-6 tracking-tighter">Help & Advice</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Got questions? We have answers. Explore our FAQs or reach out to our team of agricultural experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Cards */}
          <div className="space-y-6">
            <ContactCard 
              icon={<FaPhoneAlt />} 
              title="Call Us" 
              value="0800 FERT MART" 
              sub="Mon-Fri, 8am - 5pm"
            />
            <ContactCard 
              icon={<FaEnvelope />} 
              title="Email Us" 
              value="contact@fertimart.invalid" 
              sub="We'll reply within 24h"
            />
            <ContactCard 
              icon={<FaMapMarkerAlt />} 
              title="Visit Us" 
              value="123 Fert Lane, Waikato" 
              sub="New Zealand"
            />
          </div>

          {/* FAQs */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <FaQuestionCircle className="mr-3 text-[#6db341]" /> Frequently Asked Questions
            </h2>
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-8 text-left bg-white"
                >
                  <span className="text-xl font-bold text-gray-800">{faq.question}</span>
                  <FaChevronDown className={`transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-[#6db341]" : "text-gray-300"}`} />
                </button>
                <div className={`transition-all duration-300 ease-in-out ${openFaq === idx ? "max-h-96 opacity-100 py-8 px-8 bg-gray-50 border-t border-gray-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
                  <p className="text-gray-600 leading-relaxed text-lg">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Section */}
        <div className="mt-32 bg-[#363795] rounded-[4rem] p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase">Need Expert Consulting?</h2>
            <p className="text-xl mb-12 opacity-90 leading-relaxed">
              Our team of agronomists and fertilizer experts are ready to help you optimize your farm's performance. 
              Schedule a one-on-one consultation today.
            </p>
            <button className="bg-[#6db341] text-white px-12 py-5 rounded-2xl text-xl font-bold hover:bg-white hover:text-[#363795] transition-all shadow-xl">
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, value, sub }: { icon: React.ReactNode, title: string, value: string, sub: string }) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
      <div className="text-3xl text-[#6db341] mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{title}</h3>
      <p className="text-2xl font-black text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500 font-medium">{sub}</p>
    </div>
  );
}
