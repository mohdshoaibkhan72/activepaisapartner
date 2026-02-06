import React, { useState } from 'react';
import { Card, Button, Badge, TableHeader, Input, Select } from '../components/ui';
import { MOCK_PAYOUTS, BANKS, PRODUCTS } from '../constants';
import { TrendingUp, AlertTriangle, FileText, FileSpreadsheet, UploadCloud, Plus, Clock, Info, Search, Zap, CreditCard, Calendar, ArrowRight, X, CheckCircle } from 'lucide-react';
import { PayoutStatus, Payout } from '../types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

const INSTANT_FEE_PERCENT = 0.001; // 0.10%

export const Payouts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'instant' | 'history' | 'claims'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  
  // State to track cases moved to Instant Payout
  const [markedForInstant, setMarkedForInstant] = useState<string[]>([]);
  const [showInstantBanner, setShowInstantBanner] = useState(true);
  
  // Withdrawal Modal State
  const [withdrawalItem, setWithdrawalItem] = useState<Payout | null>(null);
  
  // Move to Instant Modal State
  const [moveConfirmItem, setMoveConfirmItem] = useState<Payout | null>(null);

  const [claimForm, setClaimForm] = useState({
    month: '',
    bank: '',
    product: '',
    loanNumber: '',
    customerName: '',
    loanAmount: '',
    managerName: '',
    date: '',
    location: '',
    state: '',
    zone: ''
  });
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  // 1. Base Data Separation
  const allHistory = MOCK_PAYOUTS.filter(p => p.status === PayoutStatus.PAID);
  const allPendingRaw = MOCK_PAYOUTS.filter(p => p.status === PayoutStatus.PENDING || p.status === PayoutStatus.HOLD || p.status === PayoutStatus.PROCESSED);

  // 2. Filter Logic (Global Search)
  const filterList = (list: typeof MOCK_PAYOUTS) => {
    if (!searchTerm) return list;
    return list.filter(p => 
      p.caseId.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const pendingDisplayList = filterList(allPendingRaw.filter(p => !markedForInstant.includes(p.id)));
  const instantDisplayList = filterList(allPendingRaw.filter(p => markedForInstant.includes(p.id)));
  const historyDisplayList = filterList(allHistory);

  const totalPendingVal = allPendingRaw.reduce((sum, p) => sum + p.totalPayout, 0);
  const totalPaidVal = allHistory.reduce((sum, p) => sum + p.totalPayout, 0);

  const handleMoveToInstantClick = (item: Payout) => setMoveConfirmItem(item);

  const executeMoveToInstant = () => {
    if (moveConfirmItem) {
      setMarkedForInstant(prev => [...prev, moveConfirmItem.id]);
      setMoveConfirmItem(null);
    }
  };

  const handleDownload = (format: 'PDF' | 'Excel') => {
    const pwd = prompt(`Security Check: Please enter your password to download the ${format} statement.`);
    if (pwd) alert(`Authentication Successful. Downloading ${format} Statement...`);
  };

  const handleClaimChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setClaimForm({...claimForm, [e.target.name]: e.target.value});
  };

  const submitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    setClaimSubmitted(true);
    setTimeout(() => {
      setClaimSubmitted(false);
      setClaimForm({
        month: '', bank: '', product: '', loanNumber: '', customerName: '', 
        loanAmount: '', managerName: '', date: '', location: '', state: '', zone: ''
      });
      alert("Offline Claim Submitted Successfully!");
    }, 1500);
  };

  const handleConfirmWithdrawal = () => {
    if (withdrawalItem) {
      alert("Request Processed! Amount will be credited to your account within 30 minutes.");
      setMarkedForInstant(markedForInstant.filter(itemId => itemId !== withdrawalItem.id));
      setWithdrawalItem(null);
    }
  };

  const getExpectedDateStyle = (dateStr: string, status: string) => {
     if (status === PayoutStatus.PAID) return 'text-slate-400 font-mono';
     
     const today = new Date();
     today.setHours(0, 0, 0, 0);
     
     const expDate = new Date(dateStr);
     expDate.setHours(0, 0, 0, 0);
     
     const diffTime = expDate.getTime() - today.getTime();
     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
     
     if (diffDays < 0) return 'text-rose-700 font-bold flex items-center bg-rose-50 px-2 py-1 rounded border border-rose-100 text-xs'; 
     if (diffDays <= 3) return 'text-amber-700 font-medium flex items-center bg-amber-50 px-2 py-1 rounded border border-amber-100 text-xs'; 
     
     return 'text-slate-600 flex items-center font-medium text-xs';
  };

  const withdrawalFee = withdrawalItem ? withdrawalItem.loanAmount * INSTANT_FEE_PERCENT : 0;
  const withdrawalNet = withdrawalItem ? withdrawalItem.totalPayout - withdrawalFee : 0;

  return (
    <div className="space-y-8 relative">
      
      {/* 1. Withdrawal Modal */}
      {withdrawalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                      <Zap className="w-5 h-5 text-amber-500 mr-2 fill-current" /> Confirm Instant Withdrawal
                  </h3>
                  
                  <div className="bg-slate-50 p-5 rounded-lg mb-6 border border-slate-200">
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500 font-medium">Case ID</span>
                            <span className="font-mono font-bold text-slate-900">{withdrawalItem.caseId}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500 font-medium">Loan Amount</span>
                            <span className="font-mono text-slate-900">₹ {withdrawalItem.loanAmount.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-sm border-t border-slate-200 pt-2 mt-2">
                            <span className="text-slate-500 font-medium">Payout Amount</span>
                            <span className="font-mono font-bold text-slate-900">₹ {withdrawalItem.totalPayout.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500 font-medium">Fee (0.10% of Loan)</span>
                            <span className="font-mono font-medium text-rose-600">- ₹ {withdrawalFee.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="border-t border-slate-200 pt-3 flex justify-between text-base">
                            <span className="text-slate-900 font-bold">Net Receivable</span>
                            <span className="font-mono font-bold text-emerald-700">₹ {withdrawalNet.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                  </div>

                  <div className="flex space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setWithdrawalItem(null)}>Cancel</Button>
                      <Button variant="primary" className="flex-1 bg-amber-500 hover:bg-amber-600 border-transparent text-white" onClick={handleConfirmWithdrawal}>
                          Confirm & Withdraw
                      </Button>
                  </div>
              </div>
          </div>
      )}

      {/* 2. Move to Instant Modal */}
      {moveConfirmItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 transform transition-all border border-slate-100">
                  <div className="flex items-center justify-center w-14 h-14 mx-auto bg-amber-50 rounded-full mb-5 border border-amber-100">
                      <Zap className="w-7 h-7 text-amber-500 fill-current" />
                  </div>
                  <h3 className="text-lg font-bold text-center text-slate-900 mb-2">Move to Instant Payout?</h3>
                  <p className="text-sm text-center text-slate-500 mb-6 px-4">
                      Case <span className="font-mono font-bold text-slate-900 bg-slate-100 px-1 rounded">{moveConfirmItem.caseId}</span> will be moved to the <strong>Instant Payouts</strong> tab for immediate withdrawal.
                      <div className="mt-4 p-2 bg-rose-50 border border-rose-100 rounded text-rose-700 text-xs font-semibold">
                        Fee: 0.10% of Loan Amount
                      </div>
                  </p>
                  <div className="flex space-x-3">
                      <Button variant="outline" className="flex-1" onClick={() => setMoveConfirmItem(null)}>Cancel</Button>
                      <Button variant="primary" className="flex-1 bg-amber-500 hover:bg-amber-600 border-transparent text-white" onClick={executeMoveToInstant}>
                          Yes, Move Case
                      </Button>
                  </div>
              </div>
          </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Payouts & Earnings</h1>
          <p className="text-slate-500 mt-1">Manage your commissions, track statuses, and withdraw earnings.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
           <Button variant="outline" size="sm" onClick={() => handleDownload('PDF')} icon={FileText}>
             PDF Statement
           </Button>
           <Button variant="outline" size="sm" onClick={() => handleDownload('Excel')} icon={FileSpreadsheet}>
             Excel Export
           </Button>
        </div>
      </div>

      {/* Summary Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-indigo-900 to-purple-800 text-white border-none shadow-lg">
          <div className="flex items-start justify-between">
             <div>
                <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider">Total Pending Payouts</p>
                <h2 className="text-3xl font-bold mt-2 font-mono tracking-tight">₹ {totalPendingVal.toLocaleString('en-IN')}</h2>
                <div className="flex items-center mt-3 text-xs font-medium text-indigo-100 bg-white/10 px-2.5 py-1 rounded-full w-fit backdrop-blur-sm border border-white/10">
                  <Info className="w-3 h-3 mr-1.5" /> Includes On-Hold Cases
                </div>
             </div>
             <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                <Clock className="w-6 h-6 text-indigo-100" />
             </div>
          </div>
        </Card>

        <Card className="bg-white border-slate-200 shadow-sm">
           <div className="flex items-start justify-between">
             <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Paid (This Month)</p>
                <h2 className="text-3xl font-bold mt-2 text-slate-900 font-mono tracking-tight">₹ {totalPaidVal.toLocaleString('en-IN')}</h2>
                <div className="flex items-center mt-3 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full w-fit border border-emerald-100">
                   <TrendingUp className="w-3.5 h-3.5 mr-1" />
                   <span>+15% vs last month</span>
                </div>
             </div>
             <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                <CreditCard className="w-6 h-6 text-emerald-600" />
             </div>
          </div>
        </Card>

        <Card className="bg-white border-slate-200 shadow-sm">
           <div className="flex items-start justify-between">
             <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Average Payout Time</p>
                <h2 className="text-3xl font-bold mt-2 text-slate-900 tracking-tight">12 Days</h2>
                <div className="flex items-center mt-3 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full w-fit border border-blue-100">
                   <Zap className="w-3.5 h-3.5 mr-1" />
                   <span>Faster than industry avg</span>
                </div>
             </div>
             <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                <Calendar className="w-6 h-6 text-blue-600" />
             </div>
          </div>
        </Card>
      </div>

      {/* Main Content Area */}
      <Card noPadding>
        
        {/* Navigation Tabs */}
        <div className="border-b border-slate-200 px-6 bg-slate-50/50 rounded-t-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {/* 1. Pending */}
              <button
                onClick={() => setActiveTab('pending')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                  activeTab === 'pending'
                    ? 'border-indigo-600 text-indigo-800'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                Pending & Processing
              </button>

              {/* 2. Instant */}
              <button
                onClick={() => setActiveTab('instant')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-all ${
                  activeTab === 'instant'
                    ? 'border-amber-500 text-amber-700'
                    : 'border-transparent text-slate-500 hover:text-amber-600 hover:border-slate-300'
                }`}
              >
                <Zap className={`w-4 h-4 mr-1.5 ${activeTab === 'instant' ? 'fill-current' : ''}`} />
                Instant Payout 
                {instantDisplayList.length > 0 && (
                  <span className="ml-2 text-[10px] bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded-full font-bold">
                    {instantDisplayList.length}
                  </span>
                )}
              </button>

              {/* 3. History */}
              <button
                onClick={() => setActiveTab('history')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                  activeTab === 'history'
                    ? 'border-indigo-600 text-indigo-800'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                Payment History
              </button>

              {/* 4. Claims */}
              <button
                onClick={() => setActiveTab('claims')}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                  activeTab === 'claims'
                    ? 'border-indigo-600 text-indigo-800'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                Offline Claims
              </button>
            </nav>

            {/* Search Bar */}
            {activeTab !== 'claims' && (
              <div className="py-3 sm:py-0">
                <div className="relative w-full max-w-xs group">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                   </div>
                   <input 
                     type="text" 
                     className="block w-full pl-10 pr-3 py-1.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:bg-white focus:placeholder-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:text-sm transition-all" 
                     placeholder="Search Case ID..."
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-0">
          {activeTab === 'claims' ? (
            // --- OFFLINE CLAIMS VIEW ---
            <div className="space-y-6 animate-fadeIn p-6">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex">
                <AlertTriangle className="h-5 w-5 text-amber-500 mr-3 mt-0.5" />
                <div>
                    <h3 className="text-sm font-bold text-amber-900">Missing a payout?</h3>
                    <p className="text-sm text-amber-700 mt-1">Claim payouts for disbursed cases not visible in your dashboard.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 hover:border-indigo-400 hover:bg-indigo-50/10 transition-colors flex flex-col items-center justify-center text-center">
                   <div className="bg-indigo-50 p-4 rounded-full mb-4">
                     <FileSpreadsheet className="w-8 h-8 text-indigo-600" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900">Bulk Upload</h3>
                   <p className="text-sm text-slate-500 mt-2 mb-6 max-w-xs">Upload multiple claims via Excel/CSV. Ideal for end-of-month reconciliation.</p>
                   <Button variant="outline" size="sm" onClick={() => alert('Template downloaded')}>Download Template</Button>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                   <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                     <Plus className="w-5 h-5 mr-2 text-indigo-600" /> Single Claim
                   </h3>
                   <form onSubmit={submitClaim} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <Select name="month" label="Month" options={MONTHS} value={claimForm.month} onChange={handleClaimChange} required />
                        <Input name="date" label="Disbursal Date" type="date" value={claimForm.date} onChange={handleClaimChange} required />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Select name="bank" label="Bank" options={BANKS} value={claimForm.bank} onChange={handleClaimChange} required />
                        <Select name="product" label="Product" options={PRODUCTS} value={claimForm.product} onChange={handleClaimChange} required />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Input name="loanNumber" label="Loan / Case No" value={claimForm.loanNumber} onChange={handleClaimChange} required />
                        <Input name="customerName" label="Customer Name" value={claimForm.customerName} onChange={handleClaimChange} required />
                      </div>
                      <Input name="loanAmount" label="Loan Amount" type="number" value={claimForm.loanAmount} onChange={handleClaimChange} required />
                      
                      <div className="pt-2">
                        <Button type="submit" variant="primary" className="w-full" disabled={claimSubmitted}>
                          {claimSubmitted ? 'Submitting...' : 'Submit Claim'}
                        </Button>
                      </div>
                   </form>
                </div>
              </div>
            </div>
          ) : activeTab === 'instant' ? (
            // --- INSTANT PAYOUT VIEW ---
            <div className="space-y-6 animate-fadeIn p-6">
               {/* Chargeable Banner */}
               {showInstantBanner && (
                 <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between shadow-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5">
                      <Zap className="w-32 h-32" />
                   </div>
                   
                   <div className="flex items-center mb-4 md:mb-0 relative z-10">
                     <div className="bg-amber-100 p-4 rounded-full mr-5 shadow-inner">
                       <Zap className="w-8 h-8 text-amber-600 fill-current" />
                     </div>
                     <div>
                       <h3 className="text-xl font-bold text-amber-900">Get Payouts Instantly</h3>
                       <p className="text-sm text-amber-800/80 mt-1 max-w-lg font-medium">
                         Skip the payout cycle wait. Withdraw your commissions immediately to your bank account.
                       </p>
                     </div>
                   </div>
                   <div className="bg-white/80 backdrop-blur-sm px-6 py-4 rounded-xl border border-amber-200/50 shadow-sm text-center min-w-[160px] relative z-10">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Convenience Fee</span>
                      <span className="block text-2xl font-bold text-rose-600 font-mono tracking-tight">0.10%</span>
                      <span className="block text-[10px] font-semibold text-slate-400">of Loan Amount</span>
                   </div>
                   <button 
                      onClick={() => setShowInstantBanner(false)} 
                      className="absolute top-2 right-2 text-amber-300 hover:text-amber-500"
                    >
                      <X className="w-4 h-4"/>
                   </button>
                 </div>
               )}
               
               <div className="overflow-hidden rounded-lg border border-slate-200 shadow-sm">
                 <table className="min-w-full divide-y divide-slate-200">
                   <TableHeader headers={['Case ID', 'Customer', 'Product', 'Loan Amount', 'Payout Amount', 'Fee (0.10%)', 'Net Receivable', 'Action']} />
                   <tbody className="bg-white divide-y divide-slate-200">
                     {instantDisplayList.length === 0 ? (
                       <tr>
                         <td colSpan={8} className="px-6 py-16 text-center">
                           <div className="flex flex-col items-center justify-center">
                              <div className="bg-slate-50 p-6 rounded-full mb-4 border border-slate-100">
                                <Zap className="w-8 h-8 text-slate-300" />
                              </div>
                              <p className="text-slate-900 font-bold text-lg">No cases marked for Instant Payout</p>
                              <p className="text-sm text-slate-500 mt-2 max-w-sm">
                                Go to the <span className="font-bold cursor-pointer text-indigo-600 hover:underline" onClick={() => setActiveTab('pending')}>Pending Tab</span> and click "Move to Instant" on eligible cases.
                              </p>
                           </div>
                         </td>
                       </tr>
                     ) : instantDisplayList.map((p) => {
                       const fee = p.loanAmount * INSTANT_FEE_PERCENT;
                       const net = p.totalPayout - fee;
                       return (
                         <tr key={p.id} className="hover:bg-amber-50/30 transition-colors">
                           <td className="px-6 py-4 whitespace-nowrap text-xs font-bold font-mono text-indigo-700 bg-indigo-50/50">{p.caseId}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-700">{p.customerName}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 font-medium">{p.bank} - {p.product}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-600">₹ {p.loanAmount.toLocaleString('en-IN')}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-slate-900">₹ {p.totalPayout.toLocaleString('en-IN')}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-xs font-mono font-medium text-rose-600">- ₹ {fee.toLocaleString('en-IN')}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-700">₹ {net.toLocaleString('en-IN')}</td>
                           <td className="px-6 py-4 whitespace-nowrap">
                              <Button 
                                size="sm" 
                                className="bg-amber-500 hover:bg-amber-600 text-white border-transparent text-xs shadow-sm w-full font-bold"
                                onClick={() => setWithdrawalItem(p)}
                                icon={Zap}
                              >
                                Withdraw
                              </Button>
                           </td>
                         </tr>
                       );
                     })}
                   </tbody>
                 </table>
               </div>
            </div>
          ) : (
            // --- PENDING & HISTORY TABLES ---
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <TableHeader headers={
                  activeTab === 'history' 
                  ? ['Case ID', 'Customer', 'Product Info', 'Loan Amt', 'Rate', 'Payout', 'Exp. Date', 'Ref No.', 'Status']
                  : ['Case ID', 'Customer', 'Product Info', 'Loan Amt', 'Rate', 'Payout', 'Exp. Date', 'Status', 'Action']
                } />
                <tbody className="bg-white divide-y divide-slate-200">
                  {(activeTab === 'pending' ? pendingDisplayList : historyDisplayList).length === 0 ? (
                     <tr>
                       <td colSpan={9} className="px-6 py-12 text-center text-slate-500 text-sm">
                         <div className="flex flex-col items-center">
                            <Search className="w-10 h-10 text-slate-200 mb-3" />
                            <p className="font-medium">No records found</p>
                            <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
                         </div>
                       </td>
                     </tr>
                  ) : (activeTab === 'pending' ? pendingDisplayList : historyDisplayList).map((p) => {
                    const dateStyle = getExpectedDateStyle(p.expectedDate, p.status);
                    const isEligibleForInstant = p.status !== PayoutStatus.HOLD && p.status !== PayoutStatus.PAID;

                    return (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-bold font-mono text-indigo-700">{p.caseId}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">{p.customerName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                             <span className="text-xs font-semibold text-slate-700">{p.bank}</span>
                             <span className="text-[10px] text-slate-400">{p.product}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-600">₹ {(p.loanAmount/100000).toFixed(2)}L</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-slate-500 bg-slate-50 px-2 rounded w-fit">{p.payoutPercentage}%</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold font-mono text-slate-900">₹ {p.totalPayout.toLocaleString('en-IN')}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={dateStyle}>
                             {dateStyle.includes('rose') && <AlertTriangle className="w-3 h-3 mr-1.5" />}
                             {dateStyle.includes('amber') && <Clock className="w-3 h-3 mr-1.5" />}
                             {p.expectedDate}
                          </span>
                        </td>
                        {activeTab === 'history' && (
                          <td className="px-6 py-4 whitespace-nowrap text-[10px] font-mono text-slate-500">
                            {p.transactionId || '-'}
                          </td>
                        )}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Badge status={p.status} />
                            {p.status === PayoutStatus.HOLD && p.holdReason && (
                              <div className="group relative ml-2">
                                <Info className="w-4 h-4 text-rose-400 hover:text-rose-600 cursor-help" />
                                <div className="absolute bottom-full right-0 mb-2 w-64 bg-slate-800 text-white text-xs rounded p-3 hidden group-hover:block z-20 shadow-xl">
                                  <span className="font-bold block mb-1 text-rose-300">Hold Reason:</span>
                                  {p.holdReason}
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                        
                        {activeTab === 'pending' && (
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                             {isEligibleForInstant ? (
                               <Button 
                                 size="sm" 
                                 variant="outline" 
                                 className="text-amber-600 border-amber-200 hover:bg-amber-50 text-[10px] px-2 py-1 h-auto"
                                 onClick={() => handleMoveToInstantClick(p)}
                               >
                                 <Zap className="w-3 h-3 mr-1 fill-current" /> Instant
                               </Button>
                             ) : (
                               <span className="text-[10px] text-slate-300 italic px-2">N/A</span>
                             )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
      
      {/* Policy Footer */}
      <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-5 flex items-start mt-8">
         <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-3" />
         <div className="text-xs text-blue-800 leading-relaxed">
           <span className="font-bold">Payout Cycle:</span> Processed on <span className="font-bold">1st</span> & <span className="font-bold">16th</span>. 
           Cases disbursed 1st-15th paid by 30th. Cases disbursed 16th-31st paid by 15th next month.
         </div>
      </div>
    </div>
  );
};