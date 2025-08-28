'use client';

const TermsOfService = () => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-lg text-gray-600 space-y-6">
          <p className="text-lg">
            <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
          <p>
            By accessing and using Nitalaaksha Architecture&apos;s services, you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Services Provided</h2>
          <p>Nitalaaksha Architecture provides:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Architectural design and planning services</li>
            <li>Interior design consultation and implementation</li>
            <li>3D visualization and modeling</li>
            <li>Project management for construction and renovation</li>
            <li>Custom design solutions for residential and commercial spaces</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Client Responsibilities</h2>
          <p>Clients agree to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate project requirements and site information</li>
            <li>Make timely payments as per agreed terms</li>
            <li>Obtain necessary permits and approvals</li>
            <li>Provide access to project sites when required</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
          <p>
            All design concepts, drawings, and intellectual property created by Nitalaaksha Architecture remain our property until full payment is received.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p>
            Nitalaaksha Architecture&apos;s liability is limited to the value of services provided. We are not responsible for construction defects or issues arising from contractor work.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Information</h2>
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

export default TermsOfService;
