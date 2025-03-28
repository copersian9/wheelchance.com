import React from 'react';
import { BarChart3, Clock, Hash, Trophy, Calendar, Target, TrendingUp, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Wheel, WheelSpin } from '../lib/types';
import { Button } from './Button';

interface WheelStatsProps {
  wheel: Wheel;
}

interface Stats {
  totalSpins: number;
  mostFrequent: { label: string; count: number } | null;
  leastFrequent: { label: string; count: number } | null;
  averageDuration: number;
  recentWinners: WheelSpin[],
  dailyStats: { date: string; count: number }[];
  streaks: {
    current: number;
    longest: number;
  };
}

export function WheelStats({ wheel }: WheelStatsProps) {
  const [stats, setStats] = React.useState<Stats>({
    totalSpins: 0,
    mostFrequent: null,
    leastFrequent: null,
    averageDuration: 0,
    recentWinners: [],
    dailyStats: [],
    streaks: {
      current: 0,
      longest: 0
    }
  });
  const [view, setView] = React.useState<'overview' | 'detailed'>('overview');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadStats();
  }, [wheel.id]);

  async function loadStats() {
    try {
      // Get total spins and average duration
      const { data: spins } = await supabase
        .from('wheel_spins')
        .select('*')
        .eq('wheel_id', wheel.id)
        .order('created_at', { ascending: false });

      if (!spins) return;

      // Calculate statistics
      const totalSpins = spins.length;
      const averageDuration = spins.reduce((acc, spin) => acc + (spin.spin_duration || 0), 0) / totalSpins;

      // Calculate most frequent winner
      const winCounts = spins.reduce((acc, spin) => {
        acc[spin.winner_label] = (acc[spin.winner_label] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const mostFrequent = Object.entries(winCounts)
        .sort(([,a], [,b]) => b - a)
        [0] || null;
      
      const leastFrequent = Object.entries(winCounts)
        .sort(([,a], [,b]) => a - b)
        [0] || null;

      // Calculate daily stats
      const dailyStats = spins.reduce((acc, spin) => {
        const date = new Date(spin.created_at).toLocaleDateString();
        const existing = acc.find(s => s.date === date);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ date, count: 1 });
        }
        return acc;
      }, [] as { date: string; count: number }[]);

      // Calculate streaks
      let currentStreak = 0;
      let longestStreak = 0;
      let lastSpinDate = null;

      setStats({
        totalSpins,
        mostFrequent: mostFrequent ? { label: mostFrequent[0], count: mostFrequent[1] } : null,
        leastFrequent: leastFrequent ? { label: leastFrequent[0], count: leastFrequent[1] } : null,
        averageDuration,
        recentWinners: spins.slice(0, 5),
        dailyStats: dailyStats.slice(-7),
        streaks: {
          current: currentStreak,
          longest: longestStreak
        }
      });
    } catch (error) {
      console.error('Error loading wheel stats:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-20 bg-gray-200 rounded"></div>
        <div className="h-40 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end space-x-2">
        <Button
          variant={view === 'overview' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setView('overview')}
        >
          Overview
        </Button>
        <Button
          variant={view === 'detailed' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setView('detailed')}
        >
          Detailed Stats
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <Hash className="h-5 w-5 text-blue-500" />
            <h3 className="text-sm font-medium text-gray-600">Total Spins</h3>
          </div>
          <p className="mt-2 text-2xl font-semibold">{stats.totalSpins}</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <Trophy className="h-5 w-5 text-yellow-500" />
            <h3 className="text-sm font-medium text-gray-600">Most Frequent Winner</h3>
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {stats.mostFrequent ? (
              <>
                {stats.mostFrequent.label}
                <span className="text-sm text-gray-500 ml-2">
                  ({((stats.mostFrequent.count / stats.totalSpins) * 100).toFixed(1)}%)
                </span>
              </>
            ) : (
              'N/A'
            )}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <Clock className="h-5 w-5 text-green-500" />
            <h3 className="text-sm font-medium text-gray-600">Average Spin Time</h3>
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {stats.averageDuration ? `${(stats.averageDuration / 1000).toFixed(1)}s` : 'N/A'}
          </p>
        </div>
      </div>

      {view === 'detailed' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-indigo-500" />
                <h3 className="font-medium">Daily Activity (Last 7 Days)</h3>
              </div>
            </div>
            <div className="p-4">
              <div className="h-40 flex items-end justify-between">
                {stats.dailyStats.map((day, i) => (
                  <div key={day.date} className="flex flex-col items-center">
                    <div 
                      className="w-8 bg-blue-500 rounded-t"
                      style={{ 
                        height: `${(day.count / Math.max(...stats.dailyStats.map(d => d.count))) * 100}%`,
                        minHeight: '20px'
                      }}
                    />
                    <p className="mt-2 text-xs text-gray-500">{day.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center space-x-3">
                <Target className="h-5 w-5 text-red-500" />
                <h3 className="text-sm font-medium text-gray-600">Least Frequent Winner</h3>
              </div>
              <p className="mt-2 text-xl font-semibold">
                {stats.leastFrequent ? (
                  <>
                    {stats.leastFrequent.label}
                    <span className="text-sm text-gray-500 ml-2">
                      ({((stats.leastFrequent.count / stats.totalSpins) * 100).toFixed(1)}%)
                    </span>
                  </>
                ) : (
                  'N/A'
                )}
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                <h3 className="text-sm font-medium text-gray-600">Spin Streaks</h3>
              </div>
              <div className="mt-2">
                <p className="text-sm text-gray-600">Current Streak</p>
                <p className="text-xl font-semibold">{stats.streaks.current} days</p>
                <p className="text-sm text-gray-600 mt-2">Longest Streak</p>
                <p className="text-xl font-semibold">{stats.streaks.longest} days</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="font-medium">Recent Results</h3>
          </div>
        </div>
        <div className="divide-y">
          {stats.recentWinners.map((spin) => (
            <div key={spin.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{spin.winner_label}</p>
                <p className="text-sm text-gray-500">
                  {new Date(spin.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="text-sm text-gray-500">
                {spin.spin_duration ? `${(spin.spin_duration / 1000).toFixed(1)}s` : 'N/A'}
              </div>
            </div>
          ))}
          {stats.recentWinners.length === 0 && (
            <div className="p-4 text-center text-gray-500">
              No spins recorded yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}