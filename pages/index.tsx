import React from 'react';
import Link from 'next/link';
import SignupForm from '@/components/SignupForm';

export default function Home() {
  return (
    <>
      <header className="bg-gray-800 text-white p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Novara</h1>
        <nav className="space-x-4">
          <Link href="/pricing" className="hover:underline">
            Pricing
          </Link>
        </nav>
      </header>

      <main className="p-6 sm:p-12 max-w-4xl mx-auto">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Accelerate Your Innovation with Novara</h2>
          <p className="text-lg mb-6">
            Simplify technology integration, reduce risk, and deliver measurable ROI with our modular platform.
          </p>
          <div className="max-w-md mx-auto">
            <SignupForm />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Modular Integration</h3>
            <p>Quickly connect new technologies with ease using our flexible modular solutions.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Risk Reduction</h3>
            <p>Lower the uncertainty in your innovation projects with proven risk management tools.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Measurable ROI</h3>
            <p>Track and maximize your innovation investments with transparent, data-driven ROI analytics.</p>
          </div>
        </section>

        <section className="text-center">
          <Link
            href="/pricing"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-blue-700"
            aria-label="View Novara pricing plans"
          >
            View Pricing Plans
          </Link>
        </section>
      </main>

      <footer className="bg-gray-800 text-white p-6 text-center">
        &copy; 2024 Novara. All rights reserved.
      </footer>
    </>
  );
}
