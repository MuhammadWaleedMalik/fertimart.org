"use client";

import Link from "next/link";
import { useState } from "react";
import { FaShoppingCart, FaUser, FaBars, FaSearch } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#6DB341";

// ============================================================================
// HEADER NAVIGATION DATA
// ============================================================================
const navigationData = {
  contactText: "Contact Us",
  contactLink: "/contact",
  mainNav: [
    { name: "The Fert Shop", link: "/products" },
    { name: "The Fert Club", link: "/register" },
    { name: "Help & Advice", link: "/help" },
    { name: "About Us", link: "/about" },
  ],
};

// ============================================================================
// PAGE 1: HERO SECTION DATA
// ============================================================================
const page1Data = {
  heading: "Fish-based",
  backgroundImageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/06/GrassandClover_WebBanner2.jpg",
};

// ============================================================================
// SIDEBAR DATA
// ============================================================================
const sidebarData = {
  categories: [
    { name: "Conventional Fert", link: "/category/conventional", active: false },
    { name: "Bio-stimulants", link: "/category/bio-stimulants", active: false },
    { name: "Organic", link: "/category/organic", active: false },
    { name: "Fish-based", link: "/category/fish-based", active: true },
    { name: "Animal Health/Minerals", link: "/category/animal-health", active: false },
  ],
  filterTypes: [
    { name: "All", active: true },
    { name: "Dissolvable Solid", active: false },
    { name: "Liquid Product", active: false },
    { name: "Ultra Fine Particle", active: false },
  ],
};

// ============================================================================
// MAIN CONTENT DATA
// ============================================================================
const pageContentData = {
  introText: "Thousands of years old – yet so new.",
  paragraph1: "The remains of fish have been used to make fish-based fertiliser for many thousands of years and today we are seeing a resurgence of these natural, organic fertilisers on the market.",
  paragraph2: "Fish-based fertilizers are valuable for agricultural and horticultural use because they contain high levels of natural nitrogen, phosphorus, and potassium, along with trace elements such as calcium, magnesium, and sulfur. Fish-based fertilizers also contain amino acids and oils that can enhance plant growth and health. Amino acids are the building blocks of proteins, which are essential for plant growth, while oils are a source of energy for plants. Their slow-release nutrients provide long-term nourishment for plants while improving soil structure and water retention.",
  paragraph3: "The products listed on FertiMart are certified organic and are tried, tested, and trusted on New Zealand farms.",
  contactText: "Not seeing a product you need? Let us find it for you.",
  contactLink: "/contact",
};

// ============================================================================
// SEPARATE IMAGE ARRAY - All images come from this single array
// ============================================================================
const productImages = [
      "https://fertfinda.co.nz/wp-content/uploads/2023/01/FishFert_Bio.jpg",
      "https://fertfinda.co.nz/wp-content/uploads/2023/01/FishFert_Bio.jpg",
      "https://fertfinda.co.nz/wp-content/uploads/2023/01/FishFert_It.jpg",
      "",
      "",
      "",

];

// ============================================================================
// PRODUCTS ARRAY - Uses images from the productImages array by index
// ============================================================================
const productsData = [
  {
    id: 1,
    name: "Hydrolysed Fish Fertiliser",
    imageIndex: 0,
    tags: ["Biological Hydrolysed Fish Fertiliser", "200 Micron", "Added Biology", "Fish Oils"],
    price: "$550.00 – $2,700.00",
    priceNote: "ex GST",
    link: "/product/hydrolysed-fish-fertiliser",
  },
  {
    id: 2,
    name: "Hydrolysed Fish Fertiliser",
    imageIndex: 1,
    tags: ["Fish Oils", "Trace Elements", "Growth Hormones"],
    price: "$450.00 – $2,250.00",
    priceNote: "ex GST",
    link: "/product/hydrolysed-fish-fertiliser-2",
  },
  {
    id: 3,
    name: "Whole Salmon Fish Hydrolysate",
    imageIndex: 2,
    tags: ["Amino Acids", "Fish Oils", "Trace Elements"],
    price: "$2,350.00 – $2,550.00",
    priceNote: "ex GST",
    link: "/product/salmon-fish-hydrolysate",
  },
];

