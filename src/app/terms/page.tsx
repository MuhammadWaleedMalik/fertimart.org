export default function TermsPage() {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Terms and Conditions</h1>
        <p className="text-gray-500 mb-8 italic">Last updated: April 25, 2026</p>
        
        <div className="prose prose-green max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using FertiMart, you agree to be bound by these Terms and Conditions. 
              If you do not agree to all of these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Account Registration</h2>
            <p>
              To access certain features of the site, you may be required to register for an account. 
              You are responsible for maintaining the confidentiality of your account information and for 
              all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Product Information and Pricing</h2>
            <p>
              We strive to provide accurate product information and pricing. However, errors may occur. 
              FertiMart reserves the right to correct any errors and to change or update information at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. User Conduct</h2>
            <p>
              Users agree not to engage in any activity that interferes with or disrupts the services provided 
              by FertiMart. This includes, but is not limited to, the use of automated systems to access the site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Limitation of Liability</h2>
            <p>
              FertiMart shall not be liable for any direct, indirect, incidental, or consequential damages 
              resulting from the use or inability to use our services or products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of New Zealand, 
              without regard to its conflict of law provisions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
