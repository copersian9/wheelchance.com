import React from 'react';
import { Helmet } from 'react-helmet-async';

export function ClassroomActivities() {
  return (
    <>
      <Helmet>
        <title>Classroom Activities - Interactive Learning Tools | WheelChance</title>
        <meta name="description" content="Enhance classroom engagement with our interactive spin wheels. Perfect for student selection, group formation, topic selection, and educational games. Make learning fun!" />
        <meta name="keywords" content="classroom activities, educational games, student engagement, random student picker, classroom management tool, teaching activities, interactive learning, classroom games" />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Classroom Activities</h1>
        
        <div className="prose prose-blue max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Engage Students with Interactive Learning</h2>
            <p className="text-lg text-gray-600 mb-4">
              Transform your classroom into an exciting learning environment with our interactive spin wheels. Perfect for teachers looking to increase student participation, make fair selections, and add an element of fun to daily activities.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-medium mb-3">Educational Applications</h3>
              <ul className="grid gap-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Random student selection for participation</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Group formation for projects</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Topic selection for assignments</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  <span>Educational games and quizzes</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Activity Ideas for Every Subject</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Language Arts</h3>
                <ul className="space-y-2">
                  <li>Vocabulary word selection</li>
                  <li>Story prompt generation</li>
                  <li>Reading order selection</li>
                  <li>Discussion topic picker</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Mathematics</h3>
                <ul className="space-y-2">
                  <li>Problem solving order</li>
                  <li>Math fact practice</li>
                  <li>Group math challenges</li>
                  <li>Topic review selection</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-medium mb-3">Science & Social Studies</h3>
                <ul className="space-y-2">
                  <li>Experiment group assignment</li>
                  <li>Research topic selection</li>
                  <li>Presentation order</li>
                  <li>Review game categories</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Classroom Management Made Easy</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">1</div>
                  <div>
                    <h3 className="font-medium mb-1">Fair Student Selection</h3>
                    <p className="text-gray-600">Ensure every student gets equal participation opportunities with random selection.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">2</div>
                  <div>
                    <h3 className="font-medium mb-1">Efficient Group Formation</h3>
                    <p className="text-gray-600">Create balanced groups quickly for any class activity or project.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">3</div>
                  <div>
                    <h3 className="font-medium mb-1">Engaging Review Games</h3>
                    <p className="text-gray-600">Turn review sessions into exciting games with random topic selection.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3 shrink-0">4</div>
                  <div>
                    <h3 className="font-medium mb-1">Time Management</h3>
                    <p className="text-gray-600">Keep activities moving smoothly with quick, fair selections.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Benefits for Teachers</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Increased Engagement</h3>
                <p className="text-gray-600">Keep students attentive and excited about participating in class activities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Time Efficiency</h3>
                <p className="text-gray-600">Quickly organize activities and transitions without losing teaching time.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Fair Participation</h3>
                <p className="text-gray-600">Ensure equal opportunities for all students to participate and contribute.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-medium text-lg mb-3">Flexible Implementation</h3>
                <p className="text-gray-600">Adapt the tool for various subjects, grade levels, and teaching styles.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}