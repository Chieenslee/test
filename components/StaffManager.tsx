import React from 'react';
import { Staff } from '../types';
import { UserCog, Award, Briefcase, Mail } from 'lucide-react';

interface StaffManagerProps {
  staffList: Staff[];
}

const StaffManager: React.FC<StaffManagerProps> = ({ staffList }) => {
  return (
    <div className="p-8 animate-fade-in">
       <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản Lý Nhân Sự</h2>
          <p className="text-slate-500">Danh sách kỹ thuật viên và nhân viên hỗ trợ.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staffList.map((s) => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
              <UserCog size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{s.name}</h3>
            <p className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-1">{s.role}</p>
            
            <div className="w-full mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2">
                <span className="flex items-center gap-2"><Briefcase size={16}/> Trạng thái</span>
                <span className={`font-medium ${s.status === 'Active' ? 'text-emerald-600' : 'text-orange-600'}`}>{s.status}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2">
                <span className="flex items-center gap-2"><Award size={16}/> Đã hoàn thành</span>
                <span className="font-bold text-slate-800">{s.completedTickets} phiếu</span>
              </div>
               <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="flex items-center gap-2"><Mail size={16}/> Email</span>
                <span className="text-xs truncate max-w-[120px]">{s.email}</span>
              </div>
            </div>

            <button className="w-full mt-6 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Xem hồ sơ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffManager;
