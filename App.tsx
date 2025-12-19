import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import WarrantyCheck from './components/WarrantyCheck';
import TicketManager from './components/TicketManager';
import Inventory from './components/Inventory';
import CustomerManager from './components/CustomerManager';
import InvoiceManager from './components/InvoiceManager';
import StaffManager from './components/StaffManager';
import Reports from './components/Reports';
import CustomerPortal from './components/CustomerPortal';
import Login from './components/Login';
import { MockBackend } from './services/mockData';
import { AuthService } from './services/auth';
import { Ticket, Part, Customer, Invoice, Staff } from './types';
import { Construction } from 'lucide-react';

// Placeholder for under construction pages
const ConstructionPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8">
    <Construction size={64} className="mb-4 text-slate-300" />
    <h2 className="text-2xl font-bold text-slate-600">{title}</h2>
    <p>Chức năng đang được phát triển.</p>
  </div>
);

const App: React.FC = () => {
  // Auth State
  const [currentUser, setCurrentUser] = useState<Staff | null>(null);
  const [authView, setAuthView] = useState<'portal' | 'login' | 'admin'>('portal');

  // Admin Data State
  const [currentView, setCurrentView] = useState('dashboard');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [parts, setParts] = useState<Part[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);

  // Check login on mount
  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setAuthView('admin');
      loadData();
    }
  }, []);

  const loadData = () => {
    setTickets(MockBackend.getTickets());
    setParts(MockBackend.getParts());
    setCustomers(MockBackend.getCustomers());
    setInvoices(MockBackend.getInvoices());
    setStaff(MockBackend.getStaff());
  };

  const handleLogin = (user: Staff) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setAuthView('admin');
    loadData();
  };

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(null);
    setAuthView('portal');
  };

  // Render Admin Layout
  const renderAdminView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard tickets={tickets} parts={parts} />;
      case 'tickets': return <TicketManager tickets={tickets} parts={parts} refreshData={loadData} />;
      case 'warranty': return <WarrantyCheck />;
      case 'inventory': return <Inventory parts={parts} />;
      case 'customers': return <CustomerManager customers={customers} tickets={tickets} />;
      case 'invoices': return <InvoiceManager invoices={invoices} />;
      case 'staff': return <StaffManager staffList={staff} />;
      case 'reports': return <Reports />;
      default: return <ConstructionPage title={currentView} />;
    }
  };

  // Navigation Logic
  if (authView === 'portal') {
    return <CustomerPortal onGoToLogin={() => setAuthView('login')} />;
  }

  if (authView === 'login') {
    return <Login onLoginSuccess={handleLogin} onBackToPortal={() => setAuthView('portal')} />;
  }

  // Admin View
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      {/* Sidebar Overlay for Mobile (Optional, not fully implemented in Sidebar yet but good structure) */}
      
      <main className="flex-1 ml-64 overflow-x-hidden min-h-screen relative">
         {/* Top bar for admin user info */}
         <div className="bg-white h-16 border-b border-slate-200 flex items-center justify-end px-8 sticky top-0 z-10">
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-sm font-bold text-slate-800">{currentUser?.name}</p>
                    <p className="text-xs text-slate-500">{currentUser?.role}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    {currentUser?.name.charAt(0)}
                </div>
            </div>
         </div>

         {/* Content */}
         {renderAdminView()}
      </main>
    </div>
  );
};

export default App;