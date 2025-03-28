import React from 'react';
import { Helmet } from 'react-helmet-async';

export function PartyGames() {
  return (
    <>
      <Helmet>
        <title>Party Games & Activities - Interactive Party Entertainment | WheelChance</title>
        <meta name="description" content="Make your parties more fun with our interactive party games and spin wheels. Perfect for birthdays, celebrations, game nights, and social gatherings. Create exciting party moments!" />
        <meta name="keywords" content="party games, party activities, birthday games, celebration games, interactive party games, party entertainment, game night ideas, social games" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Party Games & Activities</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Add Excitement to Any Party</h2>
            <p className="text-lg text-gray-600 mb-4">
              Transform your parties into unforgettable experiences with our interactive spin wheels. Perfect for birthdays, celebrations, game nights, and any social gathering where you want to create fun and excitement.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Party Game Features</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Truth or Dare wheels</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Party challenges and dares</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Prize and forfeit wheels</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Interactive group activities</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Games for Every Party Type</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Birthday Parties</h3>
                <ul className="space-y-2">
                  <li>Gift opening order</li>
                  <li>Party game selection</li>
                  <li>Prize drawings</li>
                  <li>Activity rotation</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Game Nights</h3>
                <ul className="space-y-2">
                  <li>Game selection wheel</li>
                  <li>Team formation</li>
                  <li>Challenge wheels</li>
                  <li>Player order picker</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Holiday Parties</h3>
                <ul className="space-y-2">
                  <li>Secret Santa matching</li>
                  <li>Holiday games</li>
                  <li>Gift exchange order</li>
                  <li>Festive challenges</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Party Entertainment Made Easy</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">1</div>
                  <div>
                    <h3 className="font-medium mb-1">Quick Setup</h3>
                    <p className="text-gray-600">Get party games ready in minutes with pre-made templates or custom wheels.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">2</div>
                  <div>
                    <h3 className="font-medium mb-1">Easy Customization</h3>
                    <p className="text-gray-600">Tailor games to your party theme and audience preferences.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">3</div>
                  <div>
                    <h3 className="font-medium mb-1">Interactive Fun</h3>
                    <p className="text-gray-600">Keep guests engaged with exciting spinning animations and random selections.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">4</div>
                  <div>
                    <h3 className="font-medium mb-1">Fair Play</h3>
                    <p className="text-gray-600">Ensure everyone gets equal participation in party activities.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits of Interactive Party Games</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Ice Breakers</h3>
                <p className="text-gray-600">Help guests mingle and get comfortable with fun interactive activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Endless Variety</h3>
                <p className="text-gray-600">Keep the party exciting with different games and challenges.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Group Engagement</h3>
                <p className="text-gray-600">Get everyone involved with inclusive party activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Memorable Moments</h3>
                <p className="text-gray-600">Create lasting memories with unique and fun party experiences.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}