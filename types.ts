export type UserRole = 'PARTNER' | 'ADMIN';

export enum CaseStatus {
  LEAD_CREATED = 'Lead Created',
  LOGIN_DONE = 'Login Done',
  CREDIT_APPROVED = 'Credit Approved',
  DISBURSED = 'Disbursed',
  REJECTED = 'Rejected',
  ACTION_REQUIRED = 'Action Required'
}

export enum PayoutStatus {
  PENDING = 'Pending',
  PROCESSED = 'Processed',
  PAID = 'Paid',
  HOLD = 'On Hold'
}

export interface CaseTimelineEvent {
  date: string;
  status: string;
  remark?: string;
  user: string;
}

export interface Case {
  id: string;
  customerName: string;
  product: string;
  bank: string;
  amount: number;
  date: string;
  status: CaseStatus;
  remark?: string;
  cibilScore?: number;
  prediction?: {
    chance: 'High' | 'Medium' | 'Low';
    confidence: number;
    reason: string;
  };
  timeline?: CaseTimelineEvent[];
}

export interface Payout {
  id: string;
  caseId: string;
  customerName: string;
  bank: string;
  product: string;
  loanAmount: number;
  payoutPercentage: number;
  incentiveAmount: number;
  totalPayout: number;
  expectedDate: string;
  status: PayoutStatus;
  holdReason?: string;
  transactionId?: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  status: 'PENDING' | 'UPLOADED' | 'VERIFIED' | 'QUERY';
  query?: string;
  lastUpdated: string;
}

export interface RMDetails {
  name: string;
  email: string;
  phone: string;
  designation: string;
}

export interface SupportTicket {
  id: string;
  caseId?: string;
  subject: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  lastUpdated: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  category: 'Product' | 'Sales' | 'Compliance' | 'System';
  type: 'Video' | 'PDF' | 'Article';
  duration?: string;
}