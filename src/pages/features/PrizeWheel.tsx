import React from 'react';
import { Helmet } from 'react-helmet-async';

export function PrizeWheel() {
  return (
    <>
      <Helmet>
        <title>Prize Wheel - Interactive Prize Spinner for Events | WheelChance</title>
        <meta name="description" content="Create exciting prize wheels for events, giveaways, and promotions. Our interactive prize spinner adds fun and suspense to any event. Perfect for raffles, trade shows, and parties!" />
        <meta name="keywords" content="prize wheel, spin to win wheel, raffle wheel, giveaway wheel, interactive prize spinner, event prize wheel, digital prize wheel, promotional wheel spinner" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Interactive Prize Wheel</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Make Your Events More Exciting</h2>
            <p className="text-lg text-gray-600 mb-4">
              Transform your events and promotions with our interactive Prize Wheel. Create engaging experiences that keep your audience excited and participating. Perfect for trade shows, parties, fundraisers, and any event where you want to add an element of fun and chance.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Professional Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Custom prize labels and values</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Probability control for prizes</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Animated spinning effects</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Winner celebration animations</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Perfect for Any Event</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Trade Shows & Exhibitions</h3>
                <ul className="space-y-2">
                  <li>Attract visitors to your booth</li>
                  <li>Generate leads with exciting prizes</li>
                  <li>Create memorable brand experiences</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Parties & Celebrations</h3>
                <ul className="space-y-2">
                  <li>Add excitement to gift-giving</li>
                  <li>Create fun party games</li>
                  <li>Make raffles more interactive</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Promotional Events</h3>
                <ul className="space-y-2">
                  <li>Run engaging giveaways</li>
                  <li>Increase social media engagement</li>
                  <li>Drive customer participation</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Easy Setup Process</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ol className="space-y-4">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">1</span>
                  <p>Add your prizes and customize probabilities</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">2</span>
                  <p>Choose colors and design elements</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">3</span>
                  <p>Preview and test your wheel</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">4</span>
                  <p>Share or embed on your platform</p>
                </li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Why Choose Our Prize Wheel?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Professional Design</h3>
                <p className="text-gray-600">Sleek, modern interface that looks great on any screen.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Customizable</h3>
                <p className="text-gray-600">Match your brand colors and style perfectly.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Fair & Random</h3>
                <p className="text-gray-600">True randomization with optional probability weights.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Analytics</h3>
                <p className="text-gray-600">Track spins, winners, and engagement metrics.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}