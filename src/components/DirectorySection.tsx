import React, { useState } from 'react';
import { Registration } from '../types';
import { Search, SlidersHorizontal, Users, GraduationCap, CheckCircle, HelpCircle, XCircle, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface DirectorySectionProps {
  registrations: Registration[];
}

export default function DirectorySection({ registrations }: DirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<'all' | 'teacher' | 'student'>('all');
  const [selectedAttendance, setSelectedAttendance] = useState<'all' | 'yes' | 'maybe' | 'no'>('all');

  // Filter logic
  const filteredRegistrations = registrations.filter((reg) => {
    const matchesSearch = reg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          reg.yearsOfWorkOrStudy.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (reg.currentJob && reg.currentJob.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesRole = selectedRole === 'all' || reg.role === selectedRole;
    const matchesAttendance = selectedAttendance === 'all' || reg.attendance === selectedAttendance;

    return matchesSearch && matchesRole && matchesAttendance;
  });

  // Export to Excel-compatible CSV with UTF-8 BOM
  const handleExportPublicCSV = () => {
    if (filteredRegistrations.length === 0) {
      alert('Không có dữ liệu thành viên để xuất!');
      return;
    }

    const headers = [
      'STT',
      'Họ và tên',
      'Đối tượng',
      'Niên khóa / Thời gian công tác',
      'Nghề nghiệp / Đơn vị',
      'Địa chỉ hiện tại',
      'Số điện thoại (Zalo)',
      'Email',
      'Tham dự trực tiếp',
      'Đồng hành hỗ trợ BTC'
    ];

    const rows = filteredRegistrations.map((r, idx) => [
      String(idx + 1),
      r.fullName,
      r.role === 'teacher' ? 'Cựu Giáo viên/CB-NV' : 'Cựu Học sinh',
      r.yearsOfWorkOrStudy,
      r.currentJob || '',
      r.currentAddress || '',
      r.phoneNumber || '',
      r.email || '',
      r.attendance === 'yes' ? 'Chắc chắn tham dự' : r.attendance === 'maybe' ? 'Có thể tham dự' : 'Không thể tham dự',
      r.supportOptions.length > 0 ? 'Có đồng hành hỗ trợ' : 'Không đăng ký hỗ trợ'
    ]);

    const csvContent = "\uFEFF" + [
      headers.join(','), 
      ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Danh_sach_cuu_thanh_vien_THPT_Ham_Thuan_Bac_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="directory-container" className="space-y-4">
      <div className="bg-white rounded-lg p-5 shadow border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 uppercase tracking-wide">
              <Users className="w-5 h-5 text-red-700" />
              Danh Sách Đã Đăng Ký
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Hiển thị danh sách cựu thành viên đã đăng ký kết nối (Thông tin cá nhân nhạy cảm như số điện thoại, địa chỉ đã ẩn).
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExportPublicCSV}
              className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-3 py-1.5 rounded text-xs font-bold border border-emerald-700 flex items-center gap-1.5 transition-all shadow-sm uppercase tracking-wide"
            >
              <Download className="w-3.5 h-3.5" />
              Xuất Excel (CSV)
            </button>
            <div className="bg-yellow-400 text-red-950 px-3 py-1.5 rounded text-xs font-bold border border-yellow-500 uppercase tracking-wide">
              Tổng cộng: {registrations.length} thành viên
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 bg-slate-50 p-3 rounded border border-slate-200">
          {/* Search */}
          <div className="relative col-span-1 sm:col-span-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên, niên khóa, nghề nghiệp..."
              className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 text-xs transition"
            />
          </div>

          {/* Role Filter */}
          <div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as any)}
              className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 text-xs transition cursor-pointer"
            >
              <option value="all">Tất cả đối tượng</option>
              <option value="teacher">Cựu Giáo viên / CB-NV</option>
              <option value="student">Cựu Học sinh</option>
            </select>
          </div>

          {/* Attendance Filter */}
          <div>
            <select
              value={selectedAttendance}
              onChange={(e) => setSelectedAttendance(e.target.value as any)}
              className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 text-xs transition cursor-pointer"
            >
              <option value="all">Mọi trạng thái tham dự</option>
              <option value="yes">Chắc chắn tham dự</option>
              <option value="maybe">Có thể tham dự</option>
              <option value="no">Không thể tham dự</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Cards */}
      {filteredRegistrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredRegistrations.map((reg, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.3) }}
              key={reg.id}
              className="bg-white rounded border border-slate-300 p-4 shadow-sm hover:shadow hover:border-red-500 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-1.5">
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    reg.role === 'teacher'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {reg.role === 'teacher' ? 'Giáo viên/CB' : 'Cựu Học sinh'}
                  </span>

                  {/* Attendance Badge */}
                  {reg.attendance === 'yes' && (
                    <span className="inline-flex items-center gap-0.5 text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-bold border border-emerald-200 uppercase">
                      Tham dự
                    </span>
                  )}
                  {reg.attendance === 'maybe' && (
                    <span className="inline-flex items-center gap-0.5 text-yellow-700 bg-yellow-50 px-1.5 py-0.5 rounded text-[10px] font-bold border border-yellow-200 uppercase">
                      Có thể
                    </span>
                  )}
                  {reg.attendance === 'no' && (
                    <span className="inline-flex items-center gap-0.5 text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded text-[10px] font-bold border border-slate-200 uppercase">
                      Không thể
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-slate-800 leading-tight uppercase">
                    {reg.fullName}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-bold mt-1 flex items-center gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                    <span>{reg.yearsOfWorkOrStudy}</span>
                  </p>
                  {reg.currentJob && (
                    <p className="text-xs text-slate-600 mt-2 italic bg-slate-50 px-2 py-1 border border-slate-200 rounded">
                      {reg.currentJob}
                    </p>
                  )}
                </div>
              </div>

              {/* Supporter Badge if any */}
              {reg.supportOptions.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-200 flex flex-wrap gap-1">
                  <span className="text-[9px] bg-yellow-100 text-yellow-950 font-bold px-1.5 py-0.5 rounded border border-yellow-300 uppercase tracking-wide">
                    🎗️ Có đồng hành hỗ trợ
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded border border-slate-300 p-8 text-center text-slate-500">
          <p className="text-sm font-bold">Không tìm thấy thành viên nào khớp với bộ lọc.</p>
          <p className="text-xs mt-0.5 text-slate-400">Hãy thử nhập từ khóa khác hoặc điều chỉnh lựa chọn.</p>
        </div>
      )}
    </div>
  );
}
