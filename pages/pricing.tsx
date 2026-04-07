import React from 'react';
import Link from 'next/link';

export default function Pricing() {
  return (
    <main className="max-w-4xl mx-auto p-6 sm:p-12">
      <h1 className="text-4xl font-bold text-center mb-12">Pricing Plans</h1>
      <p className="text-center text-lg mb-8">
        Choose the plan that fits your company’s innovation needs. Our pricing is designed to scale with your success and minimize upfront risk.
      </p>
      <div className="grid gap-8 sm:grid-cols-3">
        {/* Basic Plan */}
        <div className="border rounded-lg p-6 shadow-sm flex flex-col">
          <h2 className="text-2xl font-semibold mb-3">Basic</h2>
          <p className="text-gray-600 mb-6">Ideal for small teams starting their innovation journey.</p>
          <p className="text-3xl font-bold mb-6">$299/mo</p>
          <ul className="mb-6 space-y-2 flex-1">
            <li>Modular Integration</li>
            <li>Risk Reduction Tools</li>
            <li>Email Support</li>
            <li>Up to 5 users</li>
          </ul>
          <Link href="/" className="mt-auto inline-block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Get Started
          </Link>
        </div>

        {/* Pro Plan */}
        <div className="border rounded-lg p-6 shadow-lg flex flex-col bg-blue-50">
          <h2 className="text-2xl font-semibold mb-3">Pro</h2>
          <p className="text-gray-600 mb-6">For growing innovation teams seeking ROI transparency and support.</p>
          <p className="text-3xl font-bold mb-6">$799/mo</p>
          <ul className="mb-6 space-y-2 flex-1">
            <li>All Basic features</li>
            <li>Advanced ROI Analytics</li>
            <li>Priority Support</li>
            <li>Up to 25 users</li>
          </ul>
          <Link href="/" className="mt-auto inline-block text-center bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">
            Get Started
          </Link>
        </div>

        {/* Enterprise Plan */}
        <div className="border rounded-lg p-6 shadow-sm flex flex-col">
          <h2 className="text-2xl font-semibold mb-3">Enterprise</h2>
          <p className="text-gray-600 mb-6">Custom solutions with dedicated support and pilot program access.</p>
          <p className="text-3xl font-bold mb-6">Contact Us</p>
          <ul className="mb-6 space-y-2 flex-1">
            <li>All Pro features</li>
            <li>Dedicated Account Manager</li>
            <li>Custom Integrations</li>
            <li>Unlimited Users</li>
          </ul>
          <Link href="/" className="mt-auto inline-block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Contact Sales
          </Link>
        </div>
      </div>
    </main>
  );
}
