import React, { useState, useEffect } from 'react';
import { Ticket, Part, TicketStatus } from '../types';
import { MockBackend } from '../services/mockData';
import { GeminiService } from '../services/geminiService';
import { Plus, Filter, Cpu, Wrench, MessageSquare, Save, X, ChevronRight, User, AlertCircle, Sparkles } from 'lucide-react';

interface TicketManagerProps {
  tickets: Ticket[];
  parts: Part[];
  refreshData: () => void;
}

const TicketManager: React.FC<TicketManagerProps> = ({ tickets, parts, refreshData }) => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredTickets = filterStatus === 'All' 
    ? tickets 
    : tickets.filter(t => t.status === filterStatus);

  const handleCreateTicket = (newTicket: Ticket) => {
     MockBackend.saveTicket(newTicket);
     refreshData();
     setShowCreateModal(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Ticket List Panel */}
      <div className={`w-full md:w-1/3 border-r border-slate-200 bg-white flex flex-col ${selectedTicket ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">Phiếu Sửa Chữa</h2>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['All', ...Object.values(TicketStatus)].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  filterStatus === status 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status === 'All' ? 'Tất cả' : getStatusLabel(status as TicketStatus)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredTickets.map(ticket => (
            <div 
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${selectedTicket?.id === ticket.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-mono text-xs text-slate-400">{ticket.id}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(ticket.status)}`}>
                  {getStatusLabel(ticket.status)}
                </span>
              </div>
              <h3 className="font-semibold text-slate-800 text-sm">{ticket.deviceModel}</h3>
              <p className="text-slate-500 text-xs mt-1 truncate">{ticket.issueDescription}</p>
              <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                <User size={12} />
                <span>{ticket.customerName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ticket Detail Panel */}
      <div className={`w-full md:w-2/3 flex flex-col ${!selectedTicket ? 'hidden md:flex' : 'flex'}`}>
        {selectedTicket ? (
          <TicketDetailView 
            ticket={selectedTicket} 
            parts={parts}
            onClose={() => setSelectedTicket(null)}
            onUpdate={(updated) => {
              MockBackend.saveTicket(updated);
              refreshData();
              setSelectedTicket(updated);
            }}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 flex-col gap-4">
            <Wrench size={48} className="opacity-20" />
            <p>Chọn một phiếu để xem chi tiết</p>
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateTicketModal 
          onClose={() => setShowCreateModal(false)} 
          onSubmit={handleCreateTicket} 
        />
      )}
    </div>
  );
};

// --- Sub-Components ---

const getStatusColor = (status: TicketStatus) => {
  switch (status) {
    case TicketStatus.COMPLETED: return 'bg-emerald-100 text-emerald-700';
    case TicketStatus.PENDING: return 'bg-yellow-100 text-yellow-700';
    case TicketStatus.REPAIRING: return 'bg-blue-100 text-blue-700';
    case TicketStatus.WAITING_PARTS: return 'bg-orange-100 text-orange-700';
    default: return 'bg-slate-100 text-slate-700';
  }
};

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

