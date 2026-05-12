"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const categoryData: Record<string, { title: string, description: string, color: string }> = {
  "conventional": {
    title: "Conventional Fert",
    description: "Reliable and effective traditional fertilisers for all crop types.",
    color: "bg-blue-600"
  },
  "bio-stimulants": {
    title: "Bio-stimulants",
    description: "Enhance your plant growth and soil health with our biological solutions.",
    color: "bg-purple-600"
  },
  "organic": {
    title: "Organic",
    description: "Certified organic products for sustainable and eco-friendly farming.",
    color: "bg-green-600"
  },
  "fish-based": {
    title: "Fish-based",
    description: "Natural nutrient-rich fertilisers derived from sustainable marine sources.",
    color: "bg-cyan-600"
  },
  "animal-health": {
    title: "Animal Health/Minerals",
    description: "Essential minerals and supplements to keep your livestock in peak condition.",
    color: "bg-amber-600"
  }
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = categoryData[slug] || { title: "Category", description: "Explore our range.", color: "bg-gray-600" };

  return (
    <div className="bg-white pt-48 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden ${data.color}`}>
          <div className="absolute inset-0 opacity-10">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
             </svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-6xl font-black mb-6 tracking-tighter uppercase">{data.title}</h1>
            <p className="text-xl opacity-90 leading-relaxed font-medium">
              {data.description}
            </p>
          </div>
        </div>

        <div className="mt-20">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Featured in this Category</h2>
            <Link href="/products" className="text-[#6db341] font-bold hover:underline">
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Placeholder for actual products */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-2xl mb-6"></div>
                <div className="h-6 bg-gray-200 rounded-lg w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 text-center bg-gray-50 p-16 rounded-[3rem] border-2 border-dashed border-gray-200">
            <h3 className="text-2xl font-bold text-gray-400">Coming Soon: Full Product Inventory</h3>
            <p className="text-gray-400 mt-2">We are currently updating this category with our latest stock.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
