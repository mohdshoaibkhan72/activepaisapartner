import React, { useState, useRef } from 'react';
import { Card, Button, Badge, TableHeader } from '../components/ui';
import { MOCK_CASES, PRODUCTS, BANKS, MOCK_DOCUMENTS_LIST } from '../constants';
import { Search, Filter, Eye, X, AlertOctagon, FileText, Check, AlertCircle, UploadCloud, TrendingUp, User, CreditCard, History, Info, ExternalLink, CheckCircle, ChevronDown, ChevronUp, Briefcase, IndianRupee, Clock } from 'lucide-react';
import { CaseStatus } from '../types';

export const Tracking: React.FC<{ onNavigate?: (view: string) => void }> = ({ onNavigate }) => {
  const [filterText, setFilterText] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [productFilter, setProductFilter] = useState('');
  const [bankFilter, setBankFilter] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [showFilters, setShowFilters] = useState(false);

  // Modal States
  const [viewCaseId, setViewCaseId] = useState<string | null>(null);
  const [escalateCaseId, setEscalateCaseId] = useState<string | null>(null);
  const [escalationForm, setEscalationForm] = useState({ reason: '', remarks: '' });
  const [escalationTicketId, setEscalationTicketId] = useState<string | null>(null);
  
  // Local state for documents to simulate updates
  const [caseDocs, setCaseDocs] = useState(MOCK_DOCUMENTS_LIST);
  const [expandedDocQueryId, setExpandedDocQueryId] = useState<string | null>(null);
  
  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadDocId, setActiveUploadDocId] = useState<string | null>(null);

  // --- Tracking Dashboard Stats Calculation ---
  const stats = {
    totalFiles: MOCK_CASES.length,
    disbursedCount: MOCK_CASES.filter(c => c.status === CaseStatus.DISBURSED).length,
    disbursedAmount: MOCK_CASES.filter(c => c.status === CaseStatus.DISBURSED).reduce((sum, c) => sum + c.amount, 0),
    inProcess: MOCK_CASES.filter(c => [CaseStatus.LOGIN_DONE, CaseStatus.CREDIT_APPROVED, CaseStatus.LEAD_CREATED].includes(c.status)).length,
    actionRequired: MOCK_CASES.filter(c => c.status === CaseStatus.ACTION_REQUIRED || c.remark).length
  };

  const clearFilters = () => {
    setFilterText('');
    setStatusFilter('');
    setProductFilter('');
    setBankFilter('');
    setDateRange({ start: '', end: '' });
  };

  const handleEscalateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate ticket creation
    const newTicketId = `#ESC-${Math.floor(Math.random() * 10000)}`;
    setEscalationTicketId(newTicketId);
    setEscalationForm({ reason: '', remarks: '' });
  };

  const closeEscalationModal = () => {
    setEscalateCaseId(null);
    setEscalationTicketId(null);
  };

  const handleTrackEscalation = () => {
    closeEscalationModal();
    if (onNavigate) {
      onNavigate('support');
    }
  };

  const handleReuploadClick = (docId: string) => {
    setActiveUploadDocId(docId);
    if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Reset input
        fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0 && activeUploadDocId) {
        const file = e.target.files[0];
        // Simulate upload
        setCaseDocs(prevDocs => prevDocs.map(d => 
            d.id === activeUploadDocId 
            ? { ...d, status: 'UPLOADED' as const, query: undefined, lastUpdated: 'Just now' } 
            : d
        ));
        setExpandedDocQueryId(null);
        setActiveUploadDocId(null);
        alert(`File '${file.name}' uploaded successfully! Status updated to Uploaded.`);
    }
  };

  const filteredCases = MOCK_CASES.filter(c => {
    const matchesText = (c.customerName.toLowerCase().includes(filterText.toLowerCase()) || c.id.toLowerCase().includes(filterText.toLowerCase()));
    const matchesStatus = statusFilter ? c.status === statusFilter : true;
    const matchesProduct = productFilter ? c.product === productFilter : true;
    const matchesBank = bankFilter ? c.bank === bankFilter : true;
    
    let matchesDate = true;
    if (dateRange.start && c.date < dateRange.start) matchesDate = false;
    if (dateRange.end && c.date > dateRange.end) matchesDate = false;

    return matchesText && matchesStatus && matchesProduct && matchesBank && matchesDate;
  });

  const selectedCaseDetails = MOCK_CASES.find(c => c.id === viewCaseId);

  const getPredictionColor = (chance: string) => {
    switch (chance) {
      case 'High': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getCibilColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 650) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDocIcon = (status: string) => {
    switch(status) {
      case 'QUERY': return <AlertCircle className="w-5 h-5" />;
      case 'VERIFIED': return <CheckCircle className="w-5 h-5" />;
      case 'UPLOADED': return <Check className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getDocIconBg = (status: string) => {
    switch(status) {
      case 'QUERY': return 'bg-red-100 text-red-600';
      case 'VERIFIED': return 'bg-green-100 text-green-600';
      case 'UPLOADED': return 'bg-blue-100 text-blue-600';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  return (
    <div className="space-y-6 relative">
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />

      {/* Tracking Summary Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
             <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Total Files</p>
            <p className="text-xl font-bold text-gray-900">{stats.totalFiles}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center">
          <div className="p-3 rounded-full bg-green-50 text-green-600 mr-4">
             <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Disbursed Amt</p>
            <p className="text-xl font-bold text-gray-900">₹ {(stats.disbursedAmount / 100000).toFixed(2)} L</p>
            <p className="text-xs text-green-600">{stats.disbursedCount} Cases</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center">
          <div className="p-3 rounded-full bg-yellow-50 text-yellow-600 mr-4">
             <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">In Process</p>
            <p className="text-xl font-bold text-gray-900">{stats.inProcess}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center">
          <div className="p-3 rounded-full bg-red-50 text-red-600 mr-4">
             <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase">Action Required</p>
            <p className="text-xl font-bold text-gray-900">{stats.actionRequired}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-2">
        <h1 className="text-2xl font-bold text-gray-900">Case List</h1>
        <Button 
          size="sm" 
          icon={showFilters ? X : Filter} 
          variant={showFilters ? "secondary" : "outline"} 
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? 'Hide Filters' : 'Advanced Filters'}
        </Button>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card className="p-4 bg-gray-50 border-purple-100" noPadding>
          <div className="p-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
             {/* Search */}
             <div className="md:col-span-1 lg:col-span-1">
               <label className="block text-xs font-medium text-gray-700 mb-1">Search ID/Name</label>
               <div className="relative rounded-md shadow-sm">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Search className="h-4 w-4 text-gray-400" />
                 </div>
                 <input 
                   type="text" 
                   className="focus:ring-purple-500 focus:border-purple-500 block w-full pl-9 sm:text-sm border-gray-300 rounded-md py-2 border" 
                   placeholder="Search..."
                   value={filterText}
                   onChange={(e) => setFilterText(e.target.value)}
                 />
               </div>
             </div>

             {/* Filters */}
             <div>
               <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
               <select 
                 className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                 value={statusFilter}
                 onChange={(e) => setStatusFilter(e.target.value)}
               >
                 <option value="">All Statuses</option>
                 {Object.values(CaseStatus).map(s => <option key={s} value={s}>{s}</option>)}
               </select>
             </div>

             <div>
               <label className="block text-xs font-medium text-gray-700 mb-1">Product</label>
               <select 
                 className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                 value={productFilter}
                 onChange={(e) => setProductFilter(e.target.value)}
               >
                 <option value="">All Products</option>
                 {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
               </select>
             </div>

             <div>
               <label className="block text-xs font-medium text-gray-700 mb-1">Bank</label>
               <select className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                 value={bankFilter}
                 onChange={(e) => setBankFilter(e.target.value)}
               >
                 <option value="">All Banks</option>
                 {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
               </select>
             </div>

             {/* Date Range */}
             <div>
               <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
               <input 
                 type="date" 
                 className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                 value={dateRange.start}
                 onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
               />
             </div>
             <div>
               <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
               <input 
                 type="date" 
                 className="block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                 value={dateRange.end}
                 onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
               />
             </div>

             <div className="flex items-end">
               <Button variant="ghost" size="sm" onClick={clearFilters} className="text-red-600 hover:text-red-700 hover:bg-red-50 w-full">
                 Reset Filters
               </Button>
             </div>
          </div>
        </Card>
      )}

      {/* List */}
      <Card noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
             <TableHeader headers={['Case ID', 'Date', 'Customer Name', 'Product', 'Bank', 'Amount', 'Status', 'Action']} />
             <tbody className="bg-white divide-y divide-gray-200">
               {filteredCases.length === 0 ? (
                 <tr><td colSpan={8} className="p-8 text-center text-gray-500">No cases found matching your filters.</td></tr>
               ) : filteredCases.map((c) => (
                 <tr key={c.id} className={`hover:bg-gray-50 ${c.remark ? 'bg-red-50 border-l-4 border-l-red-500' : ''}`}>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                     <button 
                       onClick={() => setViewCaseId(c.id)}
                       className="text-purple-600 hover:text-purple-900 hover:underline font-bold"
                       title="View Case Details"
                     >
                       {c.id}
                     </button>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.date}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.customerName}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.product}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.bank}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹ {(c.amount/100000).toFixed(2)} L</td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div className="flex items-center">
                       <Badge status={c.status} />
                       {c.remark && (
                          <div className="group relative ml-2">
                            <Info className="w-4 h-4 text-red-500 cursor-help" />
                            <div className="absolute bottom-full right-0 mb-2 w-64 bg-red-900 text-white text-xs rounded py-2 px-3 hidden group-hover:block z-20 shadow-lg border border-red-200">
                              <span className="font-bold block mb-1 text-red-100">Action Required:</span>
                              {c.remark}
                              <div className="absolute top-full right-1 w-2 h-2 bg-red-900 transform rotate-45 -mt-1"></div>
                            </div>
                          </div>
                       )}
                     </div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex space-x-2">
                     <button 
                      onClick={() => setViewCaseId(c.id)}
                      className="text-purple-600 hover:text-purple-900 flex items-center px-2 py-1 rounded hover:bg-purple-50"
                     >
                       <Eye className="w-4 h-4 mr-1" /> View
                     </button>
                     <button 
                      onClick={() => setEscalateCaseId(c.id)}
                      className="text-red-600 hover:text-red-900 flex items-center px-2 py-1 rounded hover:bg-red-50"
                     >
                       <AlertOctagon className="w-4 h-4 mr-1" /> Escalate
                     </button>
                   </td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      </Card>

      {/* Case Details / Docs Modal */}
      {viewCaseId && selectedCaseDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <div>
                   <h3 className="text-lg font-bold text-gray-900 flex items-center">
                     {selectedCaseDetails.id} 
                     <span className="ml-3 text-sm font-normal text-gray-500 px-2 py-1 bg-white border rounded">
                       {selectedCaseDetails.product}
                     </span>
                   </h3>
                </div>
                <button onClick={() => setViewCaseId(null)} className="text-gray-400 hover:text-gray-600">
                   <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto">
                 {/* Customer Insights Section */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                   {/* Customer Details */}
                   <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <h4 className="flex items-center text-sm font-bold text-gray-900 mb-4">
                        <User className="w-4 h-4 mr-2" /> Customer Details
                      </h4>
                      <div className="space-y-3">
                         <div>
                            <p className="text-xs text-gray-500 uppercase">Name</p>
                            <p className="font-medium text-gray-900">{selectedCaseDetails.customerName}</p>
                         </div>
                         <div>
                            <p className="text-xs text-gray-500 uppercase">Bank</p>
                            <p className="font-medium text-gray-900">{selectedCaseDetails.bank}</p>
                         </div>
                         <div>
                            <p className="text-xs text-gray-500 uppercase">Loan Amount</p>
                            <p className="font-medium text-gray-900">₹ {(selectedCaseDetails.amount).toLocaleString()}</p>
                         </div>
                      </div>
                   </div>

                   {/* CIBIL Score */}
                   <div className="md:col-span-1 bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center text-center">
                      <h4 className="flex items-center text-sm font-bold text-gray-900 mb-2">
                        <CreditCard className="w-4 h-4 mr-2" /> CIBIL Score
                      </h4>
                      <div className="relative w-24 h-24 flex items-center justify-center border-4 border-gray-100 rounded-full mb-2">
                         <span className={`text-2xl font-bold ${getCibilColor(selectedCaseDetails.cibilScore || 0)}`}>
                           {selectedCaseDetails.cibilScore || 'N/A'}
                         </span>
                      </div>
                      <p className="text-xs text-gray-500">Bureau Score fetched on {selectedCaseDetails.date}</p>
                   </div>

                   {/* AI Prediction */}
                   <div className="md:col-span-1 bg-purple-50 p-4 rounded-lg border border-purple-100 flex flex-col items-center justify-center text-center">
                      <h4 className="flex items-center text-sm font-bold text-purple-900 mb-2">
                        <TrendingUp className="w-4 h-4 mr-2" /> AI Approval Odds
                      </h4>
                      <div className="mb-2">
                        <span className={`text-3xl font-bold ${getPredictionColor(selectedCaseDetails.prediction?.chance || '')}`}>
                          {selectedCaseDetails.prediction?.chance || 'N/A'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                        <div 
                          className={`h-2.5 rounded-full ${selectedCaseDetails.prediction?.chance === 'High' ? 'bg-green-600' : selectedCaseDetails.prediction?.chance === 'Medium' ? 'bg-yellow-500' : 'bg-red-600'}`} 
                          style={{ width: `${selectedCaseDetails.prediction?.confidence || 0}%` }}>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 px-2">{selectedCaseDetails.prediction?.reason}</p>
                   </div>
                 </div>

                 {/* Docs Section */}
                 <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2" /> Document Upload & Queries
                 </h4>
                 <div className="space-y-3 mb-8">
                   {caseDocs.map(doc => (
                     <div key={doc.id} className={`p-4 rounded-lg border ${doc.status === 'QUERY' ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'}`}>
                       <div className="flex justify-between items-start">
                         <div className="flex items-center">
                            <div className={`p-2 rounded-full mr-3 ${getDocIconBg(doc.status)}`}>
                               {getDocIcon(doc.status)}
                            </div>
                            <div>
                               <p className="font-medium text-gray-900">{doc.name}</p>
                               <p className="text-xs text-gray-500">Updated: {doc.lastUpdated}</p>
                            </div>
                         </div>
                         <Badge status={doc.status} />
                       </div>
                       
                       {doc.status === 'QUERY' && (
                         <div className="mt-4 pl-12">
                            {expandedDocQueryId === doc.id ? (
                              <div className="bg-white p-4 rounded-lg border border-red-100 shadow-sm animate-fadeIn">
                                <div className="flex justify-between items-center mb-3">
                                  <h5 className="text-xs font-bold text-red-800 uppercase flex items-center">
                                    <AlertCircle className="w-3 h-3 mr-1" /> Query Details
                                  </h5>
                                  <button onClick={() => setExpandedDocQueryId(null)} className="text-gray-400 hover:text-gray-600">
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="mb-4">
                                  <p className="text-sm text-gray-900 font-medium">Ops Comment:</p>
                                  <p className="text-sm text-red-700 bg-red-50 p-2 rounded mt-1 border border-red-100">"{doc.query}"</p>
                                </div>
                                <div className="mb-4">
                                  <p className="text-xs text-gray-500 font-medium mb-1">History:</p>
                                  <ul className="text-xs text-gray-600 space-y-1 pl-2 border-l-2 border-gray-100">
                                    <li>• {doc.lastUpdated}: Query raised by Central Ops</li>
                                    <li>• 04 Nov 2023: Document uploaded by Partner</li>
                                  </ul>
                                </div>
                              </div>
                            ) : null}

                            <div className="flex space-x-3 mt-2">
                               <Button 
                                 size="sm" 
                                 variant="outline" 
                                 className="text-red-600 border-red-200 hover:bg-red-50 flex-1 justify-center" 
                                 onClick={() => setExpandedDocQueryId(doc.id === expandedDocQueryId ? null : doc.id)}
                               >
                                 {expandedDocQueryId === doc.id ? (
                                   <>Hide Details <ChevronUp className="w-3 h-3 ml-2" /></>
                                 ) : (
                                   <>View Query Details <ChevronDown className="w-3 h-3 ml-2" /></>
                                 )}
                               </Button>
                               <Button 
                                  size="sm" 
                                  variant="primary" 
                                  className="flex-1 justify-center shadow-sm" 
                                  onClick={() => handleReuploadClick(doc.id)}
                               >
                                  <UploadCloud className="w-4 h-4 mr-2" /> Re-upload
                               </Button>
                            </div>
                         </div>
                       )}
                     </div>
                   ))}
                 </div>

                 {/* Ops Timeline Section */}
                 {selectedCaseDetails.timeline && (
                   <div>
                     <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                       <History className="w-5 h-5 mr-2" /> Ops Remarks Timeline
                     </h4>
                     <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                       <div className="flow-root">
                         <ul className="-mb-8">
                           {selectedCaseDetails.timeline.map((event, eventIdx) => (
                             <li key={eventIdx}>
                               <div className="relative pb-8">
                                 {eventIdx !== selectedCaseDetails.timeline!.length - 1 ? (
                                   <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
                                 ) : null}
                                 <div className="relative flex space-x-3">
                                   <div>
                                     <span className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center ring-8 ring-white">
                                       <Check className="h-5 w-5 text-purple-600" aria-hidden="true" />
                                     </span>
                                   </div>
                                   <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                     <div>
                                       <p className="text-sm font-medium text-gray-900">{event.status}</p>
                                       {event.remark && <p className="text-sm text-gray-500 mt-1">"{event.remark}"</p>}
                                     </div>
                                     <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                       <time dateTime={event.date}>{event.date}</time>
                                       <p className="text-xs text-gray-400 mt-1">by {event.user}</p>
                                     </div>
                                   </div>
                                 </div>
                               </div>
                             </li>
                           ))}
                         </ul>
                       </div>
                     </div>
                   </div>
                 )}
              </div>

              <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
                 <Button onClick={() => setViewCaseId(null)}>Close</Button>
              </div>
           </div>
        </div>
      )}

      {/* Escalation Modal */}
      {escalateCaseId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm">
           <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-red-50">
                 <h3 className="text-lg font-bold text-red-900 flex items-center">
                   <AlertOctagon className="w-5 h-5 mr-2" /> Escalate Case
                 </h3>
                 <button onClick={closeEscalationModal} className="text-gray-400 hover:text-gray-600">
                   <X className="w-5 h-5" />
                 </button>
              </div>
              
              {!escalationTicketId ? (
                <form onSubmit={handleEscalateSubmit} className="p-6 space-y-4">
                   <div className="text-sm text-gray-600 mb-2">
                     Escalating Case ID: <span className="font-mono font-bold text-gray-900">{escalateCaseId}</span>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Escalation</label>
                     <select 
                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                       value={escalationForm.reason}
                       onChange={(e) => setEscalationForm({...escalationForm, reason: e.target.value})}
                       required
                     >
                       <option value="">Select Reason</option>
                       <option value="delay">Unreasonable Delay in Processing</option>
                       <option value="payout">Payout Discrepancy</option>
                       <option value="rm">RM Not Responding</option>
                       <option value="rejected">Wrongful Rejection</option>
                       <option value="other">Other</option>
                     </select>
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Remarks / Details</label>
                     <textarea 
                       rows={4}
                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                       placeholder="Please provide specific details..."
                       value={escalationForm.remarks}
                       onChange={(e) => setEscalationForm({...escalationForm, remarks: e.target.value})}
                       required
                     ></textarea>
                   </div>

                   <div className="pt-4 flex justify-between items-center">
                     <Button type="button" variant="ghost" size="sm" onClick={handleTrackEscalation} className="text-blue-600 hover:bg-blue-50">
                        <ExternalLink className="w-3 h-3 mr-1" /> Track Status
                     </Button>
                     <div className="flex space-x-3">
                        <Button type="button" variant="outline" onClick={closeEscalationModal}>Cancel</Button>
                        <Button type="submit" variant="danger">Submit</Button>
                     </div>
                   </div>
                </form>
              ) : (
                <div className="p-8 text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Escalation Submitted!</h3>
                  <p className="text-sm text-gray-500 mt-2 mb-6">
                    Your ticket <span className="font-bold text-gray-900">{escalationTicketId}</span> has been created.
                    Support team will respond within 24 hours.
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Button variant="outline" onClick={closeEscalationModal}>Close</Button>
                    <Button variant="primary" onClick={handleTrackEscalation}>
                      Track Escalation Status
                    </Button>
                  </div>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};