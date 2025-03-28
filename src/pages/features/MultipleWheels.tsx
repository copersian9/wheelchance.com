import React from 'react';
import { Helmet } from 'react-helmet-async';

export function MultipleWheels() {
  return (
    <>
      <Helmet>
        <title>Multiple Wheels - Create Multiple Spin Wheels at Once | WheelChance</title>
        <meta name="description" content="Run multiple spin wheels simultaneously or sequentially. Perfect for complex team assignments, tournament brackets, and multi-stage random selections. Try our advanced multi-wheel spinner!" />
        <meta name="keywords" content="multiple wheels, multi wheel spinner, simultaneous spin wheels, sequential wheel spinner, tournament wheel, team assignment wheels, multiple random picker" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Multiple Wheels Spinner</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Run Multiple Wheels Together</h2>
            <p className="text-lg text-gray-600 mb-4">
              Take your random selections to the next level with our Multiple Wheels feature. Create and run multiple wheels simultaneously or sequentially for complex team assignments, tournament matchups, or multi-stage selections.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Advanced Capabilities</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Run wheels simultaneously or one by one</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Link wheel results together</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Customize each wheel independently</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Save multi-wheel configurations</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Popular Use Cases</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Tournament Organization</h3>
                <ul className="space-y-2">
                  <li>Create tournament brackets</li>
                  <li>Match teams or players</li>
                  <li>Determine game order</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Complex Team Building</h3>
                <ul className="space-y-2">
                  <li>Assign roles within teams</li>
                  <li>Create balanced group distributions</li>
                  <li>Match mentors with mentees</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Multi-Stage Events</h3>
                <ul className="space-y-2">
                  <li>Run tiered raffles</li>
                  <li>Create elimination rounds</li>
                  <li>Organize progressive selections</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ol className="space-y-4">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">1</span>
                  <p>Create multiple wheels with custom labels and settings</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">2</span>
                  <p>Choose between simultaneous or sequential spinning</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">3</span>
                  <p>Set up any dependencies between wheels</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">4</span>
                  <p>Run your wheels and get combined results</p>
                </li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Key Benefits</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Time-Saving</h3>
                <p className="text-gray-600">Run multiple selections at once instead of one at a time.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Complex Scenarios</h3>
                <p className="text-gray-600">Handle sophisticated selection requirements easily.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Visual Excitement</h3>
                <p className="text-gray-600">Create engaging visual experiences with multiple spinning wheels.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Flexible Control</h3>
                <p className="text-gray-600">Choose how and when each wheel spins for perfect timing.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}