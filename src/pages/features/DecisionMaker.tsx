import React from 'react';
import { Helmet } from 'react-helmet-async';

export function DecisionMaker() {
  return (
    <>
      <Helmet>
        <title>Decision Maker Wheel - Random Choice Generator | WheelChance</title>
        <meta name="description" content="Make decisions easily with our free decision maker wheel. Perfect for choosing between options, making random selections, and resolving choices quickly. Try our interactive decision spinner!" />
        <meta name="keywords" content="decision maker wheel, random choice generator, decision spinner, choice picker, random decision maker, decision making tool, choice selector" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Decision Maker Wheel</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Make Decisions with Confidence</h2>
            <p className="text-lg text-gray-600 mb-4">
              Stuck between choices? Let our Decision Maker wheel help you make random, unbiased decisions. Whether you're choosing a restaurant, picking a movie, or making any other choice, our tool makes decision-making fun and easy.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Smart Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Weighted decision options</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Save frequent decisions</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Multiple decision modes</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Decision history tracking</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Common Decision Scenarios</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Daily Choices</h3>
                <ul className="space-y-2">
                  <li>Where to eat</li>
                  <li>What movie to watch</li>
                  <li>Weekend activities</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Work Decisions</h3>
                <ul className="space-y-2">
                  <li>Task prioritization</li>
                  <li>Meeting schedules</li>
                  <li>Project assignments</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Group Activities</h3>
                <ul className="space-y-2">
                  <li>Event planning</li>
                  <li>Team activities</li>
                  <li>Game choices</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">How to Use</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ol className="space-y-4">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">1</span>
                  <p>Enter your decision options</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">2</span>
                  <p>Adjust weights if some options are preferred (optional)</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">3</span>
                  <p>Spin the wheel and get your answer</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">4</span>
                  <p>Save your decision wheel for future use</p>
                </li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits of Our Decision Maker</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Quick & Efficient</h3>
                <p className="text-gray-600">Get instant decisions without overthinking.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Unbiased Results</h3>
                <p className="text-gray-600">Remove personal bias from decision-making.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Flexible Options</h3>
                <p className="text-gray-600">Customize weights and preferences for better results.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Decision History</h3>
                <p className="text-gray-600">Track and review past decisions for better choices.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}