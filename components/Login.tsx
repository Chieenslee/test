import React, { useState } from 'react';
import { Lock, User, ArrowRight, AlertCircle, Info } from 'lucide-react';
import { AuthService } from '../services/auth';
import { Staff } from '../types';

interface LoginProps {
  onLoginSuccess: (user: Staff) => void;
  onBackToPortal: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onBackToPortal }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await AuthService.login(email, password);
      if (user) {
        onLoginSuccess(user);
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng.');
      }
    } catch (err) {
      setError('Đã xảy ra lỗi hệ thống');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="p-8 bg-blue-600 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold">Đăng nhập hệ thống</h2>
          <p className="text-blue-100 mt-2">Dành cho Quản lý và Kỹ thuật viên</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tài khoản</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={20} />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Nhập tên đăng nhập"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Nhập mật khẩu"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? 'Đang xác thực...' : 'Đăng Nhập'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>

          {/* Demo Credentials Info Box */}
          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-4">
             <div className="flex items-center gap-2 text-slate-800 font-bold mb-2 text-sm">
                <Info size={16} className="text-blue-600"/>
                <span>Thông tin đăng nhập (Demo):</span>
             </div>
             <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                   <span>Quản lý (Manager):</span>
                   <code className="bg-slate-200 px-2 py-0.5 rounded text-slate-800 font-mono">admin / admin</code>
                </div>
                <div className="flex justify-between items-center">
                   <span>Kỹ thuật (Technician):</span>
                   <code className="bg-slate-200 px-2 py-0.5 rounded text-slate-800 font-mono">tech / tech</code>
                </div>
             </div>
          </div>

          <div className="mt-6 text-center border-t border-slate-100 pt-6">
            <button 
              onClick={onBackToPortal}
              className="text-slate-500 hover:text-slate-800 text-sm font-medium"
            >
              &larr; Quay lại trang tra cứu khách hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;