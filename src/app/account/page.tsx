"use client";

import { FaUser, FaBoxOpen, FaMapMarkerAlt, FaCreditCard, FaSignOutAlt, FaTractor } from "react-icons/fa";
import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="bg-white pt-48 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-[#6db341] p-3 rounded-2xl text-white">
                <FaTractor size={24} />
              </div>
              <span className="text-sm font-black text-[#6db341] uppercase tracking-[0.2em]">FertiMart Club Member</span>
            </div>
            <h1 className="text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">My Account</h1>
          </div>
          <button className="flex items-center space-x-2 text-gray-400 font-bold hover:text-red-500 transition-colors uppercase tracking-widest text-sm">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            <AccountNavLink icon={<FaUser />} label="Profile Info" active />
            <AccountNavLink icon={<FaBoxOpen />} label="Order History" />
            <AccountNavLink icon={<FaMapMarkerAlt />} label="Shipping Addresses" />
            <AccountNavLink icon={<FaCreditCard />} label="Payment Methods" />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
             <div className="bg-gray-50 rounded-[3rem] p-12 border border-gray-100 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 pb-12 border-b border-gray-200">
                   <div>
                     <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Full Name</label>
                     <p className="text-2xl font-black text-gray-900">Farmer John</p>
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Email Address</label>
                     <p className="text-2xl font-black text-gray-900">john@waikatofarms.nz</p>
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Phone</label>
                     <p className="text-2xl font-black text-gray-900">021 555 1234</p>
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Password</label>
                     <p className="text-2xl font-black text-gray-900">••••••••••••</p>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <button className="bg-[#1a1a2e] text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#363795] transition-all">
                    Edit Profile
                  </button>
                  <button className="bg-white border-2 border-gray-200 text-gray-900 px-10 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all">
                    Change Password
                  </button>
                </div>
             </div>

             {/* Recent Orders Preview */}
             <div className="mt-16">
                <h2 className="text-3xl font-black text-gray-900 mb-8 uppercase tracking-tight">Recent Orders</h2>
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                   <div className="p-8 flex items-center justify-between border-b border-gray-50">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase mb-1">Order #88231</p>
                        <p className="text-lg font-black text-gray-900">25 April 2026</p>
                      </div>
                      <div className="text-right">
                        <span className="bg-green-100 text-[#6db341] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest">
                          Delivered
                        </span>
                      </div>
                   </div>
                   <div className="p-8 bg-gray-50/30 flex justify-between items-center">
                      <p className="font-bold text-gray-600">Total: <span className="text-[#363795] font-black">$515.66</span></p>
                      <button className="text-[#363795] font-black hover:underline uppercase tracking-widest text-sm">
                        View Details →
                      </button>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function AccountNavLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center space-x-4 p-6 rounded-2xl transition-all ${active ? 'bg-[#1a1a2e] text-white shadow-xl' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}>
      <span className={active ? 'text-[#6db341]' : ''}>{icon}</span>
      <span className="font-black uppercase tracking-widest text-sm">{label}</span>
    </button>
  );
}
