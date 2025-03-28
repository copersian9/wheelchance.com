import React from 'react';
import { Helmet } from 'react-helmet-async';

export function RandomNamePicker() {
  return (
    <>
      <Helmet>
        <title>Random Name Picker - Free Online Name Selection Tool | WheelChance</title>
        <meta name="description" content="Use our free random name picker wheel for fair and engaging name selections. Perfect for teachers, classrooms, team building, and group activities. Try it now!" />
        <meta name="keywords" content="random name picker, name selector, classroom name picker, random student picker, fair selection tool, random name generator wheel, random name selector online" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Random Name Picker Wheel</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">The Ultimate Random Name Selection Tool</h2>
            <p className="text-lg text-gray-600 mb-4">
              Our Random Name Picker wheel brings fairness and excitement to name selection. Whether you're a teacher choosing students for participation, a team leader selecting presenters, or organizing group activities, our tool makes the process fun and unbiased.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Key Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Fair and random selection algorithm</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Save and reuse name lists</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Customizable wheel colors and animations</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Track selected names history</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Perfect for Education</h2>
            <p className="text-lg text-gray-600 mb-4">
              Teachers love our Random Name Picker for its ability to:
            </p>
            <ul className="grid gap-4">
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-medium mb-2">Enhance Student Participation</h3>
                <p className="text-gray-600">Ensure every student gets a fair chance to participate in class discussions and activities.</p>
              </li>
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-medium mb-2">Create Engaging Activities</h3>
                <p className="text-gray-600">Turn routine classroom tasks into exciting moments that capture students' attention.</p>
              </li>
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-medium mb-2">Maintain Fairness</h3>
                <p className="text-gray-600">Eliminate bias in student selection with our truly random algorithm.</p>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">How to Use</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ol className="space-y-4">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">1</span>
                  <p>Enter names manually or import from a spreadsheet</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">2</span>
                  <p>Customize wheel appearance (optional)</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">3</span>
                  <p>Click spin and watch the excitement build</p>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 mt-1">4</span>
                  <p>Save your wheel for future use</p>
                </li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Why Choose Our Random Name Picker?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Free Forever</h3>
                <p className="text-gray-600">No hidden fees or premium features. All functionality is available to everyone.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Easy to Use</h3>
                <p className="text-gray-600">Intuitive interface that requires no training or setup time.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Mobile Friendly</h3>
                <p className="text-gray-600">Works perfectly on all devices - use it anywhere, anytime.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Save & Share</h3>
                <p className="text-gray-600">Create an account to save your wheels and share them with others.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}