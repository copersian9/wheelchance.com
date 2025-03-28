import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Clock, CheckCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../lib/store';

export function Support() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [tickets, setTickets] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedTicket, setSelectedTicket] = React.useState(null);
  const [reply, setReply] = React.useState('');

  React.useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    loadTickets();
  }, [user]);

  async function loadTickets() {
    try {
      const { data, error } = await supabase
        .from('support_tickets')
        .select(`
          *,
          user:auth.users(*),
          assigned_admin:admin_users(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTickets(data || []);
    } catch (error) {
      console.error('Error loading tickets:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(ticketId: string, status: string) {
    try {
      const { error } = await supabase
        .from('support_tickets')
        .update({
          status,
          ...(status === 'resolved' ? { resolved_at: new Date().toISOString() } : {})
        })
        .eq('id', ticketId);

      if (error) throw error;
      loadTickets();
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  }

  async function handleAssign(ticketId: string) {
    try {
      const { error } = await supabase
        .from('support_tickets')
        .update({
          assigned_to: user.id,
          status: 'in_progress'
        })
        .eq('id', ticketId);

      if (error) throw error;
      loadTickets();
    } catch (error) {
      console.error('Error assigning ticket:', error);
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
          <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage user support requests
          </p>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="p-6">
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-600">Open</p>
              <p className="text-2xl font-bold text-red-700">
                {tickets.filter(t => t.status === 'open').length}
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-yellow-600">In Progress</p>
              <p className="text-2xl font-bold text-yellow-700">
                {tickets.filter(t => t.status === 'in_progress').length}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-600">Resolved</p>
              <p className="text-2xl font-bold text-green-700">
                {tickets.filter(t => t.status === 'resolved').length}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Closed</p>
              <p className="text-2xl font-bold text-gray-700">
                {tickets.filter(t => t.status === 'closed').length}
              </p>
            </div>
          </div>

          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {ticket.subject}
                    </div>
                    <div className="text-sm text-gray-500">
                      {ticket.description.substring(0, 100)}...
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {ticket.user?.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      {
                        open: 'bg-red-100 text-red-800',
                        in_progress: 'bg-yellow-100 text-yellow-800',
                        resolved: 'bg-green-100 text-green-800',
                        closed: 'bg-gray-100 text-gray-800'
                      }[ticket.status]
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      {
                        low: 'bg-blue-100 text-blue-800',
                        normal: 'bg-green-100 text-green-800',
                        high: 'bg-yellow-100 text-yellow-800',
                        urgent: 'bg-red-100 text-red-800'
                      }[ticket.priority]
                    }`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      {!ticket.assigned_to && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAssign(ticket.id)}
                        >
                          Assign to Me
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusChange(ticket.id, 'resolved')}
                        className="text-green-600"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}