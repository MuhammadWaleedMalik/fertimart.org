export default function PrivacyPage() {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
        <p className="text-gray-500 mb-8 italic">Last updated: April 25, 2026</p>
        
        <div className="prose prose-green max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us when you create an account, 
              make a purchase, or communicate with us. This may include your name, email address, 
              phone number, and billing/shipping information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, 
              to process your transactions, and to communicate with you about products, services, 
              and events.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Sharing of Information</h2>
            <p>
              We do not share your personal information with third parties except as described in 
              this policy. We may share information with service providers who perform services 
              on our behalf.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Security</h2>
            <p>
              We take reasonable measures to help protect information about you from loss, theft, 
              misuse, and unauthorized access, disclosure, alteration, and destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Choices</h2>
            <p>
              You may update or correct your account information at any time by logging into your 
              account. You may also opt out of receiving promotional communications from us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at 
              privacy@fertimart.co.nz.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
