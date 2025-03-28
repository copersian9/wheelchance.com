import React from 'react';
import { Helmet } from 'react-helmet-async';

export function TeamBuilding() {
  return (
    <>
      <Helmet>
        <title>Team Building Activities & Games | WheelChance</title>
        <meta name="description" content="Enhance team collaboration with our interactive team building wheels. Perfect for ice breakers, group activities, team assignments, and corporate events. Make team building fun and effective!" />
        <meta name="keywords" content="team building activities, group games, ice breakers, team collaboration, corporate team building, team bonding activities, virtual team building, team development" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Team Building Activities</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Build Stronger Teams Through Interactive Activities</h2>
            <p className="text-lg text-gray-600 mb-4">
              Transform your team building sessions into engaging experiences with our interactive spin wheels. Perfect for corporate events, workshops, retreats, and any situation where you want to strengthen team bonds and improve collaboration.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Team Building Applications</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Ice breaker activities and introductions</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Random team formation and pairing</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Group activity selection</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Role assignment and task distribution</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Activities for Every Team Type</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Corporate Teams</h3>
                <ul className="space-y-2">
                  <li>Department mixer activities</li>
                  <li>Cross-functional team formation</li>
                  <li>Leadership development exercises</li>
                  <li>Project team assignments</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Remote Teams</h3>
                <ul className="space-y-2">
                  <li>Virtual ice breakers</li>
                  <li>Online team games</li>
                  <li>Digital collaboration exercises</li>
                  <li>Remote social activities</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Educational Teams</h3>
                <ul className="space-y-2">
                  <li>Study group formation</li>
                  <li>Project team assignments</li>
                  <li>Peer review pairs</li>
                  <li>Learning activity groups</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Team Building Made Easy</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">1</div>
                  <div>
                    <h3 className="font-medium mb-1">Fair Team Formation</h3>
                    <p className="text-gray-600">Create balanced teams with random selection while considering skills and experience.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">2</div>
                  <div>
                    <h3 className="font-medium mb-1">Interactive Engagement</h3>
                    <p className="text-gray-600">Keep team members engaged with exciting spinning animations and random selections.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">3</div>
                  <div>
                    <h3 className="font-medium mb-1">Activity Variety</h3>
                    <p className="text-gray-600">Choose from various pre-made activities or create custom team building exercises.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">4</div>
                  <div>
                    <h3 className="font-medium mb-1">Progress Tracking</h3>
                    <p className="text-gray-600">Monitor team participation and activity completion over time.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits of Interactive Team Building</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Improved Communication</h3>
                <p className="text-gray-600">Foster open dialogue and better understanding between team members.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Enhanced Collaboration</h3>
                <p className="text-gray-600">Build stronger working relationships through shared experiences.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Increased Engagement</h3>
                <p className="text-gray-600">Keep team members actively participating in development activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Team Cohesion</h3>
                <p className="text-gray-600">Strengthen team bonds and build a more unified work culture.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}