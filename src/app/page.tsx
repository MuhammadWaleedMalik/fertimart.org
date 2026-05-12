"use client";

import Link from "next/link";
import { useState } from "react";

// ============================================================================
// DATA ARRAYS (All content is driven from these arrays)
// ============================================================================

// Page 1: Hero Section - Left side with bg img + Right side with two cards
const page1Data = {
  leftSide: {
    heading: "Just Great Fert.",
    subheading: "One place to find the fert you need. Too easy.",
    ctaText: "Shop Now",
    ctaLink: "/products",
    bgImageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/06/Dairy_MainImage1.jpg",
  },
  rightSide: {
    topCard: {
      heading: "Advice & Consulting",
      subheading: "Got questions? Need some help navigating your transition to foliar fert? or have you got some questions about FertiMart?",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/Consulting_HomePageTile.jpg",
    },
    bottomCard: {
      heading: "Need Phosphate? Check out Sulphos.",
      subheading: "Sulphos is a 100% natural soil conditioner and fertilizer for pasture and crops. It is a gypsum-based product that is rich in sulphur, calcium and magnesium, and is a great source of energy for soil biology. It is a great product for farmers who are looking to improve their soil health and crop yields, and is also a great product for farmers who are looking to reduce their reliance on synthetic fertilizers.",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/Superphosphate_Sulphos.jpg",
    },
  },
};

// Page 2: Full Width Image
const page2Data = {
  imageUrl: "/images/1.png",
  alt: "Fertilizer application in field",
};

// Page 3: Shop Fert Section with products
const page3Data = {
  heading: "Shop Fert",
  products: [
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
  ],
  shopAllLink: "/products",
};

// Page 4: Foliar & Slurry Section
const page4Data = {
  heading: "FOLIAR & SLURRY Mixes?",
  subheading:
    "Application of fert through a foliar or slurry application has multiple benefits including reducing inputs and saving money. Here are 3 of our top recommended 'MIXES' or nutrient recipes to grow more pasture.",
  ctaText: "View Now",
  ctaLink: "/foliar-mixes",
  imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/12/Slurry-MIX_700.jpg",
  imageAlt: "Foliar application on pasture",
};

// Page 5: Spring Preparation Section
const page5Data = {
  heading: "Out of the depths of Winter get ready for SPRING.",
  subheading:
    "Prepare for SPRING growth with these products. Get prepared now for warmer weather, warmer soils, and lots of pasture growth. These products are perfect for application as things warm up.",
  ctaText: "Find Out More",
  ctaLink: "/spring-products",
  imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/07/Animals_SpringPasture.jpg",
  imageAlt: "Spring pasture growth",
};

// Page 6: Hot Products Section
const page6Data = {
  heading: "Hot Products",
  products: [
    {
      id: 1,
      name: "Super Sulphos",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/Superphosphate_Sulphos.jpg",
      tags: ["Sulphos", "P: 7.5%", "Long acting"],
      price: "POA",
      link: "/product/super-sulphos",
    },
    {
      id: 2,
      name: "Enzymatic Amino Acids 80%",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2024/06/AminoAcids_Solid.jpg",
      tags: ["N: 14%", "Plant Based", "Organic"],
      price: "$185.00",
      priceNote: "ex GST",
      link: "/product/enzymatic-amino-acids",
    },
    {
      id: 3,
      name: "Elite Winter Boost",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/08/fertilizer-granular-Elite-Pasture-Boost.jpg",
      tags: ["Elite WINTER Boost", "N: 33%", "3 Forms of N", "Sustained growth"],
      price: "POA",
      link: "/product/elite-winter-boost",
    },
    {
      id: 4,
      name: "Elemental Sulphur",
      imageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/10/SuperS_Product.jpg",
      tags: ["Super S – Elemental Sulphur", "N: 11%", "Sulphur", "Nitrogen"],
      price: "POA",
      link: "/product/elemental-sulphur",
    },
  ],
  viewAllLink: "/products",
};

// Page 7: Story Section with Background Image
const page7Data = {
  heading: "Everyone loves a good yarn! Wanna hear ours?",
  subheading:
    "Settle in for a good read about how FertiMart came to be.",
  ctaText: "Read Our Story",
  ctaLink: "/about",
  backgroundImageUrl: "https://fertfinda.co.nz/wp-content/uploads/2023/06/mike.png",
};

