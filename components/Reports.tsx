import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const Reports: React.FC = () => {
  // Mock data for charts
  const monthlyData = [
    { name: 'Tháng 1', revenue: 4000, tickets: 24 },
    { name: 'Tháng 2', revenue: 3000, tickets: 18 },
    { name: 'Tháng 3', revenue: 2000, tickets: 12 },
    { name: 'Tháng 4', revenue: 2780, tickets: 20 },
    { name: 'Tháng 5', revenue: 1890, tickets: 15 },
    { name: 'Tháng 6', revenue: 2390, tickets: 19 },
    { name: 'Tháng 7', revenue: 3490, tickets: 25 },
  ];

  return (
    <div className="p-8 animate-fade-in">
       <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Báo Cáo & Thống Kê</h2>
          <p className="text-slate-500">Phân tích hiệu suất kinh doanh và kỹ thuật.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-sm text-slate-500 mb-1">Doanh thu tháng này</div>
                <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    $3,490 <span className="text-xs text-emerald-500 flex items-center bg-emerald-50 px-2 py-0.5 rounded"><TrendingUp size={12}/> +12%</span>
                </div>
            </div>
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-sm text-slate-500 mb-1">Số lượng sửa chữa</div>
                <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    25 <span className="text-xs text-emerald-500 flex items-center bg-emerald-50 px-2 py-0.5 rounded"><TrendingUp size={12}/> +5%</span>
                </div>
            </div>
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-sm text-slate-500 mb-1">Chi phí vật tư</div>
                <div className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    $1,200 <span className="text-xs text-red-500 flex items-center bg-red-50 px-2 py-0.5 rounded"><TrendingDown size={12}/> +2%</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6">Biểu đồ Doanh thu</h3>
                <div className="w-full h-80 min-h-[320px]" style={{ width: '100%', height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Doanh thu ($)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6">Hiệu suất Sửa chữa</h3>
                <div className="w-full h-80 min-h-[320px]" style={{ width: '100%', height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="tickets" stroke="#10b981" strokeWidth={2} name="Số phiếu" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Reports;