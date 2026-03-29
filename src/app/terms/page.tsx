export default function Terms() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-white">Terms of Service</h1>
        <div className="prose prose-invert prose-orange max-w-none text-neutral-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-2xl text-white mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using Grill Point's website and services, you accept and agree to be bound by the terms and provision of this agreement.</p>
          
          <h2 className="text-2xl text-white mt-8 mb-4">2. Service Usage</h2>
          <p>Our website provides information about our menu, location, and allows you to contact us. You agree to use this site only for lawful purposes.</p>
          
          <h2 className="text-2xl text-white mt-8 mb-4">3. Operating Hours & Delivery</h2>
          <p>We operate from Tarathpora, Ramhall, Kupwara. Delivery times are estimated and may vary due to weather, traffic, and order volumes.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">4. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Your continued use of the service constitutes your agreement to such modifications.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">5. Contact</h2>
          <p>If you have questions about these terms, please contact us at grillpoint@wansaw.com.</p>
        </div>
      </div>
    </div>
  );
}
