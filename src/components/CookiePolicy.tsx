'use client';

const CookiePolicy = () => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Cookie Policy</h1>
        <div className="prose prose-lg text-gray-600 space-y-6">
          <p className="text-lg">
            <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">What Are Cookies</h2>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when you visit our website. They help us provide you with a better experience by remembering your preferences and improving site functionality.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How We Use Cookies</h2>
          <p>Nitalaaksha Architecture uses cookies to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Remember your preferences and settings</li>
            <li>Understand how you use our website</li>
            <li>Improve website performance and user experience</li>
            <li>Provide relevant content and services</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Types of Cookies We Use</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Essential Cookies</h3>
              <p>These cookies are necessary for the website to function properly and cannot be disabled.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Analytics Cookies</h3>
              <p>These help us understand how visitors interact with our website by collecting information anonymously.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Functionality Cookies</h3>
              <p>These cookies enable enhanced functionality and personalization, such as remembering your preferences.</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Managing Cookies</h2>
          <p>
            You can control and manage cookies through your browser settings. Please note that disabling cookies may affect the functionality of our website.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated effective date.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p>
            If you have questions about our use of cookies, please contact us:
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

export default CookiePolicy;
