import React, { useMemo } from 'react';
import { Ticket, Part, TicketStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, ClipboardList, CheckCircle, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  tickets: Ticket[];
  parts: Part[];
}

const Dashboard: React.FC<DashboardProps> = ({ tickets, parts }) => {
  const stats = useMemo(() => {
    return {
      total: tickets.length,
      pending: tickets.filter(t => t.status !== TicketStatus.COMPLETED && t.status !== TicketStatus.DELIVERED && t.status !== TicketStatus.CANCELLED).length,
      completed: tickets.filter(t => t.status === TicketStatus.COMPLETED || t.status === TicketStatus.DELIVERED).length,
      revenue: tickets.reduce((sum, t) => sum + t.totalCost, 0),
      lowStock: parts.filter(p => p.stock < 5).length
    };
  }, [tickets, parts]);

  const statusData = useMemo(() => {
    const counts = tickets.reduce((acc, t) => {
      acc[t.status] = (acc[t.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [tickets]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Đang sửa chữa" 
          value={stats.pending} 
          icon={ClipboardList} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Tổng doanh thu" 
          value={`$${stats.revenue.toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Đã hoàn thành" 
          value={stats.completed} 
          icon={CheckCircle} 
          color="bg-purple-500" 
        />
        <StatCard 
          title="Sắp hết hàng" 
          value={stats.lowStock} 
          icon={AlertTriangle} 
          color="bg-orange-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Phân bố trạng thái phiếu</h3>
          <div className="flex-1 min-h-[300px]" style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
             {statusData.map((entry, index) => (
               <div key={entry.name} className="flex items-center text-xs text-slate-600">
                 <span className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                 {entry.name} ({entry.value})
               </div>
             ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Xu hướng doanh thu (Mẫu)</h3>
          <div className="flex-1 min-h-[300px]" style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                    { name: 'T2', revenue: 400 },
                    { name: 'T3', revenue: 300 },
                    { name: 'T4', revenue: 600 },
                    { name: 'T5', revenue: 200 },
                    { name: 'T6', revenue: 900 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
    <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
  </div>
);

export default Dashboard;