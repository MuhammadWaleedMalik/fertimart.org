"use client";

import Link from "next/link";
import { FaTrash, FaArrowRight, FaLock, FaTruck } from "react-icons/fa";

export default function CartPage() {
  return (
    <div className="bg-white pt-48 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-6xl font-black text-gray-900 mb-12 tracking-tighter uppercase">Your Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            <CartItem 
              name="Optimise Lime" 
              price="$27.84" 
              qty={10} 
              image="https://fertfinda.co.nz/wp-content/uploads/2025/03/Optimise_Pallets.jpg" 
            />
            <CartItem 
              name="Urea 46% Nitrogen" 
              price="$85.00" 
              qty={2} 
              image="https://fertfinda.co.nz/wp-content/uploads/2023/10/SuperS_Product.jpg" 
            />
            
            <div className="pt-8 border-t border-gray-100 flex justify-between items-center">
               <Link href="/products" className="text-[#363795] font-black hover:underline uppercase tracking-widest text-sm">
                 ← Continue Shopping
               </Link>
               <button className="text-gray-400 font-bold hover:text-red-500 transition-colors uppercase tracking-widest text-sm">
                 Clear Cart
               </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 shadow-sm sticky top-56">
              <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal (ex GST)</span>
                  <span>$448.40</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Shipping</span>
                  <span className="text-green-500">Calculated at Checkout</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between">
                  <span className="text-xl font-black text-gray-900">Total</span>
                  <span className="text-3xl font-black text-[#363795]">$448.40</span>
                </div>
              </div>
              
              <Link href="/checkout" className="w-full bg-[#6db341] text-white py-6 rounded-[2rem] text-xl font-bold shadow-xl hover:shadow-green-500/20 hover:-translate-y-1 transition-all flex items-center justify-center space-x-4">
                <span>Proceed to Checkout</span>
                <FaArrowRight />
              </Link>
              
              <div className="mt-8 flex items-center justify-center space-x-4 text-gray-400 text-sm font-bold uppercase tracking-widest">
                <FaLock />
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function CartItem({ name, price, qty, image }: { name: string, price: string, qty: number, image: string }) {
  return (
    <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8 bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-32 h-32 bg-gray-50 rounded-3xl overflow-hidden p-4">
        <img src={image} alt={name} className="w-full h-full object-contain" />
      </div>
      <div className="flex-grow text-center md:text-left">
        <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">{name}</h3>
        <p className="text-[#6db341] font-bold">{price} <span className="text-gray-400 text-xs">ex GST</span></p>
      </div>
      <div className="flex items-center bg-gray-50 rounded-2xl px-6 py-2 border border-gray-100">
        <button className="text-xl font-bold text-gray-400 hover:text-gray-900">-</button>
        <span className="mx-6 text-xl font-black text-gray-900">{qty}</span>
        <button className="text-xl font-bold text-gray-400 hover:text-gray-900">+</button>
      </div>
      <div className="text-right min-w-[100px]">
        <button className="text-gray-300 hover:text-red-500 transition-colors">
          <FaTrash size={20} />
        </button>
      </div>
    </div>
  );
}
