export default function DataProtection() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-white">Data Protection Policy</h1>
        <div className="prose prose-invert prose-orange max-w-none text-neutral-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl text-white mt-8 mb-4">Commitment to Data Security</h2>
          <p>At Grill Point, we understand the importance of your digital and personal security. This Data Protection Policy outlines how we manage and secure the operational data generated through interactions on our website.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">Third-Party Services</h2>
          <p>Our website acts as an informational portal. We align with secure API integrations including Razorpay, Stripe, Facebook, and WhatsApp APIs. All transactional and highly sensitive data is encrypted and handled externally by these respective, compliant service providers.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">User Rights</h2>
          <p>Depending on your jurisdiction, you have the right to request access to the data we hold on you, as well as request corrections or deletions. Please email your request to grillpoint@wansaw.com.</p>
        </div>
      </div>
    </div>
  );
}
