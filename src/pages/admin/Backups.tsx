import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, Download, Upload, RotateCcw, Trash2, HardDrive, FileJson, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../lib/store';
import type { Backup, AdminUser } from '../../lib/types';
import { toast } from 'react-hot-toast';

export function AdminBackups() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [adminUser, setAdminUser] = React.useState<AdminUser | null>(null);
  const [backups, setBackups] = React.useState<Backup[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [creating, setCreating] = React.useState(false);
  const [restoring, setRestoring] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [selectedBackup, setSelectedBackup] = React.useState<Backup | null>(null);
  const [showRestoreModal, setShowRestoreModal] = React.useState(false);
  const [showUploadModal, setShowUploadModal] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [showCreateModal, setShowCreateModal] = React.useState(false);
  const [backupType, setBackupType] = React.useState<'full' | 'data' | 'settings'>('full');
  const [compressionLevel, setCompressionLevel] = React.useState<'fast' | 'normal' | 'max'>('normal');
  const [error, setError] = React.useState<string | null>(null);
  const [isCreating, setIsCreating] = React.useState(false);

  React.useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    loadAdminUser();
    loadBackups();
  }, [user]);

  async function loadAdminUser() {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('user_id', user?.id)
        .single();

      if (error) throw error;
      if (!data || data.role !== 'super_admin') {
        navigate('/admin');
        return;
      }

      setAdminUser(data);
    } catch (error) {
      console.error('Error loading admin user:', error);
      navigate('/admin');
    }
  }

  async function loadBackups() {
    try {
      const { data, error } = await supabase
        .from('backups')
        .select(`
          *,
          created_by:admin_users!backups_created_by_fkey(role),
          restored_by:admin_users!backups_restored_by_fkey(role)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBackups(data || []);
    } catch (error) {
      console.error('Error loading backups:', error);
    } finally {
      setLoading(false);
    }
  }

  async function createBackup(type: 'full' | 'data' | 'settings' = 'full', compression: 'fast' | 'normal' | 'max' = 'normal') {
    if (!adminUser) return;
    setIsCreating(true);
    setError(null);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const typeStr = type === 'full' ? 'full' : type === 'data' ? 'data' : 'settings';
    const name = `backup-${typeStr}-${timestamp}`;

    try {
      const description = `${type.charAt(0).toUpperCase() + type.slice(1)} system backup created on ${new Date().toLocaleString()}`;

      const { data, error } = await supabase
        .from('backups')
        .insert({
          name,
          description,
          backup_type: type,
          compression_level: compression,
          created_by: adminUser.id,
          status: 'pending'
        });

      if (error) throw error;
      
      // Poll for backup completion
      if (data?.[0]?.id) {
        const pollInterval = setInterval(async () => {
          const { data: backup, error: pollError } = await supabase
            .from('backups')
            .select('status')
            .eq('id', data[0].id)
            .single();

          if (pollError) {
            clearInterval(pollInterval);
            throw pollError;
          }

          if (backup?.status === 'completed') {
            clearInterval(pollInterval);
            toast.success('Backup completed successfully');
            loadBackups();
          } else if (backup?.status === 'failed') {
            clearInterval(pollInterval);
            throw new Error('Backup creation failed');
          }
        }, 2000);

        // Stop polling after 5 minutes
        setTimeout(() => {
          clearInterval(pollInterval);
          throw new Error('Backup creation timed out');
        }, 300000);
      }

      toast.success('Backup creation in progress...');
      loadBackups();
    } catch (error) {
      console.error('Error creating backup:', error);
      setError(error instanceof Error ? error.message : 'Failed to create backup');
      toast.error('Backup creation failed');
    } finally {
      setIsCreating(false);
    }
  }

  async function restoreBackup(backup: Backup) {
    if (!adminUser || !backup) return;
    setRestoring(true);

    try {
      // In a real implementation, this would trigger a backend process
      // to restore the database from the backup file
      const { error } = await supabase
        .from('backups')
        .update({
          restored_at: new Date().toISOString(),
          restored_by: adminUser.id
        })
        .eq('id', backup.id);

      if (error) throw error;
      setShowRestoreModal(false);
      loadBackups();
    } catch (error) {
      console.error('Error restoring backup:', error);
      toast.error('Failed to restore backup');
    } finally {
      setRestoring(false);
    }
  }

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !adminUser) return;

    setUploading(true);
    try {
      // Validate file
      if (!file.name.endsWith('.sql') && !file.name.endsWith('.gz')) {
        throw new Error('Invalid file type. Please upload .sql or .gz files only.');
      }

      // Read file content
      const reader = new FileReader();
      const fileContent = await new Promise<string>((resolve, reject) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
      });

      // Validate SQL content (basic check)
      if (!fileContent.toLowerCase().includes('create table') && 
          !fileContent.toLowerCase().includes('insert into')) {
        throw new Error('Invalid backup file content');
      }

      // Create backup record
      const { error } = await supabase
        .from('backups')
        .insert({
          name: file.name.replace(/\.[^/.]+$/, ""),
          description: `Uploaded backup on ${new Date().toLocaleString()}`,
          file_path: `/backups/uploaded/${file.name}`,
          size_bytes: file.size,
          created_by: adminUser.id,
          backup_type: file.name.includes('full') ? 'full' : 
                      file.name.includes('data') ? 'data' : 'settings'
        });

      if (error) throw error;
      
      toast.success('Backup uploaded successfully');
      loadBackups();
      setShowUploadModal(false);
    } finally {
      setRestoring(false);
    }
  }

  async function deleteBackup(backup: Backup) {
    if (!adminUser) return;

    try {
      const { error } = await supabase
        .from('backups')
        .delete()
        .eq('id', backup.id);

      if (error) throw error;
      loadBackups();
      toast.success('Backup deleted successfully');
    } catch (error) {
      console.error('Error deleting backup:', error);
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
          <h1 className="text-2xl font-bold text-gray-900">Backup Management</h1>
          <p className="mt-2 text-sm text-gray-600">
            Create, restore, and manage system backups
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-4">
          <Button
            variant="outline"
            onClick={() => setShowUploadModal(true)}
            disabled={uploading}
          >
            <Upload className="h-5 w-5 mr-2" />
            {uploading ? 'Uploading...' : 'Upload Backup'}
          </Button>
          <Button
            onClick={() => setShowCreateModal(true)}
            disabled={creating}
          >
            <Database className="h-5 w-5 mr-2" />
            {creating ? 'Creating Backup...' : 'Create Backup'}
          </Button>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              About Backups
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p className="mb-1">Three types of backups are available:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Full Backup:</strong> Includes all database tables, user data, and system settings</li>
                <li><strong>Data Backup:</strong> Only includes user-generated content and data</li>
                <li><strong>Settings Backup:</strong> Only includes system settings and configurations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <HardDrive className="h-6 w-6 text-blue-500 mb-2" />
          <h3 className="font-medium">Full System Backups</h3>
          <p className="text-sm text-gray-500">Complete database and settings backup</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <FileJson className="h-6 w-6 text-green-500 mb-2" />
          <h3 className="font-medium">Data Only Backups</h3>
          <p className="text-sm text-gray-500">User data and content backup</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <Database className="h-6 w-6 text-purple-500 mb-2" />
          <h3 className="font-medium">Settings Backups</h3>
          <p className="text-sm text-gray-500">System configuration backup</p>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {backups.map((backup) => (
              <tr key={backup.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Database className="h-5 w-5 text-gray-400 mr-2" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {backup.name}
                      </div>
                      {backup.description && (
                        <div className="text-sm text-gray-500">
                          {backup.description}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    {
                      full: 'bg-blue-100 text-blue-800',
                      data: 'bg-green-100 text-green-800',
                      settings: 'bg-purple-100 text-purple-800'
                    }[backup.backup_type || 'full']
                  }`}>
                    {backup.backup_type
                      ? backup.backup_type.charAt(0).toUpperCase() + backup.backup_type.slice(1)
                      : 'Full'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(backup.created_at).toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {(backup.size_bytes / 1024 / 1024).toFixed(2)} MB
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {backup.restored_at ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Restored
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      Available
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedBackup(backup);
                        setShowRestoreModal(true);
                      }}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Restore
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(backup.file_path)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => deleteBackup(backup)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Upload Backup</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowUploadModal(false)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Backup File
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept=".sql,.gz"
                    onChange={handleFileUpload}
                    className="block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-medium
                      file:bg-blue-50 file:text-blue-700
                      hover:file:bg-blue-100"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Upload .sql or .gz backup files only
                  </p>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700">
                        Warning: Uploading and restoring a backup will overwrite existing data. Make sure you have a recent backup before proceeding.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 mt-6">
                  <Button variant="outline" onClick={() => setShowUploadModal(false)}>Cancel</Button>
                  <Button onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                    {uploading ? 'Uploading...' : 'Select File'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Backup Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold">Create New Backup</h2>
                {error && (
                  <div className="ml-4 text-sm text-red-600">
                    {error}
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Backup Type
                  </label>
                  <select
                    value={backupType}
                    onChange={(e) => setBackupType(e.target.value as 'full' | 'data' | 'settings')}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="full">Full System Backup</option>
                    <option value="data">Data Only Backup</option>
                    <option value="settings">Settings Only Backup</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Compression Level
                  </label>
                  <select
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(e.target.value as 'fast' | 'normal' | 'max')}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  >
                    <option value="fast">Fast (Larger file size)</option>
                    <option value="normal">Normal (Balanced)</option>
                    <option value="max">Maximum (Slower, smaller file)</option>
                  </select>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700">
                        Creating a backup may take several minutes depending on the database size and compression level.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 mt-6">
                  <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                  <Button 
                    onClick={() => {
                      createBackup(backupType, compressionLevel);
                    }}
                    disabled={isCreating}
                  >
                    {isCreating ? 'Creating Backup...' : 'Create Backup'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRestoreModal && selectedBackup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold">Restore Backup</h2>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Are you sure you want to restore the system to this backup? This action cannot be undone.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <div className="flex">
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      Warning: Restoring a backup will overwrite all current data. Make sure you have a recent backup before proceeding.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowRestoreModal(false);
                    setSelectedBackup(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => restoreBackup(selectedBackup)}
                  disabled={restoring}
                >
                  {restoring ? 'Restoring...' : 'Restore Backup'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}