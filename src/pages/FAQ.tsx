import React from 'react';

export function FAQ() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h1>
      
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">How do I use the spin wheel?</h2>
          <p className="text-gray-600">
            Using our spin wheel is simple! Just follow these steps:
            <ol className="list-decimal ml-6 mt-2 space-y-2">
              <li>Choose a wheel type or create a custom wheel</li>
              <li>Add your own labels or use the pre-filled options</li>
              <li>Customize colors and settings if desired</li>
              <li>Click the spin button to start</li>
              <li>Wait for the wheel to stop to see your result</li>
            </ol>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Is WheelChance really free?</h2>
          <p className="text-gray-600">
            Yes! WheelChance is completely free to use. All features are available without any cost, including:
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>Creating unlimited wheels</li>
              <li>All wheel types and templates</li>
              <li>Customization options</li>
              <li>Saving and sharing wheels</li>
            </ul>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Can I save my wheels?</h2>
          <p className="text-gray-600">
            Yes! Create a free account to:
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>Save your custom wheels</li>
              <li>Access your wheels from any device</li>
              <li>Share wheels with others</li>
              <li>Make wheels public or private</li>
            </ul>
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">What can I use WheelChance for?</h2>
          <p className="text-gray-600">
            WheelChance is versatile and perfect for:
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>Classroom activities and student engagement</li>
              <li>Team building exercises and ice breakers</li>
              <li>Event planning and prize drawings</li>
              <li>Making random selections and decisions</li>
              <li>Creating interactive games and activities</li>
            </ul>
          </p>
        </div>
      </div>
    </div>
  );
}