"use client";

import Link from "next/link";
import { FaLeaf, FaFlask, FaFish, FaVial, FaHeartbeat, FaArrowRight } from "react-icons/fa";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  tag: string;
}

interface CategoryPageProps {
  title: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  products: Product[];
  benefits: string[];
}

const CategoryPageContent = ({ title, description, color, icon, products, benefits }: CategoryPageProps) => {
  return (
    <div className="bg-white pt-48 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className={`relative overflow-hidden rounded-[4rem] p-12 md:p-20 text-white shadow-2xl ${color}`}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full mb-8">
                <span className="text-2xl">{icon}</span>
                <span className="text-sm font-bold uppercase tracking-widest">Premium Selection</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none uppercase">
                {title}
              </h1>
              <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-medium mb-10 max-w-xl">
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                {benefits.map((benefit, idx) => (
                  <span key={idx} className="bg-white/10 border border-white/20 px-4 py-2 rounded-xl text-sm font-bold">
                    ✓ {benefit}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
               <div className="text-[15rem] opacity-20 transform rotate-12">
                 {icon}
               </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase">Featured Products</h2>
              <div className="h-2 w-24 bg-[#6db341] mt-4 rounded-full"></div>
            </div>
            <Link href="/products" className="group flex items-center space-x-3 text-[#6db341] font-bold text-lg hover:text-[#363795] transition-colors">
              <span>View Full Catalog</span>
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((product) => (
              <div key={product.id} className="group bg-white rounded-[3rem] border border-gray-100 p-8 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative h-72 bg-gray-50 rounded-[2rem] mb-8 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-[#6db341] text-[10px] font-black px-4 py-2 rounded-full shadow-sm uppercase tracking-widest">
                      {product.tag}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#6db341] transition-colors">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                   <p className="text-3xl font-black text-[#363795]">{product.price}</p>
                   <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#6db341] transition-all transform active:scale-95">
                     Buy Now
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Banner */}
        <div className="mt-32 bg-gray-50 rounded-[4rem] p-12 md:p-24 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="max-w-xl">
             <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight">NOT SURE WHAT YOU NEED?</h2>
             <p className="text-xl text-gray-600 font-medium">
               Our agricultural experts are standing by to help you choose the best products for your specific soil and crop requirements.
             </p>
           </div>
           <Link href="/help" className="bg-[#363795] text-white px-12 py-6 rounded-[2rem] text-xl font-bold hover:bg-[#6db341] transition-all shadow-xl hover:shadow-green-500/20">
             Talk to an Expert
           </Link>
        </div>

      </div>
    </div>
  );
};

export default CategoryPageContent;
