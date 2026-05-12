"use client";

import Link from "next/link";
import { useState } from "react";

// Mock data based on the home page
const products = [
  {
    id: 1,
    name: "Optimise Lime",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2025/03/Optimise_Pallets.jpg",
    tags: ["Organic certified", "Calcium", "Organic", "pH Increase"],
    price: "$27.84 – $385.00",
    priceNote: "ex GST",
    link: "/product/optimise-lime",
  },
  {
    id: 2,
    name: "CalciZest – Soil Conditioner",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/08/CalciZest-pic.jpg",
    tags: ["Bio Carbon", "100% Natural"],
    price: "$211.15 – $246.60",
    priceNote: "ex GST",
    link: "/product/calcizest",
  },
  {
    id: 3,
    name: "DoloZest Soil Enhancement",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/08/DoloZest-pic.jpg",
    tags: ["Mg: 7%", "Bio Carbon", "100% Natural"],
    price: "$279.13 – $350.21",
    priceNote: "ex GST",
    link: "/product/dolozest",
  },
  {
    id: 4,
    name: "Soil Biology Test",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/07/SoilBiologyTest_1.jpg",
    tags: [],
    price: "$325.00",
    priceNote: "ex GST",
    link: "/product/soil-biology-test",
  },
  {
    id: 5,
    name: "Super Sulphos",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/Superphosphate_Sulphos.jpg",
    tags: ["Sulphos", "P: 7.5%", "Long acting"],
    price: "POA",
    link: "/product/super-sulphos",
  },
  {
    id: 6,
    name: "Enzymatic Amino Acids 80%",
    imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/AminoAcids_Solid.jpg",
    tags: ["N: 14%", "Plant Based", "Organic"],
    price: "$185.00",
    priceNote: "ex GST",
    link: "/product/enzymatic-amino-acids",
  },
];

export default function ProductsPage() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="bg-white pt-48 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tighter">The Fert Shop</h1>
            <p className="text-gray-600 text-lg">Browse our range of high-quality fertilisers and soil conditioners.</p>
          </div>
          <div className="mt-6 md:mt-0 flex space-x-4">
            {["All", "Organic", "Natural", "Bio Carbon"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === f 
                    ? "bg-[#6db341] text-white" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500">
              <div className="relative h-80 overflow-hidden bg-gray-50 p-8">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.tags.map((tag, idx) => (
                    <span key={idx} className="bg-white/90 backdrop-blur-sm text-[#6db341] text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-[#6db341] transition-colors">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <div>
                    <p className="text-sm text-gray-400 font-medium uppercase tracking-widest mb-1">Price</p>
                    <p className="text-2xl font-black text-[#363795]">
                      {product.price}
                      {product.priceNote && <span className="text-xs text-gray-400 ml-1 font-bold">{product.priceNote}</span>}
                    </p>
                  </div>
                  <Link
                    href={product.link}
                    className="bg-[#6db341] text-white p-4 rounded-2xl hover:bg-[#363795] transition-all transform group-hover:translate-x-1"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
