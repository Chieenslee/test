import React from 'react';
import { 
  LayoutDashboard, Wrench, Search, Package, Settings, LogOut, 
  Users, FileText, BarChart3, ShoppingCart, UserCog, CalendarDays,
  Truck, Archive, Shield, Bell, HelpCircle
} from 'lucide-react';
import { AuthService } from '../services/auth';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuGroups = [
    {
      title: 'Tổng quan',
      items: [
        { id: 'dashboard', label: 'Bảng điều khiển', icon: LayoutDashboard },
        { id: 'notifications', label: 'Thông báo', icon: Bell },
      ]
    },
    {
      title: 'Dịch vụ Kỹ thuật',
      items: [
        { id: 'tickets', label: 'Phiếu sửa chữa', icon: Wrench },
        { id: 'warranty', label: 'Tra cứu bảo hành', icon: Search },
        { id: 'appointments', label: 'Lịch hẹn khách', icon: CalendarDays },
      ]
    },
    {
      title: 'Kho vận & Vật tư',
      items: [
        { id: 'inventory', label: 'Tồn kho linh kiện', icon: Package },
        { id: 'import', label: 'Nhập kho', icon: Archive },
        { id: 'suppliers', label: 'Nhà cung cấp', icon: Truck },
      ]
    },
    {
      title: 'Kinh doanh & Khách hàng',
      items: [
        { id: 'customers', label: 'DS Khách hàng', icon: Users },
        { id: 'invoices', label: 'Hóa đơn & Công nợ', icon: FileText },
        { id: 'orders', label: 'Đơn đặt hàng', icon: ShoppingCart },
      ]
    },
    {
      title: 'Quản trị Hệ thống',
      items: [
        { id: 'staff', label: 'Nhân sự', icon: UserCog },
        { id: 'reports', label: 'Báo cáo thống kê', icon: BarChart3 },
        { id: 'settings', label: 'Cài đặt hệ thống', icon: Settings },
      ]
    }
  ];

  const handleLogout = () => {
    // Basic reload to trigger App state reset since we don't pass setAuthView down here deeply
    AuthService.logout();
    window.location.reload();
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 flex flex-col shadow-xl z-20 overflow-y-auto">
      <div className="p-6 border-b border-slate-700 shrink-0">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          ElectroFix
        </h1>
        <p className="text-slate-500 text-xs mt-1">Enterprise ERP v2.0</p>
      </div>

      <nav className="flex-1 p-4 space-y-6">
        {menuGroups.map((group, idx) => (
          <div key={idx}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-4">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700 shrink-0">
        <button className="flex items-center space-x-3 text-slate-400 hover:text-white px-4 py-2 w-full transition-colors text-sm">
          <HelpCircle size={18} />
          <span>Hỗ trợ</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 text-red-400 hover:text-red-300 px-4 py-2 w-full mt-1 transition-colors text-sm"
        >
          <LogOut size={18} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;