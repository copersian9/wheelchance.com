import React from 'react';
import { Helmet } from 'react-helmet-async';

export function TeamGenerator() {
  return (
    <>
      <Helmet>
        <title>Team Generator Wheel - Random Team Builder Tool | WheelChance</title>
        <meta name="description" content="Create balanced teams effortlessly with our free team generator wheel. Perfect for sports, classroom groups, workplace teams, and more. Try our fair team allocation tool!" />
        <meta name="keywords" content="team generator, random team maker, group creator, team builder tool, fair team selector, classroom group maker, sports team generator" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Team Generator Wheel</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Create Balanced Teams Instantly</h2>
            <p className="text-lg text-gray-600 mb-4">
              Our Team Generator wheel takes the hassle out of creating fair and balanced teams. Whether you're organizing sports activities, classroom projects, or workplace collaborations, our tool ensures random and equitable team distribution.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Advanced Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Multiple team generation modes</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Skill-based team balancing</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Custom team sizes and names</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Save team configurations</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Perfect for Multiple Settings</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Sports & Recreation</h3>
                <ul className="space-y-2">
                  <li>Create balanced teams for pickup games</li>
                  <li>Organize tournament brackets</li>
                  <li>Mix skill levels fairly</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Education</h3>
                <ul className="space-y-2">
                  <li>Form study groups</li>
                  <li>Create project teams</li>
                  <li>Organize classroom activities</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Workplace</h3>
                <ul className="space-y-2">
                  <li>Build cross-functional teams</li>
                  <li>Organize team-building activities</li>
                  <li>Create workshop groups</li>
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
                  <p>Enter participant names or import from a list</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">2</span>
                  <p>Choose the number of teams or team size</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">3</span>
                  <p>Set any special requirements (optional)</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">4</span>
                  <p>Generate teams with one click</p>
                </li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits of Our Team Generator</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Time-Saving</h3>
                <p className="text-gray-600">Create teams in seconds instead of manual selection.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Fair Distribution</h3>
                <p className="text-gray-600">Ensure unbiased team allocation every time.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Flexible Options</h3>
                <p className="text-gray-600">Customize team sizes and requirements to your needs.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Easy Sharing</h3>
                <p className="text-gray-600">Share team assignments instantly with all participants.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}