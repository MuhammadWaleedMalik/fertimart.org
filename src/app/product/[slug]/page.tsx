"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { FaShoppingCart, FaTruck, FaShieldAlt, FaLeaf, FaArrowLeft } from "react-icons/fa";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  // Format slug for display
  const productName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="bg-white pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs / Back */}
        <Link href="/products" className="inline-flex items-center space-x-2 text-gray-400 font-bold hover:text-[#6db341] mb-12 transition-colors">
          <FaArrowLeft />
          <span>BACK TO SHOP</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Image Gallery Placeholder */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-[3rem] p-12 aspect-square flex items-center justify-center border border-gray-100 shadow-inner">
               <div className="text-center">
                 <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-2xl mb-8 mx-auto">
                    <FaLeaf className="text-8xl text-[#6db341] opacity-20" />
                 </div>
                 <p className="text-gray-300 font-black uppercase tracking-[0.2em]">Product Image</p>
               </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-gray-50 rounded-2xl p-4 border border-gray-100 cursor-pointer hover:border-[#6db341] transition-all">
                  <div className="w-full aspect-square bg-white rounded-xl flex items-center justify-center">
                    <FaLeaf className="text-2xl text-gray-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <div className="mb-10">
              <span className="bg-green-100 text-[#6db341] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest mb-6 inline-block">
                In Stock & Ready to Ship
              </span>
              <h1 className="text-6xl font-black text-gray-900 mb-4 tracking-tighter leading-none uppercase">
                {productName}
              </h1>
              <p className="text-4xl font-black text-[#363795]">$195.00 <span className="text-sm text-gray-400 font-bold">ex GST</span></p>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-medium mb-10">
              A high-performance nutrient solution specifically formulated to optimize plant growth and soil health. 
              Tried and tested on New Zealand farms to deliver consistent results across all soil types.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-4">
                <div className="bg-gray-100 p-4 rounded-xl text-[#6db341]"><FaTruck /></div>
                <p className="font-bold text-gray-900 text-lg">Fast Nationwide Delivery <span className="text-sm text-gray-400 block font-medium">Standard shipping 3-5 business days</span></p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-gray-100 p-4 rounded-xl text-[#363795]"><FaShieldAlt /></div>
                <p className="font-bold text-gray-900 text-lg">Quality Guaranteed <span className="text-sm text-gray-400 block font-medium">100% genuine agricultural grade products</span></p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-auto">
              <div className="flex items-center bg-gray-50 rounded-[2rem] px-8 py-2 border border-gray-100">
                <button className="text-2xl font-bold text-gray-400 hover:text-gray-900">-</button>
                <span className="mx-8 text-2xl font-black text-gray-900">1</span>
                <button className="text-2xl font-bold text-gray-400 hover:text-gray-900">+</button>
              </div>
              <button className="flex-grow bg-[#6db341] text-white py-6 rounded-[2rem] text-xl font-bold shadow-xl hover:shadow-green-500/20 hover:-translate-y-1 transition-all flex items-center justify-center space-x-4">
                <FaShoppingCart />
                <span>Add to Cart</span>
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100">
               <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Need bulk pricing?</h3>
               <Link href="/contact" className="text-[#363795] font-black hover:underline text-lg">
                 Contact our commercial sales team →
               </Link>
            </div>
          </div>

        </div>

        {/* Tabbed Info */}
        <div className="mt-32">
          <div className="flex space-x-12 border-b border-gray-100 mb-12">
            <button className="pb-6 border-b-4 border-[#6db341] text-xl font-black text-gray-900">Description</button>
            <button className="pb-6 text-xl font-bold text-gray-300 hover:text-gray-600">Application Rate</button>
            <button className="pb-6 text-xl font-bold text-gray-300 hover:text-gray-600">Safety Data Sheet</button>
          </div>
          <div className="max-w-4xl">
            <h3 className="text-3xl font-black text-gray-900 mb-6 uppercase tracking-tight">Technical Specifications</h3>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              This premium product is engineered for maximum absorption. Its unique chemical balance ensures that nutrients are delivered exactly where they are needed most, reducing runoff and environmental impact.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg font-medium text-gray-700">
              <li className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-[#6db341] rounded-full"></span>
                <span>Optimized for NZ Soil Biology</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-[#6db341] rounded-full"></span>
                <span>High Solubility & Fast Acting</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-[#6db341] rounded-full"></span>
                <span>Compatible with most spray systems</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-[#6db341] rounded-full"></span>
                <span>Long shelf life under dry conditions</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
