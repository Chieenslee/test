import React, { useState } from 'react';
import { Search, ShieldCheck, ShieldAlert, Calendar, Smartphone } from 'lucide-react';
import { MockBackend } from '../services/mockData';
import { WarrantyResult } from '../types';

const WarrantyCheck: React.FC = () => {
  const [sn, setSn] = useState('');
  const [result, setResult] = useState<WarrantyResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sn.trim()) return;
    
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const data = MockBackend.checkWarranty(sn);
      setResult(data);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto p-8 animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">Tra Cứu Bảo Hành</h2>
        <p className="text-slate-500 mt-2">Nhập Số Serial (SN) của thiết bị để kiểm tra thời hạn bảo hành.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-8 bg-slate-50 border-b border-slate-100">
          <form onSubmit={handleCheck} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={sn}
                onChange={(e) => setSn(e.target.value)}
                placeholder="Nhập số Serial (ví dụ: SN-MBA-8888)"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !sn}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Đang kiểm tra...' : 'Kiểm tra ngay'}
            </button>
          </form>
        </div>

        {result && (
          <div className="p-8 animate-slide-up">
            <div className={`flex items-start gap-6 p-6 rounded-xl border ${result.status === 'Active' ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
              <div className={`p-4 rounded-full ${result.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                {result.status === 'Active' ? <ShieldCheck size={40} /> : <ShieldAlert size={40} />}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-xl font-bold ${result.status === 'Active' ? 'text-emerald-800' : 'text-red-800'}`}>
                      {result.status === 'Active' ? 'Còn Bảo Hành' : 'Hết Bảo Hành'}
                    </h3>
                    <p className="text-slate-600 mt-1">Số Serial: <span className="font-mono font-medium">{sn}</span></p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${result.status === 'Active' ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'}`}>
                    {result.status === 'Active' ? 'ACTIVE' : 'EXPIRED'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3 text-slate-700">
                    <Smartphone className="text-slate-400" size={18} />
                    <span>Thiết bị: <strong>{result.productName}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <Calendar className="text-slate-400" size={18} />
                    <span>Ngày mua: <strong>{result.purchaseDate}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <Calendar className="text-slate-400" size={18} />
                    <span>Hết hạn ngày: <strong>{result.expiryDate}</strong></span>
                  </div>
                </div>

                {result.status === 'Expired' && (
                    <div className="mt-6 text-sm text-red-600 bg-red-100/50 p-3 rounded-lg">
                        <strong>Lưu ý:</strong> Việc sửa chữa thiết bị này sẽ tính phí (Linh kiện + Nhân công).
                    </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WarrantyCheck;