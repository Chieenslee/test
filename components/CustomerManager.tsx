import React, { useState } from 'react';
import { Customer, Ticket, TicketStatus } from '../types';
import { Search, UserPlus, Phone, Mail, MapPin, History, X, Wrench, Calendar, DollarSign } from 'lucide-react';

interface CustomerManagerProps {
  customers: Customer[];
  tickets: Ticket[];
}

const CustomerManager: React.FC<CustomerManagerProps> = ({ customers, tickets }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCustomerTickets = (customer: Customer) => {
    return tickets.filter(t => 
      t.customerPhone === customer.phone || 
      t.customerEmail === customer.email || 
      t.customerName === customer.name
    );
  };

  return (
    <div className="p-8 animate-fade-in h-screen flex flex-col relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản Lý Khách Hàng</h2>
          <p className="text-slate-500">Danh sách khách hàng và lịch sử dịch vụ.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <UserPlus size={18} /> Thêm khách hàng
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên, số điện thoại hoặc email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col">
        <div className="overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase sticky top-0">
              <tr>
                <th className="px-6 py-4">Khách hàng</th>
                <th className="px-6 py-4">Liên hệ</th>
                <th className="px-6 py-4">Địa chỉ</th>
                <th className="px-6 py-4 text-right">Tổng chi tiêu</th>
                <th className="px-6 py-4 text-center">Ngày tham gia</th>
                <th className="px-6 py-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{cust.name}</div>
                    <div className="text-xs text-slate-500">ID: {cust.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <Phone size={14} /> {cust.phone}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Mail size={14} /> {cust.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                       <MapPin size={14} /> {cust.address}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-800">
                    ${cust.totalSpent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center text-slate-600">
                    {cust.joinDate}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => setSelectedCustomer(cust)}
                      className="text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors flex items-center justify-center mx-auto" 
                      title="Xem lịch sử"
                    >
                      <History size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCustomers.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              Không tìm thấy khách hàng nào.
            </div>
          )}
        </div>
      </div>

      {/* Customer History Modal */}
      {selectedCustomer && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Lịch sử dịch vụ</h3>
                <p className="text-slate-500 text-sm">Khách hàng: <span className="font-medium text-slate-700">{selectedCustomer.name}</span></p>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                 <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3">
                    <div className="bg-blue-200 p-2 rounded-full text-blue-700"><Wrench size={20}/></div>
                    <div>
                      <p className="text-xs text-slate-500">Tổng số lần sửa</p>
                      <p className="text-lg font-bold text-slate-800">{getCustomerTickets(selectedCustomer).length}</p>
                    </div>
                 </div>
                 <div className="bg-emerald-50 p-4 rounded-lg flex items-center gap-3">
                    <div className="bg-emerald-200 p-2 rounded-full text-emerald-700"><DollarSign size={20}/></div>
                    <div>
                      <p className="text-xs text-slate-500">Tổng tiền tích lũy</p>
                      <p className="text-lg font-bold text-slate-800">${selectedCustomer.totalSpent}</p>
                    </div>
                 </div>
                 <div className="bg-purple-50 p-4 rounded-lg flex items-center gap-3">
                    <div className="bg-purple-200 p-2 rounded-full text-purple-700"><Calendar size={20}/></div>
                    <div>
                      <p className="text-xs text-slate-500">Tham gia từ</p>
                      <p className="text-lg font-bold text-slate-800">{selectedCustomer.joinDate}</p>
                    </div>
                 </div>
              </div>

              <h4 className="font-bold text-slate-700 mb-3">Danh sách phiếu sửa chữa</h4>
              {getCustomerTickets(selectedCustomer).length > 0 ? (
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                         <th className="px-4 py-3 text-left">Mã Phiếu</th>
                         <th className="px-4 py-3 text-left">Ngày tạo</th>
                         <th className="px-4 py-3 text-left">Thiết bị</th>
                         <th className="px-4 py-3 text-left">Vấn đề</th>
                         <th className="px-4 py-3 text-center">Trạng thái</th>
                         <th className="px-4 py-3 text-right">Chi phí</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {getCustomerTickets(selectedCustomer).map(ticket => (
                         <tr key={ticket.id} className="hover:bg-slate-50">
                           <td className="px-4 py-3 font-mono text-blue-600">{ticket.id}</td>
                           <td className="px-4 py-3 text-slate-600">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                           <td className="px-4 py-3 font-medium text-slate-800">{ticket.deviceModel}</td>
                           <td className="px-4 py-3 text-slate-600 max-w-xs truncate" title={ticket.issueDescription}>{ticket.issueDescription}</td>
                           <td className="px-4 py-3 text-center">
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                ticket.status === TicketStatus.COMPLETED ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                              }`}>
                                {ticket.status}
                              </span>
                           </td>
                           <td className="px-4 py-3 text-right font-bold text-slate-700">${ticket.totalCost}</td>
                         </tr>
                       ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  Chưa có lịch sử sửa chữa nào.
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-end">
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-100"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManager;