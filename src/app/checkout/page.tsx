"use client";

import { FaCreditCard, FaTruck, FaLock } from "react-icons/fa";

export default function CheckoutPage() {
  return (
    <div className="bg-white pt-48 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Checkout Form */}
          <div className="flex-grow">
            <h1 className="text-5xl font-black text-gray-900 mb-12 tracking-tighter uppercase">Checkout</h1>
            
            <div className="space-y-16">
              {/* Step 1: Shipping */}
              <section>
                <div className="flex items-center space-x-4 mb-8">
                  <div className="bg-[#1a1a2e] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">1</div>
                  <h2 className="text-2xl font-black uppercase">Shipping Details</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="First Name" className="w-full bg-gray-50 border-none rounded-2xl p-5" />
                  <input type="text" placeholder="Last Name" className="w-full bg-gray-50 border-none rounded-2xl p-5" />
                  <input type="text" placeholder="Farm Name (Optional)" className="w-full bg-gray-50 border-none rounded-2xl p-5 md:col-span-2" />
                  <input type="text" placeholder="Address" className="w-full bg-gray-50 border-none rounded-2xl p-5 md:col-span-2" />
                  <input type="text" placeholder="City" className="w-full bg-gray-50 border-none rounded-2xl p-5" />
                  <input type="text" placeholder="Postcode" className="w-full bg-gray-50 border-none rounded-2xl p-5" />
                </div>
              </section>

              {/* Step 2: Delivery Method */}
              <section>
                <div className="flex items-center space-x-4 mb-8">
                  <div className="bg-[#1a1a2e] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">2</div>
                  <h2 className="text-2xl font-black uppercase">Delivery Method</h2>
                </div>
                <div className="space-y-4">
                   <label className="flex items-center p-6 bg-gray-50 rounded-2xl border-2 border-[#6db341] cursor-pointer">
                      <input type="radio" name="delivery" checked className="w-5 h-5 text-[#6db341]" />
                      <div className="ml-6">
                        <p className="font-black text-gray-900">Standard Farm Delivery</p>
                        <p className="text-sm text-gray-500 font-medium">3-5 Business Days - Free for orders over $500</p>
                      </div>
                      <span className="ml-auto font-black text-[#363795]">$0.00</span>
                   </label>
                   <label className="flex items-center p-6 bg-white rounded-2xl border-2 border-gray-100 cursor-pointer hover:border-gray-200">
                      <input type="radio" name="delivery" className="w-5 h-5 text-[#6db341]" />
                      <div className="ml-6">
                        <p className="font-bold text-gray-900">Express Rural Delivery</p>
                        <p className="text-sm text-gray-500 font-medium">1-2 Business Days</p>
                      </div>
                      <span className="ml-auto font-black text-[#363795]">$45.00</span>
                   </label>
                </div>
              </section>

              {/* Step 3: Payment */}
              <section>
                <div className="flex items-center space-x-4 mb-8">
                  <div className="bg-[#1a1a2e] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">3</div>
                  <h2 className="text-2xl font-black uppercase">Payment</h2>
                </div>
                <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100">
                   <div className="flex items-center justify-center space-x-12 mb-10 grayscale opacity-40">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-6" alt="Visa" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-10" alt="Mastercard" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" className="h-8" alt="Paypal" />
                   </div>
                   <div className="space-y-6">
                      <input type="text" placeholder="Card Number" className="w-full bg-white border-none rounded-2xl p-5" />
                      <div className="grid grid-cols-2 gap-6">
                        <input type="text" placeholder="MM/YY" className="w-full bg-white border-none rounded-2xl p-5" />
                        <input type="text" placeholder="CVV" className="w-full bg-white border-none rounded-2xl p-5" />
                      </div>
                   </div>
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:w-[400px]">
            <div className="bg-[#1a1a2e] text-white p-10 rounded-[3rem] shadow-2xl sticky top-56">
               <h2 className="text-2xl font-black mb-8 uppercase">Summary</h2>
               <div className="space-y-6 mb-10 opacity-90">
                 <div className="flex justify-between items-center">
                   <span className="font-bold">Subtotal (ex GST)</span>
                   <span className="font-black">$448.40</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="font-bold">GST (15%)</span>
                   <span className="font-black">$67.26</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="font-bold">Shipping</span>
                   <span className="font-black text-green-400">FREE</span>
                 </div>
                 <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                   <span className="text-xl font-black">Total</span>
                   <span className="text-3xl font-black text-[#6db341]">$515.66</span>
                 </div>
               </div>
               
               <button className="w-full bg-[#6db341] text-white py-6 rounded-[2rem] text-xl font-bold shadow-xl hover:bg-white hover:text-[#1a1a2e] transition-all mb-8">
                 Pay & Place Order
               </button>
               
               <div className="flex items-center justify-center space-x-3 text-xs font-bold uppercase tracking-[0.2em] opacity-40">
                 <FaLock />
                 <span>Secure Checkout System</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
