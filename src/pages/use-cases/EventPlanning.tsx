import React from 'react';
import { Helmet } from 'react-helmet-async';

export function EventPlanning() {
  return (
    <>
      <Helmet>
        <title>Event Planning Tools & Activities | WheelChance</title>
        <meta name="description" content="Make your events more engaging with our interactive spin wheels. Perfect for raffles, giveaways, activity selection, and event organization. Create memorable experiences!" />
        <meta name="keywords" content="event planning tools, event activities, raffle wheel, giveaway spinner, event games, party activities, event organization, interactive events" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Event Planning Tools</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Create Memorable Events</h2>
            <p className="text-lg text-gray-600 mb-4">
              Transform your events into unforgettable experiences with our interactive spin wheels. Perfect for corporate events, parties, fundraisers, trade shows, and any occasion where you want to engage your audience and create excitement.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Event Applications</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Prize drawings and raffles</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Activity selection and scheduling</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Giveaway management</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Interactive audience engagement</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Perfect for Any Event Type</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Corporate Events</h3>
                <ul className="space-y-2">
                  <li>Trade show booth activities</li>
                  <li>Conference ice breakers</li>
                  <li>Team building exercises</li>
                  <li>Award ceremonies</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Social Events</h3>
                <ul className="space-y-2">
                  <li>Birthday party games</li>
                  <li>Wedding reception activities</li>
                  <li>Holiday celebrations</li>
                  <li>Family reunions</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Fundraising Events</h3>
                <ul className="space-y-2">
                  <li>Charity raffles</li>
                  <li>Silent auction activities</li>
                  <li>Donor recognition</li>
                  <li>Prize distributions</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Event Planning Made Easy</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">1</div>
                  <div>
                    <h3 className="font-medium mb-1">Professional Presentation</h3>
                    <p className="text-gray-600">Create visually appealing wheels that match your event theme and branding.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">2</div>
                  <div>
                    <h3 className="font-medium mb-1">Easy Management</h3>
                    <p className="text-gray-600">Organize multiple activities and prizes with our intuitive interface.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">3</div>
                  <div>
                    <h3 className="font-medium mb-1">Audience Engagement</h3>
                    <p className="text-gray-600">Keep attendees excited and involved with interactive spinning animations.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">4</div>
                  <div>
                    <h3 className="font-medium mb-1">Fair Selection</h3>
                    <p className="text-gray-600">Ensure transparent and unbiased prize distributions and activity selections.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits for Event Planners</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Time Saving</h3>
                <p className="text-gray-600">Streamline event activities and prize distributions with automated selections.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Increased Participation</h3>
                <p className="text-gray-600">Boost attendee engagement with interactive and exciting activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Professional Image</h3>
                <p className="text-gray-600">Present a polished and modern approach to event activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Flexible Solutions</h3>
                <p className="text-gray-600">Adapt wheels for different event types and audience sizes.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}