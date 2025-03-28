import React from 'react';
import { Helmet } from 'react-helmet-async';

export function QuickDecisions() {
  return (
    <>
      <Helmet>
        <title>Quick Decisions - Random Decision Maker Tool | WheelChance</title>
        <meta name="description" content="Make quick and unbiased decisions with our interactive decision wheel. Perfect for choosing restaurants, activities, or resolving everyday choices. Try our random decision maker!" />
        <meta name="keywords" content="quick decisions, random decision maker, choice picker, decision wheel, random choice generator, decision making tool, choice selector" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Quick Decisions Made Easy</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">End Decision Paralysis</h2>
            <p className="text-lg text-gray-600 mb-4">
              Stop wasting time on simple decisions. Our Quick Decision wheel helps you make fast, unbiased choices for everyday situations. Whether you're choosing where to eat, what movie to watch, or which task to tackle first, let our wheel make the choice for you.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Decision Making Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Instant random selection</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Option weighting for preferences</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Save frequent decision sets</span>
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
                <h3 className="text-xl font-medium mb-3">Food & Dining</h3>
                <ul className="space-y-2">
                  <li>Restaurant selection</li>
                  <li>Meal planning</li>
                  <li>Takeout choices</li>
                  <li>Cuisine type</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Entertainment</h3>
                <ul className="space-y-2">
                  <li>Movie selection</li>
                  <li>Weekend activities</li>
                  <li>Game choices</li>
                  <li>TV show picks</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Daily Tasks</h3>
                <ul className="space-y-2">
                  <li>Task prioritization</li>
                  <li>Workout routines</li>
                  <li>Chore assignments</li>
                  <li>Break activities</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">1</div>
                  <div>
                    <h3 className="font-medium mb-1">Enter Your Options</h3>
                    <p className="text-gray-600">Add your choices or select from saved decision sets.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">2</div>
                  <div>
                    <h3 className="font-medium mb-1">Adjust Preferences</h3>
                    <p className="text-gray-600">Optionally weight options based on your preferences.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">3</div>
                  <div>
                    <h3 className="font-medium mb-1">Spin the Wheel</h3>
                    <p className="text-gray-600">Let the wheel make a random, unbiased selection.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">4</div>
                  <div>
                    <h3 className="font-medium mb-1">Get Your Answer</h3>
                    <p className="text-gray-600">Accept the wheel's decision and move forward confidently.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits of Quick Decision Making</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Save Time</h3>
                <p className="text-gray-600">Avoid wasting time on simple decisions that drain your mental energy.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Reduce Stress</h3>
                <p className="text-gray-600">Eliminate decision fatigue and anxiety over everyday choices.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Stay Productive</h3>
                <p className="text-gray-600">Keep moving forward instead of getting stuck on minor decisions.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Be Spontaneous</h3>
                <p className="text-gray-600">Add variety to your routine with random, unbiased choices.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}