import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings as SettingsIcon, Save } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../lib/store';

export function Settings() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [settings, setSettings] = React.useState<Record<string, any>>({});
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    loadSettings();
  }, [user]);

  async function loadSettings() {
    try {
      const { data, error } = await supabase
        .from('system_settings')
        .select('*')
        .order('category');

      if (error) throw error;
      
      const settingsMap = data.reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {});
      
      setSettings(settingsMap);
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      for (const [key, value] of Object.entries(settings)) {
        const { error } = await supabase
          .from('system_settings')
          .update({ value })
          .eq('key', key);

        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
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
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
          <p className="mt-2 text-sm text-gray-700">
            Configure global system settings
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={saving}
        >
          <Save className="h-5 w-5 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="p-6 space-y-8">
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Wheel Limits</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Max Labels per Wheel
                </label>
                <input
                  type="number"
                  value={settings.wheel_limits?.max_labels || 50}
                  onChange={(e) => setSettings({
                    ...settings,
                    wheel_limits: {
                      ...settings.wheel_limits,
                      max_labels: Number(e.target.value)
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Max Wheels per User
                </label>
                <input
                  type="number"
                  value={settings.wheel_limits?.max_wheels_per_user || 100}
                  onChange={(e) => setSettings({
                    ...settings,
                    wheel_limits: {
                      ...settings.wheel_limits,
                      max_wheels_per_user: Number(e.target.value)
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Analytics Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.analytics_settings?.tracking_enabled}
                  onChange={(e) => setSettings({
                    ...settings,
                    analytics_settings: {
                      ...settings.analytics_settings,
                      tracking_enabled: e.target.checked
                    }
                  })}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Enable Analytics Tracking
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Data Retention (days)
                </label>
                <input
                  type="number"
                  value={settings.analytics_settings?.retention_days || 90}
                  onChange={(e) => setSettings({
                    ...settings,
                    analytics_settings: {
                      ...settings.analytics_settings,
                      retention_days: Number(e.target.value)
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Email Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  From Email Address
                </label>
                <input
                  type="email"
                  value={settings.email_settings?.from_email || ''}
                  onChange={(e) => setSettings({
                    ...settings,
                    email_settings: {
                      ...settings.email_settings,
                      from_email: e.target.value
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.email_settings?.smtp_enabled}
                  onChange={(e) => setSettings({
                    ...settings,
                    email_settings: {
                      ...settings.email_settings,
                      smtp_enabled: e.target.checked
                    }
                  })}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Enable SMTP
                </label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Security Settings</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  value={settings.security_settings?.max_login_attempts || 5}
                  onChange={(e) => setSettings({
                    ...settings,
                    security_settings: {
                      ...settings.security_settings,
                      max_login_attempts: Number(e.target.value)
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Session Timeout (seconds)
                </label>
                <input
                  type="number"
                  value={settings.security_settings?.session_timeout || 3600}
                  onChange={(e) => setSettings({
                    ...settings,
                    security_settings: {
                      ...settings.security_settings,
                      session_timeout: Number(e.target.value)
                    }
                  })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}