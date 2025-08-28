'use client';

const PrivacyPolicy = () => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-gray-600 space-y-6">
          <p className="text-lg">
            <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
          <p>
            At Nitalaaksha Architecture, we collect information you provide directly to us, such as when you:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact us for architectural or interior design services</li>
            <li>Request a consultation or quote</li>
            <li>Subscribe to our newsletter</li>
            <li>Fill out contact forms on our website</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide architectural and interior design services</li>
            <li>Respond to your inquiries and requests</li>
            <li>Send you project updates and communications</li>
            <li>Improve our services and website functionality</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p><strong>Email:</strong> nitalaakshaint@gmail.com</p>
            <p><strong>Phone:</strong> +91 8374744785</p>
            <p><strong>Address:</strong> ksr enclave, ranjay&apos;s lakepoint, chandanagar, Hyderabad</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