// Page 8: Clickable Image that routes to signup
const page8Data = {
  imageUrl: "/images/2.png",
  alt: "Sign up for exclusive offers",
  link: "/register",
};

// Page 9: Full Width Image
const page9Data = {
  imageUrl: "/images/3.png",
  alt: "Fertimart showcase",
};

// Page 10: Social Section
const page10Data = {
  heading: "Let's Get Social!",
  socialLinks: [
    { name: "Facebook", url: "https://facebook.com/fertfindanz", icon: "📘" },
    { name: "Instagram", url: "https://instagram.com/fertfindanz", icon: "📸" },
  ],
  subheading:
    "Follow us on the above socials for product updates and interesting info.",
  clubHeading: "The Fert Club",
  clubText: "Want better pricing? Join The Fert Club today",
  clubLink: "/register",
  clubCta: "Join Now",
};

export default function Home() {
  const [activeImage, setActiveImage] = useState(page8Data.imageUrl);

  return (
    <div className="w-full overflow-x-hidden font-sans">

      {/* ===== PAGE 1: Hero Section - 65% Left + 35% Right ===== */}
      <section className="min-h-screen flex flex-col md:flex-row">
        {/* Left Side - 65% with Background Image */}
        <div
          className="w-full md:w-[75%] bg-cover bg-center bg-no-repeat relative min-h-[500px] flex items-center"
          style={{ backgroundImage: `url(${page1Data.leftSide.bgImageUrl})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 p-8 md:p-16 text-white max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-sans lg:text-7xl w-full font-bold mb-4 leading-tight">
              {page1Data.leftSide.heading}
            </h1>
            <p className="text-base md:text-4xl mb-8 opacity-90">
              {page1Data.leftSide.subheading}
            </p>
            <Link
              href={page1Data.leftSide.ctaLink}
              className="inline-block bg-[#CA6D29] hover:bg-[#ae5a1e] text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              {page1Data.leftSide.ctaText}
            </Link>
          </div>
        </div>

        {/* Right Side - 35% with Two Cards */}
        <div className="w-full md:w-[35%] bg-gray-100 flex flex-col">
          {/* Top Card */}
          <div className="flex-1 bg-[#EFB62E]  overflow-hidden flex items-center px-4 gap-0 ">

            <div>
              <h3 className="text-2xl font-bold text-gray-100">{page1Data.rightSide.topCard.heading}</h3>
              <p className="text-gray-200 text-[13px]">{page1Data.rightSide.topCard.subheading}</p>
            </div>
            <img
              src={page1Data.rightSide.topCard.imageUrl}
              alt={page1Data.rightSide.topCard.heading}
              className="w-48 h-48 object-cover"
            />
          </div>
          {/* Bottom Card */}
          <div className="flex-1 bg-[#363795] overflow-hidden flex items-center px-4 py-4 gap-0 ">

            <div>
              <h3 className="text-[15px] font-bold text-gray-100">{page1Data.rightSide.bottomCard.heading}</h3>
              <p className="text-gray-300 text-[10px]">{page1Data.rightSide.bottomCard.subheading}</p>
            </div>

            <img
              src={page1Data.rightSide.bottomCard.imageUrl}
              alt={page1Data.rightSide.bottomCard.heading}
              className="w-48 h-48 object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===== PAGE 2: Full Width Image ===== */}
      <section className="w-full">
        <img
          src={page2Data.imageUrl}
          alt={page2Data.alt}
          className="w-full h-auto object-cover"
        />
      </section>

      {/* ===== PAGE 3: Shop Fert Section with Products ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-6xl font-bold text-left text-[#6DB341] mb-12">
            {page3Data.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {page3Data.products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-64 object-contain"
                />
                <div className="p-4">
                  <h3 className="font-bold text-4xl text-[#6DB341] mb-2">{product.name}</h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-green-100 text-[#6DB341] px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <div>
                      <span className="font-bold text-green-700">{product.price}</span>
                      {product.priceNote && <span className="text-xs text-gray-500 ml-1">{product.priceNote}</span>}
                    </div>
                    <Link
                      href={product.link}
                      className="text-green-600 hover:text-green-700 font-medium text-sm"
                    >
                      View Product →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href={page3Data.shopAllLink}
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              Shop All Fert →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Foliar & Slurry Section ===== */}
      <section className="py-16 bg-white p-20" >
        <div className="max-w-7xl bg-[#CA6D29] p-20 rounded-2xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {page4Data.heading}
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              {page4Data.subheading}
            </p>
            <Link
              href={page4Data.ctaLink}
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              {page4Data.ctaText} →
            </Link>
          </div>
          <div className="flex-1">
            <img
              src={page4Data.imageUrl}
              alt={page4Data.imageAlt}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ===== PAGE 5: Spring Preparation Section ===== */}
      <section className="py-16 bg-gray-50 p-20">
        <div className="max-w-7xl bg-[#EEB121] p-20 rounded-2xl mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {page5Data.heading}
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              {page5Data.subheading}
            </p>
            <Link
              href={page5Data.ctaLink}
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              {page5Data.ctaText} →
            </Link>
          </div>
          <div className="flex-1">
            <img
              src={page5Data.imageUrl}
              alt={page5Data.imageAlt}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ===== PAGE 6: Hot Products Section ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-6xl font-bold text-left text-[#047c18] mb-12">
            {page6Data.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {page6Data.products.map((product) => (
              <div key={product.id} className="bg-gray-50 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-72 object-contain"
                />
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="font-bold text-green-700">{product.price}</span>
                    <Link
                      href={product.link}
                      className="text-green-600 hover:text-green-700 font-medium text-sm"
                    >
                      View Product →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href={page6Data.viewAllLink}
              className="inline-block border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              View All FERT →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PAGE 7: Story Section with Background Image ===== */}
      <section
        className="py-24 bg-contain bg-right bg-no-repeat relative"
        style={{ backgroundImage: `url(${page7Data.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 text-white bg-green/50"></div>
        <div className="relative z-10 max-w-3xl mx-auto text-left text-white px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl  font-bold mb-6">
            {page7Data.heading}
          </h2>
          <p className="text-lg mb-8">
            {page7Data.subheading}
          </p>
          <Link
            href={page7Data.ctaLink}
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
          >
            {page7Data.ctaText}
          </Link>
        </div>
      </section>

      {/* ===== PAGE 8: Clickable Image to Signup ===== */}
      <Link href={page8Data.link} className="block w-full">
        <img
          src={page8Data.imageUrl}
          alt={page8Data.alt}
          className="w-full h-auto object-cover hover:opacity-95 transition-opacity cursor-pointer"
        />
      </Link>

      {/* ===== PAGE 9: Full Width Image ===== */}
      <section className="w-full">
        <img
          src={page9Data.imageUrl}
          alt={page9Data.alt}
          className="w-full h-auto object-cover"
        />
      </section>

      {/* ===== PAGE 10: Social Section ===== */}

      {/* ===== PAGE 10: Social Section (Updated UI) ===== */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">

          {/* Heading */}
          <h2 className="text-4xl font-semibold text-green-600 mb-6">
            {page10Data.heading}
          </h2>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-6">
            {page10Data.socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 flex items-center justify-center rounded-lg shadow-md 
                     bg-gray-800 text-white text-2xl hover:scale-105 transition"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Subtext */}
          <p className="text-gray-700 max-w-xl mx-auto mb-12 text-sm">
            {page10Data.subheading}
          </p>

          {/* Divider */}
          <div className="border-t border-green-300 mb-10"></div>

          {/* Membership Section */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">

            {/* Logo */}
            <img
              src="https://fertfinda.co.nz/wp-content/uploads/2023/01/Artboard-1-1-300x300.png" // replace with your image
              alt="Fert Club"
              className="w-28 h-auto"
            />

            {/* Text + Button */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-green-600 mb-3">
                {page10Data.clubHeading}
              </h3>

              <Link
                href={page10Data.clubLink}
                className="inline-block bg-purple-600 hover:bg-purple-700 
                     text-white font-medium px-6 py-3 rounded-md transition"
              >
                {page10Data.clubCta}
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}