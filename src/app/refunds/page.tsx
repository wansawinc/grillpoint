export default function Refunds() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-white">Refund & Cancellation Policy</h1>
        <div className="prose prose-invert prose-orange max-w-none text-neutral-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl text-white mt-8 mb-4">Overview</h2>
          <p>We strive to provide the best food experience. If you are not entirely satisfied with your meal, we're here to help.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">Order Cancellations</h2>
          <p>Since our food is prepared fresh to order, cancellations must be made within 5 minutes of placing your order. After the preparation process has begun, the order cannot be canceled.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">Refunds</h2>
          <p>Refunds (if applicable) are processed if:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>The wrong item was delivered to you.</li>
            <li>The food was spoiled or had quality issues upon arrival.</li>
            <li>Delivery was severely delayed beyond reasonable estimates without notice.</li>
          </ul>
          <p className="mt-4">Please contact us immediately via phone (+91 6005520393) if there is an issue with your order.</p>

          <h2 className="text-2xl text-white mt-8 mb-4">Processing</h2>
          <p>Approved refunds will be processed directly back to the original method of payment within 5-7 business days, depending on your bank or payment provider.</p>
        </div>
      </div>
    </div>
  );
}
