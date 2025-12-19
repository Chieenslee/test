export enum TicketStatus {
  PENDING = 'Pending',
  DIAGNOSING = 'Diagnosing',
  WAITING_PARTS = 'Waiting Parts',
  REPAIRING = 'Repairing',
  COMPLETED = 'Completed',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface Part {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
}

export interface UsedPart {
  partId: string;
  name: string;
  quantity: number;
  priceAtTime: number;
}

export interface Ticket {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deviceModel: string;
  serialNumber: string;
  issueDescription: string;
  status: TicketStatus;
  createdAt: string; // ISO Date
  updatedAt: string; // ISO Date
  warrantyStatus: 'Active' | 'Expired' | 'Void';
  purchaseDate: string; // ISO Date
  technicianNotes: string;
  usedParts: UsedPart[];
  laborCost: number;
  totalCost: number;
  aiDiagnosis?: string;
}

// --- New Types for Expanded Modules ---

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalSpent: number;
  joinDate: string;
  notes: string;
}

export interface Invoice {
  id: string;
  ticketId: string;
  customerName: string;
  date: string;
  totalAmount: number;
  status: 'Paid' | 'Unpaid' | 'Refunded';
  paymentMethod: 'Cash' | 'Transfer' | 'Card';
}

export interface Staff {
  id: string;
  name: string;
  role: 'Manager' | 'Technician' | 'Receptionist';
  email: string;
  phone: string;
  activeTickets: number;
  completedTickets: number;
  status: 'Active' | 'On Leave';
}

export interface DashboardStats {
  totalTickets: number;
  pendingTickets: number;
  completedTickets: number;
  revenue: number;
  lowStockItems: number;
}

export interface WarrantyResult {
  isValid: boolean;
  purchaseDate: string;
  expiryDate: string;
  status: 'Active' | 'Expired';
  productName: string;
}