// ============================================================================
// FOOTER DATA
// ============================================================================
const footerData = {
  shopColumns: [
    { title: "Shop Fert", links: [
      { name: "Conventional Fert", link: "/category/conventional" },
      { name: "Bio-stimulants", link: "/category/bio-stimulants" },
      { name: "Organic", link: "/category/organic" },
      { name: "Fish-based", link: "/category/fish-based" },
      { name: "Animal Health/Minerals", link: "/category/animal-health" },
    ]},
    { title: "Navigation", links: [
      { name: "Help and Advice", link: "/help" },
      { name: "About Us", link: "/about" },
      { name: "Contact", link: "/contact" },
      { name: "Become a Supplier", link: "/become-supplier" },
      { name: "Terms and Conditions", link: "/terms" },
    ]},
    { title: "Account", links: [
      { name: "My account", link: "/account" },
      { name: "Cart", link: "/cart" },
      { name: "Checkout", link: "/checkout" },
      { name: "Join The Fert Club", link: "/register" },
    ]},
  ],
  footerText: "© All rights reserved 2025 | Powered by VisionLab",
  siteName: "FertiMart",
};

export default function FishBasedPage() {
  const [filterType, setFilterType] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProducts = filterType === "All" 
    ? productsData 
    : productsData.filter(p => p.tags.includes(filterType));

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* ===== HEADER ===== */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          {/* Top Bar */}
          <div className="flex justify-between items-center text-sm text-gray-600 pb-2 border-b">
            <Link href="/contact" className="hover:text-[#6DB341] transition-colors" style={{ color: PRIMARY_COLOR }}>
              {navigationData.contactText}
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/cart" className="flex items-center gap-1 hover:text-[#6DB341] transition-colors">
                <FaShoppingCart /> Cart (0)
              </Link>
              <Link href="/account" className="hover:text-[#6DB341] transition-colors"><FaUser /></Link>
            </div>
          </div>
          
          {/* Main Navigation */}
          <div className="flex justify-between items-center py-3">
            <Link href="/" className="text-2xl md:text-3xl font-bold" style={{ color: PRIMARY_COLOR }}>
              FertiMart
            </Link>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8">
              {navigationData.mainNav.map((item, idx) => (
                <Link 
                  key={idx} 
                  href={item.link} 
                  className="hover:text-[#6DB341] font-medium text-base transition-colors"
                  style={{ color: "#333" }}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <FaBars size={24} />
            </button>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              {navigationData.mainNav.map((item, idx) => (
                <Link key={idx} href={item.link} className="block py-2 hover:text-[#6DB341] transition-colors">
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ===== PAGE 1: Hero Section ===== */}
      <section 
        className="relative h-[350px] md:h-[450px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${page1Data.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center">
            {page1Data.heading}
          </h1>
        </div>
      </section>

      {/* ===== PAGE 2: Main Content with Sidebar ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* SIDEBAR - LEFT */}
            <aside className="lg:w-1/4">
              {/* Categories */}
              <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
                <h3 className="font-bold text-2xl text-white px-6 py-3 rounded-lg mb-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                  Categories
                </h3>
                <ul className="space-y-3">
                  {sidebarData.categories.map((cat, idx) => (
                    <li key={idx}>
                      <Link 
                        href={cat.link} 
                        className={`block py-1 text-base ${cat.active ? 'font-semibold' : 'hover:text-[#6DB341]'}`}
                        style={cat.active ? { color: PRIMARY_COLOR } : { color: "#555" }}
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Filters */}
              <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="font-bold text-xl text-gray-800 mb-4 pb-2 border-b">Filter by Type</h3>
                <div className="flex flex-wrap gap-2">
                  {sidebarData.filterTypes.map((filter, idx) => (
                    <button
                      key={idx}
                      onClick={() => setFilterType(filter.name)}
                      className={`px-4 py-2 rounded-full text-sm transition ${
                        filterType === filter.name 
                          ? 'text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      style={filterType === filter.name ? { backgroundColor: PRIMARY_COLOR } : {}}
                    >
                      {filter.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* MAIN CONTENT - RIGHT */}
            <main className="lg:w-3/4">
              {/* Intro Paragraph */}
              <div className="bg-white rounded-lg shadow-sm p-8 mb-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">{pageContentData.introText}</h2>
                <p className="text-gray-600 leading-relaxed mb-5 text-base">{pageContentData.paragraph1}</p>
                <p className="text-gray-600 leading-relaxed mb-5 text-base">{pageContentData.paragraph2}</p>
                <p className="text-gray-600 leading-relaxed mb-6 text-base">{pageContentData.paragraph3}</p>
                <Link 
                  href={pageContentData.contactLink} 
                  className="inline-block text-white px-8 py-3 rounded-lg font-semibold text-base hover:opacity-90 transition"
                  style={{ backgroundColor: PRIMARY_COLOR }}
                >
                  {pageContentData.contactText} →
                </Link>
              </div>

              {/* Products Grid - 3 per row, long rectangular cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Image Section - Using image from the separate array */}
                    <div className="w-full h-56 bg-gray-100 overflow-hidden">
                      <img 
                        src={productImages[product.imageIndex]} 
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="font-bold text-2xl mb-3 leading-tight" style={{ color: PRIMARY_COLOR }}>
                        {product.name}
                      </h3>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.tags.map((tag, idx) => (
                          <span 
                            key={idx} 
                            className="text-xs px-3 py-1 rounded-full font-medium"
                            style={{ backgroundColor: "#E8F5E3", color: PRIMARY_COLOR }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Price and Button */}
                      <div className="mt-auto flex justify-between items-center pt-3 border-t border-gray-100">
                        <div>
                          <span className="font-bold text-lg" style={{ color: PRIMARY_COLOR }}>{product.price}</span>
                          {product.priceNote && <span className="text-xs text-gray-500 ml-1">{product.priceNote}</span>}
                        </div>
                        <Link 
                          href={product.link}
                          className="font-medium text-sm hover:underline"
                          style={{ color: PRIMARY_COLOR }}
                        >
                          View Product →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fert Club Section */}
              <div className="mt-12 rounded-xl p-8 text-center text-white" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h2 className="text-2xl font-bold mb-2">The Fert Club</h2>
                <p className="mb-4 text-base">Want better pricing? Join The Fert Club today</p>
                <Link 
                  href="/register" 
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8 py-3 rounded-lg transition text-base"
                >
                  Join Now
                </Link>
              </div>

              {/* Bottom Paragraph */}
              <div className="mt-8 bg-gray-100 rounded-lg p-8">
                <p className="text-gray-700 leading-relaxed text-base">
                  And finally... We love farmers and we love fert. Fert helps farmers grow all the important food we need and enjoy. 
                  We also love the environment and want to make sure that all our fert is applied in responsible manner. 
                  Use our compatibility indicator to help you select the most efficient fertiliser and nutrient products for your farm and the environment – all at unbeatable prices.
                </p>
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {footerData.shopColumns.map((column, idx) => (
              <div key={idx}>
                <h3 className="text-white font-bold text-lg mb-4">{column.title}</h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link href={link.link} className="hover:text-[#6DB341] text-sm transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            <p>{footerData.footerText}</p>
            <p className="mt-2">
              <Link href="/" className="hover:text-[#6DB341] transition-colors">{footerData.siteName}</Link>
            </p>
          </div>
        </div>
      </footer>
      
    </div>
  );
}