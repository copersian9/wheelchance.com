import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Loader } from 'lucide-react';
import { CreateWheel } from './components/CreateWheel';
import { MultiWheel } from './components/MultiWheel';
import { WheelList } from './components/WheelList';
import { PublicWheels } from './components/PublicWheels';
import { FAQ } from './pages/FAQ';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { RandomNamePicker } from './pages/features/RandomNamePicker';
import { TeamGenerator } from './pages/features/TeamGenerator';
import { PrizeWheel } from './pages/features/PrizeWheel';
import { DecisionMaker } from './pages/features/DecisionMaker';
import { MultipleWheels } from './pages/features/MultipleWheels';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminUsers } from './pages/admin/Users';
import { AdminBackups } from './pages/admin/Backups';
import { Reports } from './pages/admin/Reports';
import { Settings } from './pages/admin/Settings';
import { Support } from './pages/admin/Support';
import { ClassroomActivities } from './pages/use-cases/ClassroomActivities';
import { TeamBuilding } from './pages/use-cases/TeamBuilding';
import { EventPlanning } from './pages/use-cases/EventPlanning';
import { PartyGames } from './pages/use-cases/PartyGames';
import { QuickDecisions } from './pages/use-cases/QuickDecisions';
import { Contact } from './pages/Contact';
import { useAuthStore, initializeAuth } from './lib/store';
import { Footer } from './components/Footer';

function Home() {
  const authLoading = useAuthStore((state) => state.authLoading);
  const profileLoading = useAuthStore((state) => state.profileLoading);
  const initialized = useAuthStore((state) => state.initialized);
  const user = useAuthStore((state) => state.user);

  // Initialize auth on component mount
  React.useEffect(() => {
    if (!initialized) {
      initializeAuth();
    }
  }, []);

  if (authLoading || !initialized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader className="h-8 w-8 text-blue-600 animate-spin" />
        <p className="mt-4 text-sm text-gray-600">Loading...</p>
      </div>
    );
  }

  if (user && profileLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader className="h-8 w-8 text-blue-600 animate-spin" />
        <p className="mt-4 text-sm text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Best Free Online Spin Wheel & Random Picker Tool
        </h1>
        <div className="space-y-4">
          <p className="text-lg text-gray-600">
            Create interactive spin wheels for classrooms, team building, and quick decisions. Our free wheel spinner 
            is perfect for teachers, event planners, and anyone looking for an engaging way to make random selections!
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Create Your Custom Wheel</h2>
            <p className="text-gray-600">Design your perfect spin wheel with custom labels and settings</p>
          </div>
        </div>
        <CreateWheel />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Multiple Wheel Spinner</h2>
        <p className="text-gray-600 mb-4">Create multiple interactive wheels for team selection, group activities, or event planning.</p>
        <MultiWheel />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Public Spin Wheels</h2>
        <p className="text-gray-600 mb-4">Explore and use community-created wheels for various purposes - from classroom activities to party games.</p>
        <PublicWheels />
      </div>

      {user && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your Custom Wheels</h2>
          <p className="text-gray-600 mb-4">Access your saved custom wheels with personalized settings and labels.</p>
          <WheelList />
        </div>
      )}
      
      <section className="py-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why Choose Our Wheel Spinner?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Free & Easy to Use</h3>
            <p className="text-gray-600">Create and customize spin wheels in seconds with our user-friendly interface. No registration required!</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Multiple Categories</h3>
            <p className="text-gray-600">Support for various wheel types - from random name pickers to interactive prize wheels and team generators.</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Customizable Options</h3>
            <p className="text-gray-600">Personalize your wheel spinner with custom colors, labels, and probability settings.</p>
          </div>
        </div>
      </section>
      <section className="py-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Perfect For Every Occasion</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Classroom Activities</h3>
            <p className="text-gray-600">Engage students with interactive learning games and random selections.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Team Building</h3>
            <p className="text-gray-600">Create fun group activities and ice breakers for your team.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Event Planning</h3>
            <p className="text-gray-600">Make events exciting with prize wheels and raffle drawings.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Quick Decisions</h3>
            <p className="text-gray-600">Let the wheel help you make random choices quickly and fairly.</p>
          </div>
        </div>
      </section>
      <section className="py-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">How do I use the spin wheel?</h3>
            <p className="text-gray-600">Simply add your labels or options, customize the wheel if desired, and click the spin button. The wheel will randomly select one of your options. Perfect for quick decisions or random selections!</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Is the wheel spinner really free?</h3>
            <p className="text-gray-600">Yes! Our wheel spinner is completely free to use with all features included. No hidden fees, no subscriptions required. Create as many wheels as you want!</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Can I save my custom wheels?</h3>
            <p className="text-gray-600">Yes! Create a free account to save your custom wheels, access them anytime, and share them with others. You can also make your wheels public for the community to use.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">What can I use the wheel spinner for?</h3>
            <p className="text-gray-600">Our wheel spinner is versatile! Use it for classroom activities, team building exercises, random name picking, prize drawings, decision making, party games, and more. Create multiple wheels for different purposes.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-medium text-lg mb-2">Can I customize the wheel's appearance?</h3>
            <p className="text-gray-600">Absolutely! Customize colors, add your own labels, adjust probability settings, and even create multiple wheels for group activities. Make the wheel spinner match your needs perfectly.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const user = useAuthStore((state) => state.user);
  const initialized = useAuthStore((state) => state.initialized);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/features/random-name-picker" element={<RandomNamePicker />} />
          <Route path="/features/team-generator" element={<TeamGenerator />} />
          <Route path="/features/prize-wheel" element={<PrizeWheel />} />
          <Route path="/features/decision-maker" element={<DecisionMaker />} />
          <Route path="/features/multiple-wheels" element={<MultipleWheels />} />
          {initialized && user && (
            <>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/backups" element={<AdminBackups />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/support" element={<Support />} />
            </>
          )}
          <Route path="/use-cases/classroom-activities" element={<ClassroomActivities />} />
          <Route path="/use-cases/team-building" element={<TeamBuilding />} />
          <Route path="/use-cases/event-planning" element={<EventPlanning />} />
          <Route path="/use-cases/party-games" element={<PartyGames />} />
          <Route path="/use-cases/quick-decisions" element={<QuickDecisions />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}