export interface AdminSummary {
  activeGroups: number;
  completedGroups: number;
  cancelledGroups: number;
  plans: number;
  members: number;
}

export interface GroupRow {
  id: number;
  name: string;
  planName: string;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  startDate: string;
  memberCount: number;
  paidPayments: number;
  totalPayments: number;
}

export interface AdminSummary {
  activeGroups: number;
  completedGroups: number;
  cancelledGroups: number;
  plans: number;
  members: number;
}

export interface GroupRow {
  id: number;
  name: string;
  planName: string;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  startDate: string;
  memberCount: number;
  paidPayments: number;
  totalPayments: number;
}

export type PaymentStatus = 'PENDING' | 'PENDING_VERIFICATION' | 'PAID' | 'REJECTED';

export interface MonthInfo {
  monthNo: number;
  dueDate: string;
  payoutAmount: number;
}

export interface PaymentCell {
  monthNo: number;
  paymentId: number;
  status: PaymentStatus;
  amountDue: number;
  amountPaid: number;
  paidOn: string | null;
}

export interface MemberRow {
  slotNo: number;
  name: string;
  phone: string;
  cells: PaymentCell[];
}

export interface AdminGroupDetail {
  id: number;
  name: string;
  planName: string;
  status: string;
  startDate: string;
  dueDay: number;
  months: MonthInfo[];
  members: MemberRow[];
}