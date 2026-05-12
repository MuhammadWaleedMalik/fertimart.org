export default function CookiesPage() {
  return (
    <div className="bg-white pt-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Cookies Policy</h1>
        <p className="text-gray-500 mb-8 italic">Last updated: April 25, 2026</p>
        
        <div className="prose prose-green max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit a website. 
              They are widely used to make websites work or work more efficiently, as well as to 
              provide information to the owners of the site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Cookies</h2>
            <p>
              FertiMart uses cookies for several reasons:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
              <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our site.</li>
              <li><strong>Functional Cookies:</strong> Allow us to remember your preferences and settings.</li>
              <li><strong>Targeting Cookies:</strong> Used to deliver relevant advertisements to you.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Managing Cookies</h2>
            <p>
              Most web browsers allow you to control cookies through their settings. You can choose 
              to block or delete cookies, but please note that this may affect your experience 
              on our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Cookies</h2>
            <p>
              In some cases, we also use cookies provided by trusted third parties, such as 
              Google Analytics, to help us analyze site traffic and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Updates to This Policy</h2>
            <p>
              We may update our Cookies Policy from time to time to reflect changes in technology 
              or regulations. Please check back regularly for updates.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
