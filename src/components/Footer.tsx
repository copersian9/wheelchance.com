import { ShipWheel } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2">
              <ShipWheel className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl">WheelChance</span>
            </div>
            <p className="mt-4 text-gray-600">
              Create and share interactive spinning wheels for random selections, team building, and decision making.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/features/random-name-picker" className="hover:text-blue-600">Random Name Picker</Link></li>
              <li><Link to="/features/team-generator" className="hover:text-blue-600">Team Generator</Link></li>
              <li><Link to="/features/prize-wheel" className="hover:text-blue-600">Prize Wheel</Link></li>
              <li><Link to="/features/decision-maker" className="hover:text-blue-600">Decision Maker</Link></li>
              <li><Link to="/features/multiple-wheels" className="hover:text-blue-600">Multiple Wheels</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Use Cases</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/use-cases/classroom-activities" className="hover:text-blue-600">Classroom Activities</Link></li>
              <li><Link to="/use-cases/team-building" className="hover:text-blue-600">Team Building</Link></li>
              <li><Link to="/use-cases/event-planning" className="hover:text-blue-600">Event Planning</Link></li>
              <li><Link to="/use-cases/party-games" className="hover:text-blue-600">Party Games</Link></li>
              <li><Link to="/use-cases/quick-decisions" className="hover:text-blue-600">Quick Decisions</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/faq" className="hover:text-blue-600">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-gray-600">
          <p>© {new Date().getFullYear()} WheelChance. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}