import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Input } from '../components/ui';
import { USER_INFO, RM_INFO } from '../constants';
import { Shield, Lock, AlertCircle, CheckCircle, Eye, EyeOff, Globe, Clock } from 'lucide-react';

export const Profile: React.FC = () => {
  const [passForm, setPassForm] = useState({
    current: '',
    newPass: '',
    confirm: ''
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassForm({ ...passForm, [e.target.name]: e.target.value });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (passForm.newPass !== passForm.confirm) {
      setMessage({ type: 'error', text: "New password and confirmation do not match." });
      return;
    }

    if (passForm.newPass.length < 8) {
      setMessage({ type: 'error', text: "Password must be at least 8 characters long." });
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setMessage({ type: 'success', text: "Password updated successfully." });
      setPassForm({ current: '', newPass: '', confirm: '' });
    }, 800);
  };

  const toggleBankDetails = () => {
    if (showBankDetails) {
      setShowBankDetails(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    } else {
      const pwd = prompt("Security Check: Please enter your password to view full account details.");
      if (pwd) {
        // In a real app, verify password hash here
        setShowBankDetails(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        // Auto-hide after 30 seconds for security
        timerRef.current = setTimeout(() => setShowBankDetails(false), 30000);
      }
    }
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Helper to mask account number
  const getMaskedAccount = (acc: string) => {
    if (!acc) return '';
    const last4 = acc.slice(-4);
    return `•••• •••• ${last4}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Personal & Bank Details */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Partner Details</h3>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Verified</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                 <label className="block text-xs text-gray-500 uppercase tracking-wide">Full Name</label>
                 <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.name}</div>
               </div>
               <div>
                 <label className="block text-xs text-gray-500 uppercase tracking-wide">Partner ID</label>
                 <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.id}</div>
               </div>
               <div>
                 <label className="block text-xs text-gray-500 uppercase tracking-wide">Email</label>
                 <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.email}</div>
               </div>
               <div>
                 <label className="block text-xs text-gray-500 uppercase tracking-wide">Mobile</label>
                 <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.mobile}</div>
               </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Bank Account Details</h3>
              <button 
                onClick={toggleBankDetails} 
                className="text-xs font-medium text-purple-600 hover:text-purple-800 border border-purple-200 rounded px-3 py-1.5 flex items-center bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {showBankDetails ? <EyeOff className="w-3.5 h-3.5 mr-1.5" /> : <Eye className="w-3.5 h-3.5 mr-1.5" />}
                {showBankDetails ? "Hide Details" : "Show Details"}
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Payouts are credited to this account. Contact Ops to change details.
            </p>
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 relative transition-all duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                   <label className="block text-xs text-gray-500 uppercase tracking-wide">Bank Name</label>
                   <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.bankDetails.bankName}</div>
                 </div>
                 <div>
                   <label className="block text-xs text-gray-500 uppercase tracking-wide">Account Number</label>
                   <div className="mt-1 text-sm font-medium text-gray-900 font-mono flex items-center h-6">
                     {showBankDetails ? USER_INFO.bankDetails.accountNumber : getMaskedAccount(USER_INFO.bankDetails.accountNumber)}
                     {!showBankDetails && <Lock className="w-3 h-3 text-gray-400 ml-2" />}
                   </div>
                 </div>
                 <div>
                   <label className="block text-xs text-gray-500 uppercase tracking-wide">IFSC Code</label>
                   <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.bankDetails.ifsc}</div>
                 </div>
                 <div>
                   <label className="block text-xs text-gray-500 uppercase tracking-wide">Beneficiary Name</label>
                   <div className="mt-1 text-sm font-medium text-gray-900">{USER_INFO.bankDetails.beneficiary}</div>
                 </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Security */}
        <div className="md:col-span-1">
          <Card className="h-full flex flex-col justify-between">
             <div>
               <div className="flex items-center mb-4 text-purple-900">
                 <Shield className="w-5 h-5 mr-2" />
                 <h3 className="text-lg font-medium">Security</h3>
               </div>
               
               <form onSubmit={handleChangePassword} className="space-y-4">
                 <Input 
                   label="Current Password" 
                   type="password" 
                   name="current"
                   value={passForm.current}
                   onChange={handlePassChange}
                   fullWidth
                 />
                 <Input 
                   label="New Password" 
                   type="password" 
                   name="newPass"
                   value={passForm.newPass}
                   onChange={handlePassChange}
                   fullWidth
                 />
                 <Input 
                   label="Confirm Password" 
                   type="password" 
                   name="confirm"
                   value={passForm.confirm}
                   onChange={handlePassChange}
                   fullWidth
                 />
                 
                 {message && (
                   <div className={`p-3 rounded-md text-sm flex items-start ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                     {message.type === 'success' ? <CheckCircle className="w-4 h-4 mr-2 mt-0.5" /> : <AlertCircle className="w-4 h-4 mr-2 mt-0.5" />}
                     {message.text}
                   </div>
                 )}

                 <Button type="submit" variant="primary" className="w-full">
                   Update Password
                 </Button>
               </form>
             </div>

             <div className="mt-8">
                <div className="pt-6 border-t border-gray-100">
                   <h4 className="text-sm font-medium text-gray-900 mb-3">Login Activity</h4>
                   <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                     <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> Last Login</span>
                     <span className="font-mono text-gray-700">Today, 09:14 AM</span>
                   </div>
                   <div className="flex justify-between items-center text-xs text-gray-500">
                     <span className="flex items-center"><Globe className="w-3 h-3 mr-1" /> IP Address</span>
                     <span className="font-mono text-gray-700">203.0.113.45</span>
                   </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                   <h4 className="text-sm font-medium text-gray-900 mb-2">Support Contact</h4>
                   <p className="text-xs text-gray-500 mb-2">For critical account changes, contact your RM.</p>
                   <div className="flex items-center text-sm text-gray-700">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xs mr-3">
                        {RM_INFO.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{RM_INFO.name}</p>
                        <p className="text-gray-500 text-xs">{RM_INFO.phone}</p>
                      </div>
                   </div>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};