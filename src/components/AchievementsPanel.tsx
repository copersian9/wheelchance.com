import React from 'react';
import { Award, Bell, Star, Trophy } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from './Button';
import type { Achievement, UserAchievement } from '../lib/types';

interface AchievementsPanelProps {
  userId: string;
}

export function AchievementsPanel({ userId }: AchievementsPanelProps) {
  const [achievements, setAchievements] = React.useState<(Achievement & { user_progress: UserAchievement | null })[]>([]);
  const [notifications, setNotifications] = React.useState<{ id: string; achievement: Achievement }[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showNotifications, setShowNotifications] = React.useState(false);

  React.useEffect(() => {
    loadAchievements();
    loadNotifications();
  }, [userId]);

  async function loadAchievements() {
    try {
      const { data, error } = await supabase
        .from('wheel_achievements')
        .select(`
          *,
          user_progress:user_achievements(*)
        `)
        .eq('user_progress.user_id', userId)
        .order('points', { ascending: false });

      if (error) throw error;
      setAchievements(data || []);
    } catch (error) {
      console.error('Error loading achievements:', error);
    } finally {
      setLoading(false);
    }
  }

  async function loadNotifications() {
    try {
      const { data, error } = await supabase
        .from('achievement_notifications')
        .select(`
          id,
          achievement:wheel_achievements(*)
        `)
        .eq('user_id', userId)
        .is('read_at', null)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotifications(data || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  }

  async function markNotificationRead(notificationId: string) {
    try {
      const { error } = await supabase
        .from('achievement_notifications')
        .update({ read_at: new Date().toISOString() })
        .eq('id', notificationId);

      if (error) throw error;
      setNotifications(notifications.filter(n => n.id !== notificationId));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h2 className="text-xl font-semibold">Achievements</h2>
        </div>
        
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative"
          >
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {notifications.length}
              </span>
            )}
          </Button>

          {showNotifications && notifications.length > 0 && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg z-50">
              <div className="p-3 border-b">
                <h3 className="font-medium">New Achievements</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-3 border-b hover:bg-gray-50 flex items-start space-x-3"
                  >
                    <Award className="h-5 w-5 text-yellow-500 shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium">{notification.achievement.name}</p>
                      <p className="text-sm text-gray-500">{notification.achievement.description}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => markNotificationRead(notification.id)}
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => {
          const progress = achievement.user_progress?.[0];
          const isCompleted = !!progress?.completed_at;
          const progressValue = progress?.progress || 0;
          const target = (achievement.criteria as any).count || 1;
          const percentage = Math.min((progressValue / target) * 100, 100);

          return (
            <div
              key={achievement.id}
              className={`bg-white rounded-lg p-4 border-2 transition-colors ${
                isCompleted ? 'border-yellow-500' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${isCompleted ? 'bg-yellow-100' : 'bg-gray-100'}`}>
                  {isCompleted ? (
                    <Trophy className="h-6 w-6 text-yellow-500" />
                  ) : (
                    <Star className="h-6 w-6 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{achievement.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{achievement.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Progress</span>
                      <span className="font-medium">
                        {progressValue} / {target}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isCompleted ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Points</span>
                      <span className="font-medium text-yellow-600">
                        {achievement.points}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}