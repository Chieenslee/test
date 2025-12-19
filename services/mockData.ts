import { Ticket, Part, TicketStatus, WarrantyResult, Customer, Invoice, Staff } from '../types';

// --- Existing Data ---
const INITIAL_PARTS: Part[] = [
  { id: 'p1', name: 'Màn hình iPhone 13 OLED', sku: 'SCR-IP13', price: 120, stock: 15, category: 'Màn hình' },
  { id: 'p2', name: 'Pin Samsung S21', sku: 'BAT-S21', price: 45, stock: 8, category: 'Pin' },
  { id: 'p3', name: 'Bàn phím MacBook Pro M1', sku: 'KEY-MBP-M1', price: 150, stock: 3, category: 'Bàn phím' },
  { id: 'p4', name: 'Cổng sạc USB-C', sku: 'PRT-USBC', price: 25, stock: 50, category: 'Cổng kết nối' },
  { id: 'p5', name: 'Keo tản nhiệt (Arctic)', sku: 'MSC-THRM', price: 10, stock: 20, category: 'Vật tư tiêu hao' },
  { id: 'p6', name: 'SSD NVMe 512GB', sku: 'SSD-512', price: 60, stock: 12, category: 'Lưu trữ' },
  { id: 'p7', name: 'RAM 8GB DDR4 Laptop', sku: 'RAM-8GB', price: 35, stock: 25, category: 'RAM' },
  { id: 'p8', name: 'Camera sau iPhone 12', sku: 'CAM-IP12', price: 80, stock: 4, category: 'Camera' },
];

const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'RMA-2024-001',
    customerName: 'Nguyễn Văn A',
    customerPhone: '090-123-4567',
    customerEmail: 'nguyenvana@example.com',
    deviceModel: 'iPhone 13 Pro',
    serialNumber: 'SN-IP13-9999',
    issueDescription: 'Màn hình bị nứt sau khi rơi, cảm ứng chập chờn.',
    status: TicketStatus.REPAIRING,
    createdAt: '2023-10-25T10:00:00Z',
    updatedAt: '2023-10-26T14:00:00Z',
    warrantyStatus: 'Expired',
    purchaseDate: '2021-05-15T00:00:00Z',
    technicianNotes: 'Đã tháo máy. Cần thay màn hình.',
    usedParts: [
        { partId: 'p1', name: 'Màn hình iPhone 13 OLED', quantity: 1, priceAtTime: 120 }
    ],
    laborCost: 50,
    totalCost: 170,
  },
  {
    id: 'RMA-2024-002',
    customerName: 'Trần Thị B',
    customerPhone: '091-987-6543',
    customerEmail: 'tranthib@example.com',
    deviceModel: 'MacBook Air M2',
    serialNumber: 'SN-MBA-8888',
    issueDescription: 'Pin không sạc vào. Máy có dấu hiệu bị phồng.',
    status: TicketStatus.PENDING,
    createdAt: '2023-10-27T09:30:00Z',
    updatedAt: '2023-10-27T09:30:00Z',
    warrantyStatus: 'Active',
    purchaseDate: '2023-01-10T00:00:00Z',
    technicianNotes: '',
    usedParts: [],
    laborCost: 0,
    totalCost: 0,
  }
];

// --- New Mock Data ---

const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'C001', name: 'Nguyễn Văn A', phone: '090-123-4567', email: 'nguyenvana@example.com', address: '123 Lê Lợi, Q1, HCM', totalSpent: 170, joinDate: '2023-01-15', notes: 'Khách hàng VIP' },
  { id: 'C002', name: 'Trần Thị B', phone: '091-987-6543', email: 'tranthib@example.com', address: '456 Nguyễn Huệ, Q1, HCM', totalSpent: 0, joinDate: '2023-05-20', notes: '' },
  { id: 'C003', name: 'Lê Văn C', phone: '098-888-9999', email: 'levanc@example.com', address: '789 Võ Văn Kiệt, Q5, HCM', totalSpent: 500, joinDate: '2022-11-01', notes: 'Thường xuyên sửa chữa số lượng lớn' },
];

const INITIAL_INVOICES: Invoice[] = [
  { id: 'INV-001', ticketId: 'RMA-2024-001', customerName: 'Nguyễn Văn A', date: '2023-10-26', totalAmount: 170, status: 'Paid', paymentMethod: 'Transfer' },
  { id: 'INV-002', ticketId: 'RMA-2023-888', customerName: 'Lê Văn C', date: '2023-09-15', totalAmount: 500, status: 'Paid', paymentMethod: 'Card' },
  { id: 'INV-003', ticketId: 'RMA-2023-999', customerName: 'Phạm Văn D', date: '2023-10-28', totalAmount: 250, status: 'Unpaid', paymentMethod: 'Cash' },
];

const INITIAL_STAFF: Staff[] = [
  { id: 'S001', name: 'Nguyễn Kỹ Thuật', role: 'Technician', email: 'tech1@electrofix.com', phone: '099-001-001', activeTickets: 2, completedTickets: 45, status: 'Active' },
  { id: 'S002', name: 'Trần Quản Lý', role: 'Manager', email: 'manager@electrofix.com', phone: '099-002-002', activeTickets: 0, completedTickets: 10, status: 'Active' },
  { id: 'S003', name: 'Lê Tiếp Tân', role: 'Receptionist', email: 'reception@electrofix.com', phone: '099-003-003', activeTickets: 0, completedTickets: 0, status: 'On Leave' },
];

// Helper to simulate localStorage
const getStorage = <T>(key: string, initial: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initial;
  } catch (e) {
    return initial;
  }
};

const setStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// "Backend" Service
export const MockBackend = {
  getTickets: (): Ticket[] => getStorage('tickets', INITIAL_TICKETS),
  
  saveTicket: (ticket: Ticket): Ticket[] => {
    const tickets = getStorage('tickets', INITIAL_TICKETS);
    const index = tickets.findIndex(t => t.id === ticket.id);
    if (index >= 0) {
      tickets[index] = ticket;
    } else {
      tickets.unshift(ticket);
    }
    setStorage('tickets', tickets);
    return tickets;
  },

  getParts: (): Part[] => getStorage('parts', INITIAL_PARTS),

  consumePart: (partId: string, quantity: number): Part[] => {
    const parts = getStorage('parts', INITIAL_PARTS);
    const part = parts.find(p => p.id === partId);
    if (part && part.stock >= quantity) {
      part.stock -= quantity;
      setStorage('parts', parts);
    }
    return parts;
  },

  // New Methods
  getCustomers: (): Customer[] => getStorage('customers', INITIAL_CUSTOMERS),
  getInvoices: (): Invoice[] => getStorage('invoices', INITIAL_INVOICES),
  getStaff: (): Staff[] => getStorage('staff', INITIAL_STAFF),

  checkWarranty: (sn: string): WarrantyResult => {
    if (sn === 'SN-MBA-8888') {
        return {
            isValid: true,
            purchaseDate: '2023-01-10',
            expiryDate: '2024-01-10',
            status: 'Active',
            productName: 'MacBook Air M2'
        };
    }
    
    const randomSeed = sn.length;
    const isEven = randomSeed % 2 === 0;
    const year = isEven ? 2023 : 2020;
    
    return {
      isValid: true,
      purchaseDate: `${year}-05-20`,
      expiryDate: `${year + 1}-05-20`,
      status: isEven ? 'Active' : 'Expired',
      productName: sn.startsWith('SN') ? 'Thiết bị không xác định' : 'Thiết bị điện tử chung'
    };
  },
  
  generateId: () => `RMA-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`
};
