export default function Privacy() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-white">Privacy Policy</h1>
        <div className="prose prose-invert prose-orange max-w-none text-neutral-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-2xl text-white mt-8 mb-4">1. Information Collection</h2>
          <p>We collect information that you provide directly to us upon filling contact forms, including your name, email address, and phone number.</p>
          
          <h2 className="text-2xl text-white mt-8 mb-4">2. Use of Information</h2>
          <p>We use the information we collect to communicate with you, process your requests, and improve our services.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">3. Information Sharing</h2>
          <p>We do not share your personal information with third parties without your consent, except in circumstances complying with the law.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">4. Security</h2>
          <p>We take reasonable measures to help protect your personal information in an effort to prevent loss, misuse, and unauthorized access.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">5. Contact Us</h2>
          <p>For more information about our privacy practices, please contact us at grillpoint@wansaw.com.</p>
        </div>
      </div>
    </div>
  );
}
