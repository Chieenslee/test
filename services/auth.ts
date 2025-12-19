import { Staff } from '../types';
import { MockBackend } from './mockData';

export const AuthService = {
  login: async (email: string, pass: string): Promise<Staff | null> => {
    // Giả lập độ trễ mạng
    await new Promise(resolve => setTimeout(resolve, 800));

    // Hardcode login cho demo
    // Tài khoản: admin / admin
    if (email === 'admin' && pass === 'admin') {
      const staff = MockBackend.getStaff().find(s => s.role === 'Manager');
      // Fallback nếu không tìm thấy trong DB (trường hợp DB bị reset hoặc lỗi)
      return staff || {
        id: 'S-ADMIN',
        name: 'Quản Trị Viên (Demo)',
        role: 'Manager',
        email: 'admin@demo.com',
        phone: '0999999999',
        activeTickets: 0,
        completedTickets: 0,
        status: 'Active'
      };
    }
    
    // Tài khoản: tech / tech
    if (email === 'tech' && pass === 'tech') {
      const staff = MockBackend.getStaff().find(s => s.role === 'Technician');
      // Fallback nếu không tìm thấy trong DB
      return staff || {
        id: 'S-TECH',
        name: 'Kỹ Thuật Viên (Demo)',
        role: 'Technician',
        email: 'tech@demo.com',
        phone: '0888888888',
        activeTickets: 5,
        completedTickets: 100,
        status: 'Active'
      };
    }

    return null;
  },

  logout: () => {
    localStorage.removeItem('currentUser');
  },

  getCurrentUser: (): Staff | null => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  }
};