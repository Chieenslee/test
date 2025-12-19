import React from 'react';
import { Invoice } from '../types';
import { FileText, Download, Filter, CheckCircle, Clock, XCircle } from 'lucide-react';

interface InvoiceManagerProps {
  invoices: Invoice[];
}

const InvoiceManager: React.FC<InvoiceManagerProps> = ({ invoices }) => {
  return (
    <div className="p-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Hóa Đơn & Thanh Toán</h2>
          <p className="text-slate-500">Theo dõi doanh thu và trạng thái thanh toán.</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50">
                <Filter size={18} /> Lọc
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                <Download size={18} /> Xuất báo cáo
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-semibold uppercase">
            <tr>
              <th className="px-6 py-4">Mã HĐ</th>
              <th className="px-6 py-4">Mã Phiếu (RMA)</th>
              <th className="px-6 py-4">Khách hàng</th>
              <th className="px-6 py-4">Ngày tạo</th>
              <th className="px-6 py-4">Phương thức</th>
              <th className="px-6 py-4 text-center">Trạng thái</th>
              <th className="px-6 py-4 text-right">Tổng tiền</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono font-medium text-blue-600">
                  {inv.id}
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">
                  {inv.ticketId}
                </td>
                <td className="px-6 py-4 font-medium text-slate-900">
                  {inv.customerName}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {inv.date}
                </td>
                 <td className="px-6 py-4 text-slate-600">
                  {inv.paymentMethod}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' :
                    inv.status === 'Unpaid' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {inv.status === 'Paid' && <CheckCircle size={12} />}
                    {inv.status === 'Unpaid' && <Clock size={12} />}
                    {inv.status === 'Refunded' && <XCircle size={12} />}
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-slate-800">
                  ${inv.totalAmount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceManager;
