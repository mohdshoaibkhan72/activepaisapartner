import React, { useState } from 'react';
import { Card, Button, TableHeader, Input, Select } from '../components/ui';
import { MOCK_TICKETS, RM_INFO, MOCK_CASES } from '../constants';
import { LifeBuoy, Phone, Mail, MessageSquare, Plus, X } from 'lucide-react';

export const Support: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({
    caseId: '',
    subject: '',
    description: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation: Case ID mandatory for Payout Issue or Document Query
    if (['Payout Issue', 'Document Query'].includes(newTicket.subject) && !newTicket.caseId) {
      setError('Case ID is required for Payout Issues or Document Queries.');
      return;
    }

    alert("Support Ticket Created Successfully!");
    setIsModalOpen(false);
    setNewTicket({ caseId: '', subject: '', description: '' });
  };

  const isCaseIdRequired = ['Payout Issue', 'Document Query'].includes(newTicket.subject);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Support & Escalations</h1>
        <Button icon={Plus} onClick={() => setIsModalOpen(true)}>Create Support Ticket</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tickets Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="h-full" noPadding>
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Your Tickets</h3>
              <div className="text-sm text-gray-500">Showing recent activity</div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <TableHeader headers={['Ticket ID', 'Subject', 'Case ID', 'Status', 'Last Updated']} />
                <tbody className="bg-white divide-y divide-gray-200">
                  {MOCK_TICKETS.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-purple-600">{t.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{t.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{t.caseId || '-'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                           t.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                         }`}>
                           {t.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{t.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* RM Contact Section */}
        <div className="lg:col-span-1">
          <Card className="bg-white border-t-4 border-t-purple-900">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Your Relationship Manager</h3>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold mb-4 shadow-sm">
                {RM_INFO.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h4 className="text-xl font-bold text-gray-900">{RM_INFO.name}</h4>
              <p className="text-sm text-gray-500 mb-6">{RM_INFO.designation}</p>
              
              <div className="w-full space-y-4">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Phone className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-sm font-medium text-gray-900">{RM_INFO.phone}</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Mail className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-sm font-medium text-gray-900">{RM_INFO.email}</span>
                  </div>
              </div>

              <div className="mt-6 w-full">
                  <Button variant="secondary" className="w-full bg-green-600 hover:bg-green-700">
                    <MessageSquare className="w-4 h-4 mr-2" /> Chat on WhatsApp
                  </Button>
              </div>
            </div>
          </Card>

          <Card className="mt-6 bg-purple-50 border-purple-100">
            <div className="flex items-start">
              <LifeBuoy className="w-6 h-6 text-purple-600 mt-1" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-purple-900">Need immediate help?</h4>
                <p className="text-xs text-purple-700 mt-1">
                  For urgent operational issues (e.g., Disbursement stuck), please raise a Ticket with "High Priority".
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Create Ticket Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm">
           <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-purple-50">
                 <h3 className="text-lg font-bold text-purple-900 flex items-center">
                   <Plus className="w-5 h-5 mr-2" /> New Support Ticket
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                   <X className="w-5 h-5" />
                 </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 {error && (
                   <div className="bg-red-50 text-red-700 p-3 rounded-md text-sm">
                     {error}
                   </div>
                 )}
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Select Case {isCaseIdRequired ? '(Required)' : '(Optional)'}
                     {isCaseIdRequired && <span className="text-red-500 ml-1">*</span>}
                   </label>
                   <select 
                     className={`block w-full border ${error ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm`}
                     value={newTicket.caseId}
                     onChange={(e) => setNewTicket({...newTicket, caseId: e.target.value})}
                   >
                     <option value="">-- General Inquiry --</option>
                     {MOCK_CASES.map(c => (
                       <option key={c.id} value={c.id}>{c.id} - {c.customerName}</option>
                     ))}
                   </select>
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Subject / Issue Type</label>
                   <select 
                     className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                     value={newTicket.subject}
                     onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
                     required
                   >
                     <option value="">Select Subject</option>
                     <option value="Payout Issue">Payout Issue</option>
                     <option value="Login Problem">Login Problem</option>
                     <option value="Document Query">Document Query</option>
                     <option value="Portal Bug">Portal Bug / Error</option>
                     <option value="Other">Other</option>
                   </select>
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
                   <textarea 
                     rows={4}
                     className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                     placeholder="Please describe your issue..."
                     value={newTicket.description}
                     onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                     required
                   ></textarea>
                 </div>

                 <div className="pt-2 flex justify-end space-x-3">
                   <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                   <Button type="submit" variant="primary">Submit Ticket</Button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};