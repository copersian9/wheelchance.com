import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Database, FileText, History } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../lib/store';
import type { AdminUser } from '../../lib/types';

export function AdminDashboard() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [adminUser, setAdminUser] = React.useState<AdminUser | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState({
    totalUsers: 0,
    totalBackups: 0,
    totalPosts: 0,
    recentActions: 0
  });

  React.useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    loadAdminUser();
    loadStats();
  }, [user]);

  async function loadAdminUser() {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('user_id', user?.id)
        .single();

      if (error) throw error;
      if (!data) {
        navigate('/');
        return;
      }

      setAdminUser(data);
    } catch (error) {
      console.error('Error loading admin user:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  }

  async function loadStats() {
    try {
      const [
        { count: usersCount },
        { count: backupsCount },
        { count: postsCount },
        { count: actionsCount }
      ] = await Promise.all([
        supabase.from('auth.users').select('*', { count: 'exact', head: true }),
        supabase.from('backups').select('*', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
        supabase.from('audit_logs').select('*', { count: 'exact', head: true })
      ]);

      setStats({
        totalUsers: usersCount || 0,
        totalBackups: backupsCount || 0,
        totalPosts: postsCount || 0,
        recentActions: actionsCount || 0
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {adminUser?.role}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <Database className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Backups</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalBackups}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Blog Posts</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalPosts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <History className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Recent Actions</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.recentActions}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/admin/users')}
              className="p-4 text-left rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors"
            >
              <Users className="h-6 w-6 text-blue-600 mb-2" />
              <p className="font-medium">Manage Users</p>
              <p className="text-sm text-gray-600">View and manage user accounts</p>
            </button>

            <button
              onClick={() => navigate('/admin/backups')}
              className="p-4 text-left rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors"
            >
              <Database className="h-6 w-6 text-green-600 mb-2" />
              <p className="font-medium">Backups</p>
              <p className="text-sm text-gray-600">Create and restore backups</p>
            </button>

            <button
              onClick={() => navigate('/admin/blog')}
              className="p-4 text-left rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors"
            >
              <FileText className="h-6 w-6 text-purple-600 mb-2" />
              <p className="font-medium">Blog Posts</p>
              <p className="text-sm text-gray-600">Manage blog content</p>
            </button>

            <button
              onClick={() => navigate('/admin/audit-logs')}
              className="p-4 text-left rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-colors"
            >
              <History className="h-6 w-6 text-orange-600 mb-2" />
              <p className="font-medium">Audit Logs</p>
              <p className="text-sm text-gray-600">View system activity</p>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {/* We'll implement the activity feed in the next step */}
            <p className="text-gray-600">Loading recent activity...</p>
          </div>
        </div>
      </div>
    </div>
  );
}