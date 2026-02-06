import React, { useState, useEffect } from 'react';
import { Card, Button, Input, Select, Badge } from '../components/ui';
import { PRODUCTS, BANKS } from '../constants';
import { Check, ChevronRight, ChevronLeft, AlertCircle, FileText, UploadCloud, RefreshCw, Trash2, Briefcase, Zap, CheckSquare, Square, Share2, Clipboard, Edit3, ExternalLink, FileSpreadsheet } from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Login & Product' },
  { id: 2, title: 'Personal Info' },
  { id: 3, title: 'Addresses' },
  { id: 4, title: 'Employment' },
  { id: 5, title: 'References' },
  { id: 6, title: 'Docs Upload' },
  { id: 7, title: 'Review & Submit' }
];

const RESIDENCE_TYPES = ['Owned by Self', 'Owned by Parents', 'Rented', 'Company Provided'];
const CASE_CATEGORIES = ['Fresh', 'Balance Transfer (BT)', 'Credit Card to Loan'];

interface DocItem {
  id: string;
  name: string;
  status: 'Pending' | 'Uploading' | 'Uploaded';
}

export const CreateCase: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [docs, setDocs] = useState<DocItem[]>([]);
  const [isCsvLoading, setIsCsvLoading] = useState(false);
  
  // Step 1 specific states
  const [loginMode, setLoginMode] = useState<'specific' | 'ops'>('specific');
  const [selectedBanks, setSelectedBanks] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    // Step 1
    product: '',
    bank: '', // Will hold stringified list of banks or "Ops Expert"
    caseCategory: 'Fresh',
    loanAmount: '',
    tenure: '',
    
    // Step 2: Personal
    customerName: '',
    pan: '',
    dob: '',
    aadhar: '',
    mobile: '',
    personalEmail: '',
    fatherName: '',
    motherName: '',
    spouseName: '',
    
    // Step 3: Address
    currentAddress: '',
    currentPincode: '',
    currentLandmark: '',
    residenceType: '',
    permanentAddress: '',
    permanentPincode: '',
    permanentLandmark: '',
    sameAsCurrent: false,

    // Step 4: Employment
    companyName: '',
    designation: '',
    doj: '',
    officialEmail: '',
    officeAddress: '',
    officePincode: '',
    officeLandmark: '',
    salaryAccountNo: '',
    ifsc: '',

    // Step 5: References
    ref1Name: '',
    ref1Mobile: '',
    ref1Address: '',
    ref1Relation: '',
    ref2Name: '',
    ref2Mobile: '',
    ref2Address: '',
    ref2Relation: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize Docs based on Category when Step 6 is active
  useEffect(() => {
    if (currentStep === 6 && docs.length === 0) {
      const baseDocs: DocItem[] = [
        { id: 'photos', name: 'Latest Passport Size Photos', status: 'Pending' },
        { id: 'pan', name: 'PAN Card Copy', status: 'Pending' },
        { id: 'aadhar', name: 'Aadhar Card Copy', status: 'Pending' },
        { id: 'salary', name: 'Last 3 Months Salary Slips', status: 'Pending' },
        { id: 'bank', name: 'Last 3 Months Bank Statement', status: 'Pending' },
        { id: 'form16', name: 'Form 16 (Latest)', status: 'Pending' },
        { id: 'companyId', name: 'Company ID Card', status: 'Pending' },
        { id: 'addressProof', name: 'Current Address Proof', status: 'Pending' },
      ];

      if (formData.caseCategory === 'Balance Transfer (BT)') {
        baseDocs.push({ id: 'loanStatement', name: 'Loan Statement of all banks', status: 'Pending' });
      }
      if (formData.caseCategory === 'Credit Card to Loan') {
        baseDocs.push({ id: 'ccStatement', name: 'Last 2 months credit card statements', status: 'Pending' });
      }
      setDocs(baseDocs);
    }
  }, [currentStep, formData.caseCategory]);

  // Auto-fill permanent address
  useEffect(() => {
    if (formData.sameAsCurrent) {
      setFormData(prev => ({
        ...prev,
        permanentAddress: prev.currentAddress,
        permanentPincode: prev.currentPincode,
        permanentLandmark: prev.currentLandmark
      }));
    }
  }, [formData.sameAsCurrent, formData.currentAddress, formData.currentPincode, formData.currentLandmark]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.checked }));
  };

  const toggleBankSelection = (bankName: string) => {
    let newSelection = [...selectedBanks];
    if (newSelection.includes(bankName)) {
      newSelection = newSelection.filter(b => b !== bankName);
    } else {
      newSelection.push(bankName);
    }
    setSelectedBanks(newSelection);
    if (errors.bank) setErrors(prev => ({ ...prev, bank: '' }));
  };

  const handleShareLink = () => {
    // Generate a secure looking link with pre-filled params
    const params = new URLSearchParams();
    if (formData.customerName) params.append('name', formData.customerName);
    if (formData.mobile) params.append('mobile', formData.mobile);
    if (formData.product) params.append('product', formData.product);
    if (formData.loanAmount) params.append('amount', formData.loanAmount);

    const queryString = params.toString() ? `?${params.toString()}` : '';
    const uniqueId = Math.random().toString(36).substr(2, 9).toUpperCase();
    const dummyLink = `https://activpaisa.com/apply/${uniqueId}${queryString}`;
    
    // In a real app, this would trigger a modal or copy to clipboard
    const message = formData.customerName 
      ? `Application Link Generated for ${formData.customerName}!` 
      : `Application Link Generated!`;
      
    alert(`${message}\n\n${dummyLink}\n\nThis secure link contains the pre-filled information you have entered. Share via WhatsApp or SMS.`);
  };

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsCsvLoading(true);
      // Simulate CSV parsing
      setTimeout(() => {
        setFormData({
          ...formData,
           // Step 1
          product: 'Personal Loan',
          bank: 'HDFC Bank, ICICI Bank',
          caseCategory: 'Fresh',
          loanAmount: '500000',
          tenure: '36',
          
          // Step 2: Personal
          customerName: 'Amit Kumar',
          pan: 'ABCDE1234F',
          dob: '1990-01-01',
          aadhar: '123456789012',
          mobile: '9876543210',
          personalEmail: 'amit.kumar@example.com',
          fatherName: 'Suresh Kumar',
          motherName: 'Rani Devi',
          spouseName: '',
          
          // Step 3: Address
          currentAddress: 'Flat 101, Galaxy Apts, MG Road',
          currentPincode: '110001',
          currentLandmark: 'Near Metro Station',
          residenceType: 'Rented',
          permanentAddress: 'Village xyz, Dist ABC',
          permanentPincode: '220022',
          permanentLandmark: 'Near Temple',
          sameAsCurrent: false,

          // Step 4: Employment
          companyName: 'Tech Solutions Pvt Ltd',
          designation: 'Software Engineer',
          doj: '2020-05-15',
          officialEmail: 'amit.k@techsolutions.com',
          officeAddress: 'Tech Park, Sector 62',
          officePincode: '201301',
          officeLandmark: 'Electronic City',
          salaryAccountNo: '501000999888',
          ifsc: 'HDFC0001234',

          // Step 5: References
          ref1Name: 'Rahul Singh',
          ref1Mobile: '9988776655',
          ref1Address: 'Sector 15, Noida',
          ref1Relation: 'Colleague',
          ref2Name: 'Priya Verma',
          ref2Mobile: '8877665544',
          ref2Address: 'Delhi',
          ref2Relation: 'Friend',
        });
        
        // Auto-select some banks for visual feedback
        setSelectedBanks(['HDFC Bank', 'ICICI Bank']);
        setLoginMode('specific');
        
        alert("CSV Data Parsed & Form Auto-filled successfully!");
        setIsCsvLoading(false);
      }, 1500);
    }
  };

  // --- Document Handling ---
  const handleUpload = (id: string) => {
    // Set to uploading
    setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'Uploading' } : d));
    
    // Simulate upload delay
    setTimeout(() => {
      setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'Uploaded' } : d));
    }, 1200);
  };

  const validateStep = (step: number) => {
    let newErrors: Record<string, string> = {};
    let isValid = true;

    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const aadharRegex = /^\d{12}$/;
    const pincodeRegex = /^\d{6}$/;
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;

    if (step === 1) {
      if (!formData.product) newErrors.product = "Product is required";
      if (!formData.loanAmount || Number(formData.loanAmount) <= 0) newErrors.loanAmount = "Valid amount required";
      if (!formData.tenure || Number(formData.tenure) <= 0) newErrors.tenure = "Valid tenure required";
      
      // Bank Validation
      if (loginMode === 'specific' && selectedBanks.length === 0) {
        newErrors.bank = "Please select at least one bank";
      }
    }

    if (step === 2) {
      if (!formData.customerName) newErrors.customerName = "Full Name required";
      if (!formData.pan || !panRegex.test(formData.pan.toUpperCase())) newErrors.pan = "Valid PAN required (e.g. ABCDE1234F)";
      if (!formData.dob) newErrors.dob = "DOB required";
      if (!formData.aadhar || !aadharRegex.test(formData.aadhar)) newErrors.aadhar = "Valid 12-digit Aadhar required";
      if (!formData.fatherName) newErrors.fatherName = "Father's Name required";
      if (!formData.motherName) newErrors.motherName = "Mother's Name required";
      if (!formData.mobile || !mobileRegex.test(formData.mobile)) newErrors.mobile = "Valid 10-digit mobile required";
      if (!formData.personalEmail || !emailRegex.test(formData.personalEmail)) newErrors.personalEmail = "Valid email required";
    }

    if (step === 3) {
      if (!formData.currentAddress) newErrors.currentAddress = "Address required";
      if (!formData.currentPincode || !pincodeRegex.test(formData.currentPincode)) newErrors.currentPincode = "Valid 6-digit Pincode";
      if (!formData.currentLandmark) newErrors.currentLandmark = "Landmark required";
      if (!formData.residenceType) newErrors.residenceType = "Residence Type required";

      if (!formData.sameAsCurrent) {
        if (!formData.permanentAddress) newErrors.permanentAddress = "Address required";
        if (!formData.permanentPincode || !pincodeRegex.test(formData.permanentPincode)) newErrors.permanentPincode = "Valid 6-digit Pincode";
        if (!formData.permanentLandmark) newErrors.permanentLandmark = "Landmark required";
      }
    }

    if (step === 4) {
      if (!formData.companyName) newErrors.companyName = "Company Name required";
      if (!formData.designation) newErrors.designation = "Designation required";
      if (!formData.doj) newErrors.doj = "Date of Joining required";
      if (!formData.officialEmail || !emailRegex.test(formData.officialEmail)) newErrors.officialEmail = "Valid official email required";
      if (!formData.officeAddress) newErrors.officeAddress = "Office address required";
      if (!formData.officePincode || !pincodeRegex.test(formData.officePincode)) newErrors.officePincode = "Valid 6-digit Pincode required";
      if (!formData.officeLandmark) newErrors.officeLandmark = "Landmark required";
      if (!formData.salaryAccountNo) newErrors.salaryAccountNo = "Account No required";
      if (!formData.ifsc || !ifscRegex.test(formData.ifsc.toUpperCase())) newErrors.ifsc = "Valid IFSC required";
    }

    if (step === 5) {
      if (!formData.ref1Name) newErrors.ref1Name = "Name required";
      if (!formData.ref1Mobile || !mobileRegex.test(formData.ref1Mobile)) newErrors.ref1Mobile = "Valid Mobile required";
      if (!formData.ref1Address) newErrors.ref1Address = "Address required";
      if (!formData.ref1Relation) newErrors.ref1Relation = "Relation required";
      
      if (!formData.ref2Name) newErrors.ref2Name = "Name required";
      if (!formData.ref2Mobile || !mobileRegex.test(formData.ref2Mobile)) newErrors.ref2Mobile = "Valid Mobile required";
      if (!formData.ref2Address) newErrors.ref2Address = "Address required";
      if (!formData.ref2Relation) newErrors.ref2Relation = "Relation required";
    }

    if (step === 6) {
      // Basic check if critical docs are pending? 
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      isValid = false;
      // Scroll to error
      const firstError = document.querySelector('[name="' + Object.keys(newErrors)[0] + '"]');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      // If Step 1 valid, consolidate bank data
      if (step === 1) {
        const consolidatedBanks = loginMode === 'ops' ? 'Ops Expert Recommendation' : selectedBanks.join(', ');
        setFormData(prev => ({...prev, bank: consolidatedBanks}));
      }
    }

    return isValid;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
    }
  };

  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const renderReviewSection = (title: string, stepId: number, data: { label: string, value: string }[]) => (
    <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">{title}</h4>
        <button 
          onClick={() => setCurrentStep(stepId)} 
          className="text-purple-600 hover:text-purple-800 text-xs font-medium flex items-center"
        >
          <Edit3 className="w-3 h-3 mr-1" /> Edit
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-6">
        {data.map((item, idx) => (
          <div key={idx}>
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="text-sm font-medium text-gray-900 break-words">{item.value || '-'}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="space-y-6">
             {/* CSV Upload Section */}
             <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-2 flex flex-col sm:flex-row items-center justify-between shadow-sm">
                <div className="flex items-center mb-4 sm:mb-0">
                   <div className="bg-green-100 p-2 rounded-full mr-3">
                      <FileSpreadsheet className="w-6 h-6 text-green-600" />
                   </div>
                   <div>
                      <h4 className="font-bold text-green-900 text-sm">Have a CSV / Excel file?</h4>
                      <p className="text-xs text-green-700">Upload to auto-fill all customer details instantly.</p>
                   </div>
                </div>
                <div className="relative">
                   <input 
                     type="file" 
                     accept=".csv, .xlsx" 
                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                     onChange={handleCsvUpload}
                     disabled={isCsvLoading}
                   />
                   <Button variant="outline" size="sm" className="bg-white border-green-300 text-green-700 hover:bg-green-100 w-full sm:w-auto shadow-sm">
                      {isCsvLoading ? (
                        <span className="flex items-center"><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Processing...</span>
                      ) : (
                        <span className="flex items-center"><UploadCloud className="w-4 h-4 mr-2" /> Upload CSV</span>
                      )}
                   </Button>
                </div>
             </div>

             <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 mb-2">
               <h3 className="font-semibold text-purple-900">Step 1: Login Preference & Loan Details</h3>
               <p className="text-xs text-purple-700">Select how you want to process the file first.</p>
             </div>

             {/* 1. Login Preference Section (MOVED TO TOP) */}
             <div className="mb-6">
               <label className="block text-sm font-medium text-gray-700 mb-3">How do you want to login this case?</label>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* Ops Expert Option */}
                  <div 
                    onClick={() => { setLoginMode('ops'); if(errors.bank) setErrors(prev => ({...prev, bank: ''})) }}
                    className={`cursor-pointer rounded-lg border-2 p-4 flex flex-col justify-between transition-all ${
                      loginMode === 'ops' ? 'border-amber-500 bg-amber-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                     <div className="flex items-center mb-2">
                        <Zap className={`w-5 h-5 mr-2 ${loginMode === 'ops' ? 'text-amber-600' : 'text-gray-500'}`} />
                        <span className={`font-semibold ${loginMode === 'ops' ? 'text-amber-800' : 'text-gray-700'}`}>Ops Expert Recommendation</span>
                     </div>
                     <p className="text-xs text-gray-500">Best for high approval. We select the bank.</p>
                     <div className={`mt-3 w-5 h-5 rounded-full border flex items-center justify-center self-end ${loginMode === 'ops' ? 'border-amber-600' : 'border-gray-400'}`}>
                        {loginMode === 'ops' && <div className="w-3 h-3 bg-amber-600 rounded-full"></div>}
                     </div>
                  </div>

                  {/* Specific Bank Option */}
                  <div 
                    onClick={() => setLoginMode('specific')}
                    className={`cursor-pointer rounded-lg border-2 p-4 flex flex-col justify-between transition-all ${
                      loginMode === 'specific' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                     <div className="flex items-center mb-2">
                        <Briefcase className={`w-5 h-5 mr-2 ${loginMode === 'specific' ? 'text-purple-700' : 'text-gray-500'}`} />
                        <span className={`font-semibold ${loginMode === 'specific' ? 'text-purple-900' : 'text-gray-700'}`}>I will select Banks</span>
                     </div>
                     <p className="text-xs text-gray-500">Manual selection of multiple banks.</p>
                     <div className={`mt-3 w-5 h-5 rounded-full border flex items-center justify-center self-end ${loginMode === 'specific' ? 'border-purple-600' : 'border-gray-400'}`}>
                        {loginMode === 'specific' && <div className="w-3 h-3 bg-purple-600 rounded-full"></div>}
                     </div>
                  </div>
               </div>

               {/* Bank Checklist (Visible if specific mode) */}
               {loginMode === 'specific' && (
                 <div className="bg-white border border-gray-200 rounded-lg p-4 animate-fadeIn mb-6">
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-3">Select Banks for Login (Multi-Select)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                       {BANKS.map((b) => {
                         const isSelected = selectedBanks.includes(b);
                         return (
                           <div 
                             key={b} 
                             onClick={() => toggleBankSelection(b)}
                             className={`flex items-center p-2 rounded cursor-pointer border transition-colors ${
                               isSelected ? 'bg-purple-50 border-purple-200 text-purple-900' : 'border-transparent hover:bg-gray-50'
                             }`}
                           >
                              {isSelected ? 
                                <CheckSquare className="w-4 h-4 text-purple-600 mr-2" /> : 
                                <Square className="w-4 h-4 text-gray-400 mr-2" />
                              }
                              <span className="text-sm">{b}</span>
                           </div>
                         );
                       })}
                    </div>
                    {errors.bank && <p className="mt-2 text-sm text-red-600 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/> {errors.bank}</p>}
                 </div>
               )}
             </div>

             <hr className="border-gray-100 my-6" />

             {/* 2. Product Details */}
             <h4 className="text-sm font-semibold text-gray-900 mb-4">Loan Details</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select name="product" label="Product Type" options={PRODUCTS} value={formData.product} onChange={handleChange} error={errors.product} />
              <Select name="caseCategory" label="Case Category" options={CASE_CATEGORIES} value={formData.caseCategory} onChange={handleChange} />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input name="loanAmount" label="Loan Amount (₹)" type="number" value={formData.loanAmount} onChange={handleChange} error={errors.loanAmount} />
                <Input name="tenure" label="Tenure (Months)" type="number" value={formData.tenure} onChange={handleChange} error={errors.tenure} />
             </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
               <h3 className="font-semibold text-blue-900">Step 2: Personal Details</h3>
               <p className="text-xs text-blue-700">As per PAN & Aadhar Card.</p>
             </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input name="customerName" label="Full Name (As per PAN)" value={formData.customerName} onChange={handleChange} error={errors.customerName} />
              <Input name="pan" label="PAN Number" value={formData.pan} onChange={handleChange} className="uppercase" maxLength={10} error={errors.pan} />
              <Input name="dob" label="Date of Birth" type="date" value={formData.dob} onChange={handleChange} error={errors.dob} />
              <Input name="aadhar" label="Aadhar Number" value={formData.aadhar} onChange={handleChange} maxLength={12} error={errors.aadhar} />
            </div>

            <hr className="border-gray-100 my-4" />
            <h4 className="text-sm font-semibold text-gray-700">Family Details</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input name="fatherName" label="Father's Name" value={formData.fatherName} onChange={handleChange} error={errors.fatherName} />
              <Input name="motherName" label="Mother's Name" value={formData.motherName} onChange={handleChange} error={errors.motherName} />
              <Input name="spouseName" label="Spouse Name (Optional)" value={formData.spouseName} onChange={handleChange} />
            </div>

            <hr className="border-gray-100 my-4" />
            <h4 className="text-sm font-semibold text-gray-700">Contact Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input name="mobile" label="Applicant Mobile No" type="tel" maxLength={10} value={formData.mobile} onChange={handleChange} error={errors.mobile} />
              <Input name="personalEmail" label="Personal Mail ID" type="email" value={formData.personalEmail} onChange={handleChange} error={errors.personalEmail} />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
             <div className="bg-green-50 p-4 rounded-lg border border-green-100 mb-6">
               <h3 className="font-semibold text-green-900">Step 3: Address Details</h3>
               <p className="text-xs text-green-700">Current and Permanent residence checks.</p>
             </div>

             <h4 className="text-sm font-semibold text-gray-700 bg-gray-50 p-2 rounded">Current Address</h4>
             <div className="grid grid-cols-1 gap-4">
                <Input name="currentAddress" label="Complete Address" value={formData.currentAddress} onChange={handleChange} error={errors.currentAddress} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <Input name="currentPincode" label="Pin Code" maxLength={6} value={formData.currentPincode} onChange={handleChange} error={errors.currentPincode} />
                   <Input name="currentLandmark" label="Landmark" value={formData.currentLandmark} onChange={handleChange} error={errors.currentLandmark} />
                   <Select name="residenceType" label="Residence Type" options={RESIDENCE_TYPES} value={formData.residenceType} onChange={handleChange} error={errors.residenceType} />
                </div>
             </div>

             <div className="flex items-center mt-4 mb-2">
               <input type="checkbox" id="sameAsCurrent" name="sameAsCurrent" checked={formData.sameAsCurrent} onChange={handleCheckbox} className="h-4 w-4 text-purple-600 rounded border-gray-300 focus:ring-purple-500" />
               <label htmlFor="sameAsCurrent" className="ml-2 text-sm text-gray-700">Permanent Address is same as Current Address</label>
             </div>

             {!formData.sameAsCurrent && (
               <>
                 <h4 className="text-sm font-semibold text-gray-700 bg-gray-50 p-2 rounded mt-2">Permanent Address</h4>
                 <div className="grid grid-cols-1 gap-4">
                    <Input name="permanentAddress" label="Complete Address" value={formData.permanentAddress} onChange={handleChange} error={errors.permanentAddress} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <Input name="permanentPincode" label="Pin Code" maxLength={6} value={formData.permanentPincode} onChange={handleChange} error={errors.permanentPincode} />
                       <Input name="permanentLandmark" label="Landmark" value={formData.permanentLandmark} onChange={handleChange} error={errors.permanentLandmark} />
                    </div>
                 </div>
               </>
             )}
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
             <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 mb-6">
               <h3 className="font-semibold text-yellow-900">Step 4: Employment & Financials</h3>
               <p className="text-xs text-yellow-700">Company and Salary Account details.</p>
             </div>

             <h4 className="text-sm font-semibold text-gray-700">Employment Details</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Input name="companyName" label="Company Name" value={formData.companyName} onChange={handleChange} error={errors.companyName} />
               <Input name="designation" label="Designation" value={formData.designation} onChange={handleChange} error={errors.designation} />
               <Input name="doj" label="Date of Joining" type="date" value={formData.doj} onChange={handleChange} error={errors.doj} />
               <Input name="officialEmail" label="Official Mail ID" type="email" value={formData.officialEmail} onChange={handleChange} error={errors.officialEmail} />
             </div>

             <h4 className="text-sm font-semibold text-gray-700 mt-2">Office Address</h4>
             <Input name="officeAddress" label="Office Address" value={formData.officeAddress} onChange={handleChange} error={errors.officeAddress} />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input name="officePincode" label="Pin Code" maxLength={6} value={formData.officePincode} onChange={handleChange} error={errors.officePincode} />
                <Input name="officeLandmark" label="Landmark" value={formData.officeLandmark} onChange={handleChange} error={errors.officeLandmark} />
             </div>

             <h4 className="text-sm font-semibold text-gray-700 mt-4">Salary Account Details</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Input name="salaryAccountNo" label="Salary Account No" value={formData.salaryAccountNo} onChange={handleChange} error={errors.salaryAccountNo} />
               <Input name="ifsc" label="IFSC Code" value={formData.ifsc} onChange={handleChange} className="uppercase" maxLength={11} error={errors.ifsc} />
             </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
             <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 mb-6">
               <h3 className="font-semibold text-indigo-900">Step 5: References</h3>
               <p className="text-xs text-indigo-700">Two valid references are mandatory.</p>
             </div>

             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
               <h4 className="text-sm font-bold text-gray-800 mb-3 uppercase">Reference 1</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input name="ref1Name" label="Full Name" value={formData.ref1Name} onChange={handleChange} error={errors.ref1Name} />
                 <Input name="ref1Mobile" label="Mobile Number" maxLength={10} value={formData.ref1Mobile} onChange={handleChange} error={errors.ref1Mobile} />
                 <Input name="ref1Relation" label="Relationship" value={formData.ref1Relation} onChange={handleChange} error={errors.ref1Relation} />
               </div>
               <Input name="ref1Address" label="Complete Address with Pincode" value={formData.ref1Address} onChange={handleChange} error={errors.ref1Address} />
             </div>

             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
               <h4 className="text-sm font-bold text-gray-800 mb-3 uppercase">Reference 2</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input name="ref2Name" label="Full Name" value={formData.ref2Name} onChange={handleChange} error={errors.ref2Name} />
                 <Input name="ref2Mobile" label="Mobile Number" maxLength={10} value={formData.ref2Mobile} onChange={handleChange} error={errors.ref2Mobile} />
                 <Input name="ref2Relation" label="Relationship" value={formData.ref2Relation} onChange={handleChange} error={errors.ref2Relation} />
               </div>
               <Input name="ref2Address" label="Complete Address with Pincode" value={formData.ref2Address} onChange={handleChange} error={errors.ref2Address} />
             </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Document Upload</h3>
            
            <Card noPadding>
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                 <h4 className="font-semibold text-gray-900 flex items-center">
                   <UploadCloud className="w-5 h-5 mr-2 text-purple-600" />
                   Required Documents: {formData.product}
                 </h4>
                 <div className="text-xs text-gray-500 mt-1 flex justify-between">
                   <p>Category: <span className="font-medium text-gray-700">{formData.caseCategory}</span></p>
                   <p>Selected Banks: <span className="font-medium text-purple-700">{formData.bank}</span></p>
                 </div>
              </div>
              <div className="divide-y divide-gray-100">
                 {docs.map((doc) => (
                   <div key={doc.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-gray-50">
                      <div className="flex items-center mb-3 sm:mb-0">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                           doc.status === 'Uploaded' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                         }`}>
                           {doc.status === 'Uploaded' ? <Check className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                         </div>
                         <div>
                           <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                           <p className={`text-xs ${
                             doc.status === 'Uploaded' ? 'text-green-600' : 
                             doc.status === 'Uploading' ? 'text-blue-600' : 'text-red-500'
                           }`}>
                             {doc.status === 'Pending' ? 'Required' : doc.status}
                           </p>
                         </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {doc.status === 'Pending' && (
                          <Button size="sm" variant="outline" onClick={() => handleUpload(doc.id)} className="w-full sm:w-auto">
                            <UploadCloud className="w-4 h-4 mr-2" /> Upload
                          </Button>
                        )}
                        {doc.status === 'Uploading' && (
                           <span className="text-sm text-gray-500 animate-pulse">Uploading...</span>
                        )}
                        {doc.status === 'Uploaded' && (
                          <div className="flex space-x-2">
                            <Badge status="Uploaded" />
                            <button onClick={() => handleUpload(doc.id)} className="p-1 text-gray-400 hover:text-blue-600" title="Re-upload">
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                   </div>
                 ))}
              </div>
            </Card>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6 animate-fadeIn">
             <div className="bg-purple-900 text-white p-6 rounded-lg shadow-lg mb-6 flex justify-between items-center">
               <div>
                 <h2 className="text-xl font-bold">Review Application</h2>
                 <p className="text-purple-200 text-sm">Please review all details carefully before submitting the case.</p>
               </div>
               <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Clipboard className="w-8 h-8" />
               </div>
             </div>

             {renderReviewSection('Product & Login', 1, [
               { label: 'Login Mode', value: loginMode === 'ops' ? 'Ops Expert' : 'Specific Banks' },
               { label: 'Banks', value: formData.bank },
               { label: 'Product', value: formData.product },
               { label: 'Category', value: formData.caseCategory },
               { label: 'Loan Amount', value: `₹ ${formData.loanAmount}` },
               { label: 'Tenure', value: `${formData.tenure} Months` },
             ])}

             {renderReviewSection('Personal Details', 2, [
               { label: 'Full Name', value: formData.customerName },
               { label: 'PAN', value: formData.pan },
               { label: 'Mobile', value: formData.mobile },
               { label: 'Email', value: formData.personalEmail },
               { label: 'DOB', value: formData.dob },
               { label: 'Aadhar', value: formData.aadhar },
             ])}

             {renderReviewSection('Address', 3, [
               { label: 'Current Address', value: `${formData.currentAddress} (${formData.currentPincode})` },
               { label: 'Residence Type', value: formData.residenceType },
               { label: 'Permanent Address', value: formData.sameAsCurrent ? 'Same as Current' : `${formData.permanentAddress} (${formData.permanentPincode})` },
             ])}

             {renderReviewSection('Employment', 4, [
               { label: 'Company', value: formData.companyName },
               { label: 'Designation', value: formData.designation },
               { label: 'Official Email', value: formData.officialEmail },
               { label: 'Salary Account', value: formData.salaryAccountNo },
               { label: 'IFSC', value: formData.ifsc },
             ])}

             {renderReviewSection('Documents Status', 6, 
               docs.map(d => ({ label: d.name, value: d.status }))
             )}

             <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200">
               <h4 className="text-sm font-semibold text-yellow-900 mb-2">Final Declaration</h4>
               <div className="flex items-start">
                  <input type="checkbox" className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" id="finalConfirm" />
                  <label htmlFor="finalConfirm" className="ml-2 block text-sm text-yellow-800">
                    I confirm that I have personally verified the original documents of the customer and all the details entered above are true to the best of my knowledge.
                  </label>
               </div>
             </div>
          </div>
        );
      default: return null;
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Create New Case</h1>
            <p className="text-gray-500">Enter comprehensive details to ensure high approval rates.</p>
         </div>
         <Button 
            variant="outline" 
            className="mt-4 sm:mt-0 text-green-600 border-green-200 hover:bg-green-50"
            onClick={handleShareLink}
         >
           <Share2 className="w-4 h-4 mr-2" /> Share Link with Customer
         </Button>
      </div>

      {/* Progress Steps */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex items-center justify-between relative min-w-[600px]">
           <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
           {STEPS.map((step) => {
             const isCompleted = step.id < currentStep;
             const isCurrent = step.id === currentStep;
             const hasError = Object.keys(errors).length > 0 && isCurrent;
             
             return (
               <div key={step.id} className="flex flex-col items-center bg-gray-50 px-2 min-w-[80px]">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors duration-200 ${
                   isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                   hasError ? 'bg-white border-red-500 text-red-500' :
                   isCurrent ? 'bg-white border-purple-600 text-purple-600' : 'bg-white border-gray-300 text-gray-400'
                 }`}>
                   {isCompleted ? <Check className="w-5 h-5" /> : (hasError ? <AlertCircle className="w-5 h-5" /> : step.id)}
                 </div>
                 <span className={`text-xs mt-2 font-medium whitespace-nowrap ${isCurrent ? 'text-purple-700' : 'text-gray-500'}`}>
                   {step.title}
                 </span>
               </div>
             )
           })}
        </div>
      </div>

      <Card>
        <form onSubmit={(e) => e.preventDefault()}>
          {renderStepContent()}
          
          <div className="mt-8 flex justify-between pt-4 border-t border-gray-100">
            <Button 
              type="button" 
              variant="outline" 
              onClick={prevStep} 
              disabled={currentStep === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>

            {currentStep < STEPS.length ? (
              <Button type="button" onClick={nextStep}>
                {currentStep === 6 ? 'Review Application' : 'Next'} <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button type="button" variant="primary" onClick={onSuccess}>
                Submit Case
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};