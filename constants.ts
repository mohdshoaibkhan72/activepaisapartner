import { Case, CaseStatus, Payout, PayoutStatus, RMDetails, DocumentItem, SupportTicket, KnowledgeItem } from './types';

export const APP_NAME = "ActivPaisa";

export const USER_INFO = {
  name: "John Doe",
  id: "AP-8821",
  email: "john.doe@partner.activpaisa.com",
  mobile: "+91 98765 12345",
  bankDetails: {
    bankName: "HDFC Bank",
    accountNumber: "50100234569876",
    ifsc: "HDFC0001234",
    beneficiary: "John Doe"
  }
};

export const RM_INFO: RMDetails = {
  name: "Vikram Malhotra",
  email: "vikram.m@activpaisa.com",
  phone: "+91 98765 43210",
  designation: "Senior Relationship Manager"
};

export const MOCK_CASES: Case[] = [
  { 
    id: 'AP-2024-001', customerName: 'Rajesh Kumar', product: 'Personal Loan', bank: 'HDFC Bank', amount: 500000, date: '2023-10-25', status: CaseStatus.DISBURSED,
    cibilScore: 780, prediction: { chance: 'High', confidence: 95, reason: 'Excellent credit history and stable income.' },
    timeline: [
      { date: '2023-10-25 14:30', status: 'Disbursed', user: 'System', remark: 'Amount credited to customer account.' },
      { date: '2023-10-24 11:00', status: 'Credit Approved', user: 'Credit Ops', remark: 'Sanction letter issued.' },
      { date: '2023-10-22 09:15', status: 'Login Done', user: 'Partner', remark: 'File logged in successfully.' }
    ]
  },
  { 
    id: 'AP-2024-002', customerName: 'Priya Sharma', product: 'Professional Loan', bank: 'SBI', amount: 4500000, date: '2023-10-28', status: CaseStatus.CREDIT_APPROVED,
    cibilScore: 750, prediction: { chance: 'High', confidence: 88, reason: 'Property valuation matches loan requirement.' },
    timeline: [
      { date: '2023-10-28 16:45', status: 'Credit Approved', user: 'Credit Manager', remark: 'Approved subject to legal clearance.' },
      { date: '2023-10-26 10:30', status: 'Login Done', user: 'Ops Team', remark: 'Documents verified.' }
    ]
  },
  { 
    id: 'AP-2024-003', customerName: 'Amit Verma', product: 'Business Loan', bank: 'Bajaj Finserv', amount: 1200000, date: '2023-11-02', status: CaseStatus.LOGIN_DONE,
    cibilScore: 690, prediction: { chance: 'Medium', confidence: 60, reason: 'Recent inquiries observed. Business vintage < 3 years.' },
    timeline: [
      { date: '2023-11-02 12:00', status: 'Login Done', user: 'Partner', remark: 'Application submitted.' }
    ]
  },
  { 
    id: 'AP-2024-004', customerName: 'Sneha Gupta', product: 'Personal Loan', bank: 'ICICI Bank', amount: 300000, date: '2023-11-05', status: CaseStatus.ACTION_REQUIRED, remark: 'KYC Document Blurred',
    cibilScore: 710, prediction: { chance: 'Medium', confidence: 75, reason: 'Pending documentation clearance.' },
    timeline: [
      { date: '2023-11-05 15:20', status: 'Action Required', user: 'Ops Team', remark: 'KYC Document Blurred. Please re-upload.' },
      { date: '2023-11-05 09:00', status: 'Login Done', user: 'Partner', remark: 'Case created.' }
    ]
  },
  { 
    id: 'AP-2024-005', customerName: 'Rahul Singh', product: 'Professional Loan', bank: 'Axis Bank', amount: 7500000, date: '2023-11-06', status: CaseStatus.LEAD_CREATED,
    cibilScore: 650, prediction: { chance: 'Low', confidence: 40, reason: 'Low CIBIL score and high existing obligations.' },
    timeline: [
      { date: '2023-11-06 10:00', status: 'Lead Created', user: 'Partner', remark: 'Lead generated from portal.' }
    ]
  },
];

export const MOCK_PAYOUTS: Payout[] = [
  { id: 'PO-1001', caseId: 'AP-2024-001', customerName: 'Rajesh Kumar', bank: 'HDFC Bank', product: 'Personal Loan', loanAmount: 500000, payoutPercentage: 1.5, incentiveAmount: 0, totalPayout: 7500, expectedDate: '2023-11-15', status: PayoutStatus.PAID, transactionId: 'TXN8829103' },
  { id: 'PO-1002', caseId: 'AP-2023-998', customerName: 'Ankit Roy', bank: 'IDFC First', product: 'Personal Loan', loanAmount: 200000, payoutPercentage: 1.25, incentiveAmount: 500, totalPayout: 3000, expectedDate: '2023-10-30', status: PayoutStatus.PAID, transactionId: 'TXN8811002' },
  { id: 'PO-1003', caseId: 'AP-2024-002', customerName: 'Priya Sharma', bank: 'SBI', product: 'Professional Loan', loanAmount: 4500000, payoutPercentage: 0.4, incentiveAmount: 2000, totalPayout: 20000, expectedDate: '2023-12-10', status: PayoutStatus.PENDING },
  { id: 'PO-1004', caseId: 'AP-2024-004', customerName: 'Sneha Gupta', bank: 'ICICI Bank', product: 'Personal Loan', loanAmount: 300000, payoutPercentage: 1.5, incentiveAmount: 0, totalPayout: 4500, expectedDate: '2023-11-20', status: PayoutStatus.HOLD, holdReason: 'Discrepancy in final sanction letter vs payout slab' },
];

export const MOCK_DOCUMENTS_LIST: DocumentItem[] = [
  { id: 'doc1', name: 'PAN Card', status: 'VERIFIED', lastUpdated: '2023-11-01' },
  { id: 'doc2', name: 'Aadhar Card', status: 'VERIFIED', lastUpdated: '2023-11-01' },
  { id: 'doc3', name: 'Salary Slip (Oct)', status: 'QUERY', query: 'Document is blurry. Please re-upload original PDF.', lastUpdated: '2023-11-05' },
  { id: 'doc4', name: 'Bank Statement', status: 'UPLOADED', lastUpdated: '2023-11-02' },
];

export const MOCK_TICKETS: SupportTicket[] = [
  { id: 'TKT-9901', caseId: 'AP-2024-004', subject: 'Payout Slab Discrepancy', status: 'In Progress', lastUpdated: '2 hours ago' },
  { id: 'TKT-9822', subject: 'Login issue with mobile app', status: 'Resolved', lastUpdated: '2 days ago' },
];

export const KNOWLEDGE_BASE: KnowledgeItem[] = [
  { id: 'KB-101', title: 'HDFC PL - New Login Process 2024', category: 'Product', type: 'Video', duration: '5 mins' },
  { id: 'KB-102', title: 'How to increase CIBIL for customers', category: 'Sales', type: 'Article', duration: '3 mins read' },
  { id: 'KB-103', title: 'ActivPaisa Payout Policy Document', category: 'System', type: 'PDF' },
  { id: 'KB-104', title: 'KYC Compliance Checklist', category: 'Compliance', type: 'PDF' },
];

export const PRODUCTS = [
  "Personal Loan",
  "Business Loan",
  "Professional Loan"
];

export const BANKS = [
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "SBI",
  "Bajaj Finserv",
  "Kotak Mahindra",
  "IDFC First Bank",
  "Tata Capital",
  "Aditya Birla"
];