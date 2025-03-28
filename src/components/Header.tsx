import React from 'react';
import { ShipWheel as Wheel } from 'lucide-react';
import { Button } from './Button';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../lib/store';
import { SignInModal } from './SignInModal';
import { supabase } from '../lib/supabase';

export function Header() {
  const navigate = useNavigate();
  const { user, showSignIn, setShowSignIn, signOut } = useAuthStore();
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      checkAdminStatus();
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  async function checkAdminStatus() {
    try {
      const { data } = await supabase
        .from('admin_users')
        .select('role')
        .eq('user_id', user?.id)
        .single();
      
      setIsAdmin(!!data);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdmin(false);
    }
  }

  return (
    <>
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-white p-2 rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
                <Wheel className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">WheelChance</h1>
                <p className="text-sm text-blue-100">Free Online Wheel Spinner</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {isAdmin && (
              <Button
                variant="outline"
                onClick={() => navigate('/admin')}
              >
                Admin Dashboard
              </Button>
            )}
            <Button
              variant="secondary"
              onClick={() => (user ? signOut() : setShowSignIn(true))}
            >
              {user ? 'Sign Out' : 'Sign In'}
            </Button>
          </div>
        </div>
      </div>
    </header>
    {showSignIn && <SignInModal onClose={() => setShowSignIn(false)} />}
    </>
  );
}