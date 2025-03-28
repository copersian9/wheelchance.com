import { create } from 'zustand';
import { supabase } from './supabase';
import { toast } from 'react-hot-toast';
import type { UserProfile, Achievement, UserAchievement, AchievementNotification } from './types';

export async function initializeAuth() {
  useAuthStore.setState({ authLoading: true });
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    useAuthStore.setState({ user: session?.user ?? null });
    if (session?.user) {
      useAuthStore.setState({ profileLoading: true });
      const store = useAuthStore.getState();
      await Promise.all([
        store.loadProfile(),
        store.loadAchievements(),
        store.loadNotifications()
      ]);
    }
  } catch (error) {
    console.error('Auth initialization error:', error);
    useAuthStore.setState({ 
      user: null,
      profile: null,
      achievements: [],
      notifications: [],
      authLoading: false,
      profileLoading: false,
      initialized: true
    });
  } finally {
    useAuthStore.setState({ 
      authLoading: false,
      profileLoading: false,
      initialized: true
    });
  }
}

interface User {
  id: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  achievements: (Achievement & { user_progress: UserAchievement | null })[];
  notifications: (AchievementNotification & { achievement: Achievement })[];
  authLoading: boolean;
  profileLoading: boolean;
  initialized: boolean;
  showSignIn: boolean;
  setShowSignIn: (show: boolean) => void;
  signOut: () => Promise<void>;
  loadProfile: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  loadAchievements: () => Promise<void>;
  loadNotifications: () => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  setInitialized: (initialized: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  achievements: [],
  notifications: [],
  authLoading: false,
  profileLoading: false,
  initialized: false,
  showSignIn: false,
  setShowSignIn: (show) => set({ showSignIn: show }),
  setInitialized: (initialized) => set({ initialized }),
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null, profile: null, achievements: [], notifications: [] });
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error('Failed to sign out');
    }
  },
  loadProfile: async () => {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', useAuthStore.getState().user?.id)
        .single();

      if (error) throw error;
      set({ profile });
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  },
  updateProfile: async (updates) => {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .update(updates)
        .eq('user_id', useAuthStore.getState().user?.id)
        .select()
        .single();

      if (error) throw error;
      set({ profile });
    } catch (error) {
      console.error('Error updating user profile:', error);
    }
  },
  loadAchievements: async () => {
    try {
      const { data, error } = await supabase
        .from('wheel_achievements')
        .select(`
          *,
          user_progress:user_achievements(*)
        `)
        .eq('user_progress.user_id', useAuthStore.getState().user?.id)
        .order('points', { ascending: false });

      if (error) throw error;
      set({ achievements: data || [] });
    } catch (error) {
      console.error('Error loading achievements:', error);
    }
  },
  loadNotifications: async () => {
    try {
      const { data, error } = await supabase
        .from('achievement_notifications')
        .select(`
          *,
          achievement:wheel_achievements(*)
        `)
        .eq('user_id', useAuthStore.getState().user?.id)
        .is('read_at', null)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ notifications: data || [] });
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  },
  markNotificationRead: async (notificationId: string) => {
    try {
      const { error } = await supabase
        .from('achievement_notifications')
        .update({ read_at: new Date().toISOString() })
        .eq('id', notificationId);

      if (error) throw error;
      set(state => ({
        notifications: state.notifications.filter(n => n.id !== notificationId)
      }));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  },
}));

      


supabase.auth.onAuthStateChange(async (_event, session) => {
  useAuthStore.setState({ user: session?.user ?? null });
  if (session?.user) {
    useAuthStore.setState({ profileLoading: true });
    const store = useAuthStore.getState();
    await Promise.all([
      store.loadProfile(),
      store.loadAchievements(),
      store.loadNotifications()
    ]);
    useAuthStore.setState({ profileLoading: false });
  } else {
    useAuthStore.setState({
      profile: null,
      achievements: [],
      notifications: [],
      profileLoading: false
    });
  }
});