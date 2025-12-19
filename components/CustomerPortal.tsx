import React, { useState } from 'react';
import { Search, Package, Clock, CheckCircle, Wrench, ArrowRight, ShieldCheck, Phone, Lock, UserCog } from 'lucide-react';
import { Ticket, TicketStatus } from '../types';
import { MockBackend } from '../services/mockData';

interface CustomerPortalProps {
  onGoToLogin: () => void;
}

const CustomerPortal: React.FC<CustomerPortalProps> = ({ onGoToLogin }) => {
  const [searchCode, setSearchCode] = useState('');
  const [ticketResult, setTicketResult] = useState<Ticket | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    setLoading(true);
    setHasSearched(false);
    setTicketResult(null);

    setTimeout(() => {
      const tickets = MockBackend.getTickets();
      // Tìm theo ID hoặc Serial Number
      const found = tickets.find(t => 
        t.id.toLowerCase() === searchCode.toLowerCase() || 
        t.serialNumber.toLowerCase() === searchCode.toLowerCase()
      );
      setTicketResult(found || null);
      setHasSearched(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans relative">
      {/* Header / Nav */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Wrench size={20} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ElectroFix
            </span>
          </div>
          <button 
            onClick={onGoToLogin}
            className="hidden md:block text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors px-4 py-2 rounded-lg hover:bg-blue-50"
          >
            Nhân viên đăng nhập
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute left-0 bottom-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Tra Cứu Trạng Thái Sửa Chữa</h1>
          <p className="text-slate-300 text-lg mb-10">
            Nhập mã phiếu sửa chữa (RMA) hoặc số Serial thiết bị để kiểm tra tiến độ xử lý nhanh chóng.
          </p>
          
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
            <input 
              type="text" 
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="VD: RMA-2024-001 hoặc SN-IP13..."
              className="w-full pl-6 pr-32 py-4 rounded-full text-slate-900 focus:ring-4 focus:ring-blue-500/50 outline-none shadow-xl"
            />
            <button 
              type="submit"
              disabled={loading || !searchCode}
              className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-medium transition-all h-[calc(100%-16px)] disabled:opacity-70"
            >
              {loading ? 'Đang tìm...' : 'Tra cứu'}
            </button>
          </form>
        </div>
      </div>

      {/* Result Section */}
      <div className="max-w-4xl mx-auto px-4 -mt-10 relative z-20 pb-20">
        {hasSearched && !ticketResult && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in border border-slate-100">
             <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">Không tìm thấy phiếu</h3>
             <p className="text-slate-500 mt-2">Vui lòng kiểm tra lại mã RMA hoặc số Serial và thử lại.</p>
          </div>
        )}

        {ticketResult && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-slide-up border border-slate-100">
            <div className="bg-blue-50 p-6 border-b border-blue-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
               <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-slate-800">#{ticketResult.id}</h2>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        ticketResult.status === TicketStatus.COMPLETED || ticketResult.status === TicketStatus.DELIVERED
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                        {getStatusLabel(ticketResult.status)}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm">Ngày tiếp nhận: {new Date(ticketResult.createdAt).toLocaleDateString('vi-VN')}</p>
               </div>
               
               <div className="text-right">
                   <p className="text-sm text-slate-500">Thiết bị</p>
                   <p className="font-bold text-slate-800 text-lg">{ticketResult.deviceModel}</p>
               </div>
            </div>

            <div className="p-8">
               {/* Progress Stepper */}
               <div className="mb-10">
                  <TicketProgress status={ticketResult.status} />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <CheckCircle size={18} className="text-blue-600"/> Thông tin chi tiết
                      </h4>
                      <div className="space-y-3 text-sm">
                          <div className="flex justify-between border-b border-slate-50 pb-2">
                             <span className="text-slate-500">Khách hàng</span>
                             <span className="font-medium">{maskName(ticketResult.customerName)}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-50 pb-2">
                             <span className="text-slate-500">Số Serial</span>
                             <span className="font-mono">{ticketResult.serialNumber}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-50 pb-2">
                             <span className="text-slate-500">Bảo hành</span>
                             <span className={`font-medium ${ticketResult.warrantyStatus === 'Active' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                 {ticketResult.warrantyStatus === 'Active' ? 'Còn hạn' : 'Hết hạn / Dịch vụ'}
                             </span>
                          </div>
                      </div>
                  </div>

                  <div>
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                          <Wrench size={18} className="text-blue-600"/> Tình trạng lỗi
                      </h4>
                      <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-700 leading-relaxed border border-slate-100">
                          {ticketResult.issueDescription}
                      </div>
                      
                      {ticketResult.status === TicketStatus.WAITING_PARTS && (
                          <div className="mt-4 bg-orange-50 text-orange-700 p-3 rounded-lg text-sm flex items-center gap-2">
                              <Clock size={16} />
                              Đang đợi linh kiện chính hãng về kho.
                          </div>
                      )}
                  </div>
               </div>
            </div>
            
            <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
                <p className="text-slate-500 text-sm mb-2">Cần hỗ trợ thêm?</p>
                <div className="flex justify-center gap-4">
                    <button className="flex items-center gap-2 text-slate-700 font-medium hover:text-blue-600 transition-colors">
                        <Phone size={18} /> 1900-xxxx
                    </button>
                    <button className="flex items-center gap-2 text-slate-700 font-medium hover:text-blue-600 transition-colors">
                        <ShieldCheck size={18} /> Chính sách bảo hành
                    </button>
                </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
          <p>© 2024 ElectroFix Warranty Center. All rights reserved.</p>
      </footer>

      {/* Quick Access Staff Login Button */}
      <button
        onClick={onGoToLogin}
        className="fixed bottom-6 right-6 bg-slate-800 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50 flex items-center justify-center gap-2 group border-2 border-slate-700 hover:border-blue-500"
        title="Dành cho nhân viên"
      >
        <UserCog size={24} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-medium whitespace-nowrap group-hover:pl-1">
          Nhân viên
        </span>
      </button>
    </div>
  );
};

// --- Helpers ---

const maskName = (name: string) => {
    const parts = name.split(' ');
    if (parts.length <= 1) return name;
    return parts[0] + ' ' + '*'.repeat(parts.slice(1).join(' ').length); 
}

const getStatusLabel = (status: TicketStatus) => {
  switch (status) {
    case TicketStatus.PENDING: return 'Chờ xử lý';
    case TicketStatus.DIAGNOSING: return 'Đang chẩn đoán';
    case TicketStatus.WAITING_PARTS: return 'Chờ linh kiện';
    case TicketStatus.REPAIRING: return 'Đang sửa chữa';
    case TicketStatus.COMPLETED: return 'Hoàn thành';
    case TicketStatus.DELIVERED: return 'Đã trả máy';
    case TicketStatus.CANCELLED: return 'Đã hủy';
    default: return status;
  }
};

const TicketProgress = ({ status }: { status: TicketStatus }) => {
    const steps = [
        { id: 'received', label: 'Tiếp nhận', activeStates: [TicketStatus.PENDING, TicketStatus.DIAGNOSING, TicketStatus.WAITING_PARTS, TicketStatus.REPAIRING, TicketStatus.COMPLETED, TicketStatus.DELIVERED] },
        { id: 'repairing', label: 'Sửa chữa', activeStates: [TicketStatus.REPAIRING, TicketStatus.WAITING_PARTS, TicketStatus.COMPLETED, TicketStatus.DELIVERED] },
        { id: 'completed', label: 'Hoàn tất', activeStates: [TicketStatus.COMPLETED, TicketStatus.DELIVERED] },
        { id: 'delivered', label: 'Đã trả', activeStates: [TicketStatus.DELIVERED] },
    ];

    return (
        <div className="flex items-center justify-between relative">
             {/* Connector Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10 -translate-y-1/2 rounded-full"></div>
            
            {steps.map((step, index) => {
                const isActive = step.activeStates.includes(status);
                const isCompleted = isActive && status !== step.activeStates[0]; // Simplified logic
                
                return (
                    <div key={step.id} className="flex flex-col items-center gap-2 bg-white px-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                            isActive 
                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200' 
                                : 'bg-white border-slate-300 text-slate-300'
                        }`}>
                            {isActive ? <CheckCircle size={16} /> : <div className="w-2 h-2 rounded-full bg-slate-300"></div>}
                        </div>
                        <span className={`text-xs font-medium ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                            {step.label}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

export default CustomerPortal;