import React from 'react';

export function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-blue max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p className="text-gray-600">
            We collect information that you provide directly to us when you:
          </p>
          <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-600">
            <li>Create an account</li>
            <li>Create and save wheels</li>
            <li>Share wheels publicly</li>
            <li>Contact us for support</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p className="text-gray-600">
            We use the information we collect to:
          </p>
          <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-600">
            <li>Provide and maintain our service</li>
            <li>Save your custom wheels</li>
            <li>Improve our features</li>
            <li>Respond to your requests</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
          <p className="text-gray-600">
            We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
          <p className="text-gray-600">
            You have the right to:
          </p>
          <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-600">
            <li>Access your personal information</li>
            <li>Update or correct your information</li>
            <li>Delete your account and data</li>
            <li>Opt out of communications</li>
          </ul>
        </section>
      </div>
    </div>
  );
}