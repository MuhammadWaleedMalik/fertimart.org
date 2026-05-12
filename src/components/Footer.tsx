import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1a1a2e] text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: About */}
          <div className="space-y-6">
            <h3 className="text-white text-xl font-bold">And finally...</h3>
            <p className="text-sm leading-relaxed opacity-80">
              We love farmers and we love fert. Fert helps farmers grow all the
              important food we need and enjoy. We also love the environment and
              want to make sure that all our fert is applied in responsible manner.
              Use our compatibility indicator to help you select the most efficient
              fertiliser and nutrient products for your farm and the environment –
              all at unbeatable prices.
            </p>
            <div className="pt-4">
              <Link href="/" className="inline-block">
                <span className="text-3xl font-bold text-white tracking-tight">
                  FERT<span className="text-[#6db341]">Mart</span>
                </span>
                <p className="text-[10px] text-green-400 font-bold mt-[-4px]">
                  TRUSTED FERT. TRUSTED PRICES.
                </p>
              </Link>
            </div>
          </div>

          {/* Column 2: Shop Fert */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Shop Fert</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/category/conventional" className="hover:text-green-400 transition-colors">Conventional Fert</Link></li>
              <li><Link href="/category/bio-stimulants" className="hover:text-green-400 transition-colors">Bio-stimulants</Link></li>
              <li><Link href="/category/organic" className="hover:text-green-400 transition-colors">Organic</Link></li>
              <li><Link href="/category/fish-based" className="hover:text-green-400 transition-colors">Fish-based</Link></li>
              <li><Link href="/category/animal-health" className="hover:text-green-400 transition-colors">Animal Health/Minerals</Link></li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Navigation</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/help" className="hover:text-green-400 transition-colors">Help and Advice</Link></li>
              <li><Link href="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-green-400 transition-colors">Contact</Link></li>
              <li><Link href="/terms" className="hover:text-green-400 transition-colors">Terms and Conditions</Link></li>
              <li><Link href="/policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-green-400 transition-colors">Cookies Policy</Link></li>
            </ul>
          </div>

          {/* Column 4: Account */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Account</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/" className="text-green-400 hover:text-green-300 font-medium">
                  Home – Your Fertiliser Marketplace
                </Link>
              </li>
              <li><Link href="/dashboard" className="hover:text-green-400 transition-colors">My account</Link></li>
              <li><Link href="/cart" className="hover:text-green-400 transition-colors">Cart</Link></li>
              <li><Link href="/checkout" className="hover:text-green-400 transition-colors">Checkout</Link></li>
              <li><Link href="/register" className="hover:text-green-400 transition-colors font-bold">Join The Fert Club</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} FertiMart. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/policy" className="hover:text-gray-300 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-gray-300 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
