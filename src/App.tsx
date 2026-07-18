import React, { useState, useEffect } from 'react';
import { Registration } from './types';
import { initialRegistrations } from './mockData';
import SchoolClock from './components/SchoolClock';
import FormSection from './components/FormSection';
import DirectorySection from './components/DirectorySection';
import AdminSection from './components/AdminSection';
import OrganizingCommittee from './components/OrganizingCommittee';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Users, ShieldAlert, GraduationCap, Calendar, Sparkles, MapPin, Award, Heart, Lock
} from 'lucide-react';

export default function App() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [activeTab, setActiveTab] = useState<'form' | 'directory' | 'committee' | 'admin'>('form');
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Initialize and load registrations from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('school_registrations');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Registration[];
        // Filter out legacy mock members (with ids reg-1 to reg-8)
        const filtered = parsed.filter(r => !/^reg-[1-8]$/.test(r.id));
        setRegistrations(filtered);
        localStorage.setItem('school_registrations', JSON.stringify(filtered));
      } catch (e) {
        setRegistrations(initialRegistrations);
      }
    } else {
      localStorage.setItem('school_registrations', JSON.stringify(initialRegistrations));
      setRegistrations(initialRegistrations);
    }
  }, []);

  // Sync state to local storage on changes
  const saveToStorage = (updated: Registration[]) => {
    localStorage.setItem('school_registrations', JSON.stringify(updated));
    setRegistrations(updated);
  };

  // Add Registration
  const handleAddRegistration = (newReg: Omit<Registration, 'id' | 'createdAt'>) => {
    const regWithId: Registration = {
      ...newReg,
      id: `reg-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    const updated = [regWithId, ...registrations];
    saveToStorage(updated);
  };

  // Delete Registration (Admin only)
  const handleDeleteRegistration = (id: string) => {
    const updated = registrations.filter(r => r.id !== id);
    saveToStorage(updated);
  };

  // Update Registration (Admin only)
  const handleUpdateRegistration = (updatedReg: Registration) => {
    const updated = registrations.map(r => r.id === updatedReg.id ? updatedReg : r);
    saveToStorage(updated);
  };

  // Reset / Clear all registrations
  const handleResetToMock = () => {
    if (confirm('Bạn có chắc muốn xóa toàn bộ danh sách đăng ký hiện tại? Thao tác này không thể hoàn tác.')) {
      saveToStorage(initialRegistrations);
    }
  };

  // Countdown timer calculation to the 50th Anniversary: Nov 28, 2026
  useEffect(() => {
    const anniversaryDate = new Date('2026-11-28T07:30:00+07:00'); // Nov 28, 2026

    const updateCountdown = () => {
      const now = new Date();
      const diff = anniversaryDate.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-red-100 selection:text-red-950">
      
      {/* High Density Header Section */}
      <header className="bg-red-700 text-white px-6 py-5 shadow-md flex-none border-b border-yellow-500">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl font-black tracking-wider leading-tight text-yellow-400 uppercase">
            TRƯỜNG THPT HÀM THUẬN BẮC
          </h1>
          <p className="text-xs sm:text-sm font-bold mt-2 text-white opacity-95 uppercase tracking-wider leading-relaxed">
            Chào mừng quý Thầy Cô & Cựu Học Sinh hướng về Lễ kỷ niệm 50 năm thành lập (1976 - 2026)
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: School Profile Card, Real-time Clock and Countdown */}
        <div className="lg:col-span-4 space-y-5 flex flex-col justify-start">
          
          {/* School Analog Clock & Information (Merged into a single unified card) */}
          <SchoolClock />

          {/* Golden Anniversary Celebration Countdown */}
          <div className="bg-white rounded-xl p-5 shadow border border-slate-200 text-center">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-3">
              Đếm ngược Lễ hội Kỷ niệm 50 năm
            </h3>
            <div className="grid grid-cols-4 gap-2">
              <div className="bg-slate-50 border border-slate-200 rounded p-2">
                <span className="block text-xl font-black text-red-700 font-mono">{countdown.days}</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">Ngày</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2">
                <span className="block text-xl font-black text-red-700 font-mono">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">Giờ</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2">
                <span className="block text-xl font-black text-red-700 font-mono">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">Phút</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded p-2">
                <span className="block text-xl font-black text-red-700 font-mono">{String(countdown.seconds).padStart(2, '0')}</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">Giây</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 font-medium mt-3.5 italic">
              Thời gian dự kiến: Ngày 28 tháng 11 năm 2026
            </p>
          </div>

        </div>

        {/* Right Column: Dynamic Form/Directory/Admin Panel */}
        <div className="lg:col-span-8 flex flex-col space-y-5">
          
          {/* Tabs Navigation */}
          <div className="bg-white p-1 rounded-lg shadow border border-slate-200 flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('form')}
              className={`flex-1 min-w-[80px] py-2.5 px-2 sm:px-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider ${
                activeTab === 'form'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>ĐĂNG KÝ</span>
            </button>
            <button
              onClick={() => setActiveTab('directory')}
              className={`flex-1 min-w-[85px] py-2.5 px-2 sm:px-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider ${
                activeTab === 'directory'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Thành viên</span>
            </button>
            <button
              onClick={() => setActiveTab('committee')}
              className={`flex-1 min-w-[100px] py-2.5 px-2 sm:px-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider ${
                activeTab === 'committee'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Award className="w-4 h-4 shrink-0 text-amber-500" />
              <span>Ban tổ chức</span>
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex-1 min-w-[80px] py-2.5 px-2 sm:px-3 rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider ${
                activeTab === 'admin'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Lock className="w-4 h-4 shrink-0 text-slate-400" />
              <span>Quản trị</span>
            </button>
          </div>

          {/* Active Section with fade-in animation */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {activeTab === 'form' && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <FormSection onAddRegistration={handleAddRegistration} />
                </motion.div>
              )}

              {activeTab === 'directory' && (
                <motion.div
                  key="directory"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <DirectorySection registrations={registrations} />
                </motion.div>
              )}

              {activeTab === 'committee' && (
                <motion.div
                  key="committee"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <OrganizingCommittee />
                </motion.div>
              )}

              {activeTab === 'admin' && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <AdminSection 
                    registrations={registrations} 
                    onDeleteRegistration={handleDeleteRegistration}
                    onUpdateRegistration={handleUpdateRegistration}
                    onResetToMock={handleResetToMock}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-2">
          <p className="font-bold text-slate-300">
            Copyright © 2026 - Tiểu Ban Liên lạc - Trường THPT Hàm Thuận Bắc
          </p>
          <p className="text-slate-500">
            Địa chỉ: 437 Đường 8/4, thôn Ma Lâm, xã Hàm Thuận, tỉnh Lâm Đồng
          </p>
          <p className="max-w-xl mx-auto leading-relaxed text-slate-500">
            Ứng dụng kết nối, thu thập phiếu đăng ký chuẩn bị cho công tác tổ chức lễ kỷ niệm vàng 50 năm truyền thống trường học thân yêu (1976 - 2026).
          </p>
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-600 pt-1">
            <span>Thiết kế chân thành với</span>
            <Heart className="w-3 h-3 text-red-600 fill-red-600" />
            <span>cho ngày hội trường Hàm Thuận Bắc</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