const TicketDetailView = ({ ticket, parts, onClose, onUpdate }: { 
  ticket: Ticket, 
  parts: Part[], 
  onClose: () => void,
  onUpdate: (t: Ticket) => void 
}) => {
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [isNotifying, setIsNotifying] = useState(false);
  const [selectedPartId, setSelectedPartId] = useState('');
  const [laborCostInput, setLaborCostInput] = useState(ticket.laborCost.toString());

  const handleDiagnosis = async () => {
    setIsDiagnosing(true);
    const diagnosis = await GeminiService.diagnoseIssue(ticket.deviceModel, ticket.issueDescription);
    onUpdate({ ...ticket, aiDiagnosis: diagnosis, status: TicketStatus.DIAGNOSING });
    setIsDiagnosing(false);
  };

  const handleNotify = async () => {
    setIsNotifying(true);
    const message = await GeminiService.draftNotification(ticket);
    alert(`Đã gửi thông báo đến ${ticket.customerPhone}:\n\n${message}`);
    setIsNotifying(false);
  };

  const handleAddPart = () => {
    const part = parts.find(p => p.id === selectedPartId);
    if (!part) return;

    if (part.stock <= 0) {
      alert("Linh kiện đã hết hàng!");
      return;
    }

    MockBackend.consumePart(part.id, 1); // Deduct inventory
    
    // Logic: If warranty is active, parts might be free for customer, but cost is tracked internally.
    // Here we track billing cost. 
    // Assuming if warranty active -> Price to customer is 0, else Price is Part Price.
    const priceToCustomer = ticket.warrantyStatus === 'Active' ? 0 : part.price;

    const newUsedPart = {
      partId: part.id,
      name: part.name,
      quantity: 1,
      priceAtTime: priceToCustomer
    };

    const updatedUsedParts = [...ticket.usedParts, newUsedPart];
    const newTotal = updatedUsedParts.reduce((sum, p) => sum + p.priceAtTime, 0) + ticket.laborCost;

    onUpdate({
      ...ticket,
      usedParts: updatedUsedParts,
      totalCost: newTotal
    });
    setSelectedPartId('');
  };

  const handleStatusChange = (newStatus: TicketStatus) => {
    onUpdate({ ...ticket, status: newStatus });
  };
  
  const updateLabor = () => {
      const labor = parseFloat(laborCostInput) || 0;
      const partsCost = ticket.usedParts.reduce((sum, p) => sum + p.priceAtTime, 0);
      onUpdate({ ...ticket, laborCost: labor, totalCost: partsCost + labor });
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white animate-fade-in">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 flex justify-between items-start">
        <div>
          <button onClick={onClose} className="md:hidden text-slate-500 mb-2 flex items-center gap-1">
             <ChevronRight className="rotate-180" size={16}/> Quay lại
          </button>
          <div className="flex items-center gap-3">
             <h1 className="text-2xl font-bold text-slate-800">#{ticket.id}</h1>
             <span className={`px-2 py-0.5 rounded text-xs font-bold ${ticket.warrantyStatus === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                Bảo hành: {ticket.warrantyStatus === 'Active' ? 'Có' : 'Không'}
             </span>
          </div>
          <p className="text-slate-500 text-sm mt-1">{ticket.deviceModel} - {ticket.customerName}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <select 
             value={ticket.status} 
             onChange={(e) => handleStatusChange(e.target.value as TicketStatus)}
             className="bg-slate-100 border-none rounded-lg text-sm font-medium text-slate-700 py-2 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
           >
             {Object.values(TicketStatus).map(s => <option key={s} value={s}>{getStatusLabel(s)}</option>)}
           </select>
           <button 
             onClick={handleNotify} 
             disabled={isNotifying}
             className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
           >
             <MessageSquare size={16} />
             {isNotifying ? 'Đang soạn tin...' : 'Thông báo khách'}
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Issue & AI Diagnosis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-2">Vấn đề của khách</h3>
            <p className="text-slate-600 text-sm">{ticket.issueDescription}</p>
            <div className="mt-4 text-xs text-slate-400">
               <p>SN: {ticket.serialNumber}</p>
               <p>Ngày mua: {new Date(ticket.purchaseDate).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 relative overflow-hidden">
             <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-indigo-900 flex items-center gap-2">
                   <Sparkles size={16} /> Chẩn đoán AI
                </h3>
                {!ticket.aiDiagnosis && (
                    <button 
                      onClick={handleDiagnosis} 
                      disabled={isDiagnosing}
                      className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 transition-all disabled:opacity-50"
                    >
                      {isDiagnosing ? 'Đang phân tích...' : 'Chạy chẩn đoán'}
                    </button>
                )}
             </div>
             <div className="text-sm text-indigo-800 whitespace-pre-line">
                {ticket.aiDiagnosis || "Nhấn 'Chạy chẩn đoán' để nhận gợi ý từ AI dựa trên mô tả lỗi."}
             </div>
          </div>
        </div>

        {/* Parts & Billing */}
        <div className="border rounded-xl overflow-hidden border-slate-200">
          <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-semibold text-slate-700">Linh kiện & Chi phí</h3>
          </div>
          <div className="p-6">
            <div className="mb-6 flex gap-2">
               <select 
                 className="flex-1 border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500"
                 value={selectedPartId}
                 onChange={(e) => setSelectedPartId(e.target.value)}
               >
                 <option value="">Chọn linh kiện thêm...</option>
                 {parts.map(p => (
                   <option key={p.id} value={p.id} disabled={p.stock === 0}>
                     {p.name} (${p.price}) - Kho: {p.stock}
                   </option>
                 ))}
               </select>
               <button 
                 onClick={handleAddPart}
                 disabled={!selectedPartId}
                 className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
               >
                 Thêm
               </button>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-2 text-left">Hạng mục</th>
                  <th className="px-4 py-2 text-right">SL</th>
                  <th className="px-4 py-2 text-right">Giá</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ticket.usedParts.map((part, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-slate-700">{part.name}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{part.quantity}</td>
                    <td className="px-4 py-3 text-right text-slate-800 font-medium">${part.priceAtTime}</td>
                  </tr>
                ))}
                <tr>
                   <td className="px-4 py-3 text-slate-700 font-medium">Phí nhân công</td>
                   <td className="px-4 py-3 text-right text-slate-600">-</td>
                   <td className="px-4 py-3 text-right">
                      <input 
                        type="number" 
                        value={laborCostInput}
                        onChange={(e) => setLaborCostInput(e.target.value)}
                        onBlur={updateLabor}
                        className="w-20 text-right border border-slate-300 rounded px-1 py-0.5 text-sm"
                      />
                   </td>
                </tr>
              </tbody>
              <tfoot className="border-t border-slate-200">
                <tr>
                  <td colSpan={2} className="px-4 py-4 text-right font-bold text-slate-700">Tổng cộng</td>
                  <td className="px-4 py-4 text-right font-bold text-blue-600 text-lg">${ticket.totalCost}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple Modal for Creation
const CreateTicketModal = ({ onClose, onSubmit }: { onClose: () => void, onSubmit: (t: Ticket) => void }) => {
    // Form state (simplified for demo)
    const [formData, setFormData] = useState({
        customerName: '',
        deviceModel: '',
        serialNumber: '',
        issueDescription: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const warrantyCheck = MockBackend.checkWarranty(formData.serialNumber);
        
        const newTicket: Ticket = {
            id: MockBackend.generateId(),
            ...formData,
            customerPhone: '090-000-0000', // Mock
            customerEmail: 'khachhang@example.com', // Mock
            status: TicketStatus.PENDING,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            warrantyStatus: warrantyCheck.status,
            purchaseDate: warrantyCheck.purchaseDate,
            technicianNotes: '',
            usedParts: [],
            laborCost: 0,
            totalCost: 0
        };
        onSubmit(newTicket);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Tạo Phiếu Sửa Chữa Mới</h2>
                    <button onClick={onClose}><X size={24} className="text-slate-400" /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tên khách hàng</label>
                        <input required className="w-full border rounded-lg px-3 py-2" value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tên thiết bị</label>
                        <input required className="w-full border rounded-lg px-3 py-2" value={formData.deviceModel} onChange={e => setFormData({...formData, deviceModel: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Số Serial</label>
                        <input required className="w-full border rounded-lg px-3 py-2" value={formData.serialNumber} onChange={e => setFormData({...formData, serialNumber: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mô tả lỗi</label>
                        <textarea required className="w-full border rounded-lg px-3 py-2" rows={3} value={formData.issueDescription} onChange={e => setFormData({...formData, issueDescription: e.target.value})} />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold mt-2">Tạo Phiếu</button>
                </form>
            </div>
        </div>
    );
};

export default TicketManager;