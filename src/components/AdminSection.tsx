import React, { useState } from 'react';
import { Registration } from '../types';
import { 
  Users, GraduationCap, CheckCircle, HelpCircle, XCircle, 
  Trash2, Edit3, Download, Shield, Key, Check, X, Sparkles, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface AdminSectionProps {
  registrations: Registration[];
  onDeleteRegistration: (id: string) => void;
  onUpdateRegistration: (updated: Registration) => void;
  onResetToMock: () => void;
}

export default function AdminSection({ 
  registrations, 
  onDeleteRegistration, 
  onUpdateRegistration,
  onResetToMock
}: AdminSectionProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  
  // Table search & filters
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'teacher' | 'student'>('all');
  const [attendanceFilter, setAttendanceFilter] = useState<'all' | 'yes' | 'maybe' | 'no'>('all');

  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Registration>>({});

  // Correct Passcode is '1976' (school founding year)
  const CORRECT_PASSCODE = '1976';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === CORRECT_PASSCODE) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Mã khóa bảo mật không chính xác. Gợi ý: Năm thành lập trường!');
    }
  };

  // Stat calculations
  const totalCount = registrations.length;
  const teacherCount = registrations.filter(r => r.role === 'teacher').length;
  const studentCount = registrations.filter(r => r.role === 'student').length;
  
  const attYes = registrations.filter(r => r.attendance === 'yes').length;
  const attMaybe = registrations.filter(r => r.attendance === 'maybe').length;
  const attNo = registrations.filter(r => r.attendance === 'no').length;

  // Q10 Support count
  const supportFundCount = registrations.filter(r => r.supportOptions.includes('Đóng góp quỹ hỗ trợ tổ chức lễ')).length;
  const supportScholarshipCount = registrations.filter(r => r.supportOptions.includes('Tài trợ học bổng cho học sinh nghèo vượt khó của trường')).length;
  const supportMediaCount = registrations.filter(r => r.supportOptions.includes('Hỗ trợ công tác truyền thông, văn nghệ hoặc chụp ảnh sự kiện')).length;
  const supportAlumniCount = registrations.filter(r => r.supportOptions.includes('Tham gia Ban liên lạc cựu học sinh theo niên khóa')).length;
  const supportOtherCount = registrations.filter(r => r.supportOptions.includes('Khác...')).length;

  // Filter registrations for table
  const filteredRegs = registrations.filter(r => {
    const matchesSearch = r.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.phoneNumber.includes(searchTerm) ||
                          r.yearsOfWorkOrStudy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (r.currentJob && r.currentJob.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          r.currentAddress.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === 'all' || r.role === roleFilter;
    const matchesAttendance = attendanceFilter === 'all' || r.attendance === attendanceFilter;

    return matchesSearch && matchesRole && matchesAttendance;
  });

  // Export to CSV Function
  const handleExportCSV = () => {
    const headers = [
      'Họ và tên',
      'Đối tượng',
      'Niên khóa / Thời gian công tác',
      'Nghề nghiệp / Đơn vị',
      'Địa chỉ hiện tại',
      'Số điện thoại (Zalo)',
      'Email',
      'Facebook',
      'Tham dự trực tiếp',
      'Đóng góp quỹ',
      'Tài trợ học bổng',
      'Hỗ trợ truyền thông/văn nghệ',
      'Tham gia Ban liên lạc',
      'Hỗ trợ khác',
      'Ngày đăng ký'
    ];

    const rows = registrations.map(r => [
      r.fullName,
      r.role === 'teacher' ? 'Cựu Giáo viên/CB-NV' : 'Cựu Học sinh',
      r.yearsOfWorkOrStudy,
      r.currentJob || '',
      r.currentAddress,
      r.phoneNumber,
      r.email || '',
      r.facebookLink || '',
      r.attendance === 'yes' ? 'Chắc chắn tham dự' : r.attendance === 'maybe' ? 'Có thể tham dự' : 'Không thể tham dự',
      r.supportOptions.includes('Đóng góp quỹ hỗ trợ tổ chức lễ') ? 'Có' : 'Không',
      r.supportOptions.includes('Tài trợ học bổng cho học sinh nghèo vượt khó của trường') ? 'Có' : 'Không',
      r.supportOptions.includes('Hỗ trợ công tác truyền thông, văn nghệ hoặc chụp ảnh sự kiện') ? 'Có' : 'Không',
      r.supportOptions.includes('Tham gia Ban liên lạc cựu học sinh theo niên khóa') ? 'Có' : 'Không',
      r.otherSupport || (r.supportOptions.includes('Khác...') ? 'Có đóng góp khác' : 'Không'),
      new Date(r.createdAt).toLocaleString('vi-VN')
    ]);

    const csvContent = "\uFEFF" + [headers.join(','), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(','))].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Danh_sach_dang_ky_50_nam_THPT_Ham_Thuan_Bac_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Inline edit action
  const startEdit = (reg: Registration) => {
    setEditingId(reg.id);
    setEditForm({ ...reg });
  };

  const saveEdit = () => {
    if (editingId && editForm.fullName) {
      onUpdateRegistration(editForm as Registration);
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  // Authentication Screen
  if (!isAuthenticated) {
    return (
      <div id="admin-auth-container" className="max-w-md mx-auto bg-white rounded border border-slate-300 shadow p-6 text-center">
        <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-700 border border-red-100">
          <Shield className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-black text-slate-800 tracking-wide uppercase">Cổng Quản Trị Viên</h3>
        <p className="text-xs text-slate-500 mt-1 mb-4">
          Nhập mã bảo mật của ban tổ chức để xem và biên tập danh sách cựu giáo viên, cựu học sinh.
        </p>

        <form onSubmit={handleLogin} className="space-y-3.5">
          <div className="relative">
            <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              placeholder="Nhập mã bảo mật..."
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-center font-mono tracking-widest text-sm"
            />
          </div>

          {authError && (
            <p className="text-xs text-red-700 font-bold">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full py-2 bg-red-700 hover:bg-red-800 text-white rounded text-sm font-bold uppercase tracking-wider transition shadow flex items-center justify-center gap-2"
          >
            Đăng nhập hệ thống
          </button>
        </form>
        <div className="mt-5 pt-3 border-t border-slate-200">
          <p className="text-[11px] text-slate-400">
            Mã khóa bảo mật được cấp bởi Ban liên lạc / Ban tổ chức.
          </p>
        </div>
      </div>
    );
  }

  // Dashboard / Admin Panel Screen
  return (
    <div id="admin-dashboard-container" className="space-y-5">
      {/* Admin Stats Dashboard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        
        {/* Total Stat Card */}
        <div className="bg-white rounded border border-slate-300 p-4 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-red-50 flex items-center justify-center text-red-700 border border-red-100">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tổng số đăng ký</p>
            <h4 className="text-xl font-black text-slate-800 mt-0.5">{totalCount}</h4>
          </div>
        </div>

        {/* Roles Distribution */}
        <div className="bg-white rounded border border-slate-300 p-4 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-700 border border-blue-100">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Thành phần tham gia</p>
            <div className="flex justify-between items-baseline mt-1">
              <span className="text-xs font-bold text-slate-700">{teacherCount} <span className="text-[10px] font-normal text-slate-400">G.Viên</span></span>
              <span className="text-xs font-bold text-slate-700">{studentCount} <span className="text-[10px] font-normal text-slate-400">H.Sinh</span></span>
            </div>
          </div>
        </div>

        {/* Attendance Stat Card */}
        <div className="bg-white rounded border border-slate-300 p-4 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-emerald-50 flex items-center justify-center text-emerald-700 border border-emerald-100">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Khả năng tham dự</p>
            <div className="flex justify-between items-baseline mt-1 text-[11px]">
              <span className="font-bold text-emerald-700">{attYes} Có</span>
              <span className="font-bold text-yellow-700">{attMaybe} Thể</span>
              <span className="font-bold text-slate-400">{attNo} Không</span>
            </div>
          </div>
        </div>

        {/* Actions Card */}
        <div className="bg-red-700 text-white rounded border border-red-800 p-4 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-bold text-yellow-300 uppercase tracking-wider">Thao tác dữ liệu</p>
          <div className="flex gap-1.5 mt-2">
            <button
              onClick={handleExportCSV}
              className="flex-1 py-1.5 bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-600 text-red-950 rounded font-bold text-[11px] transition flex items-center justify-center gap-1 uppercase tracking-wide shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Tải file Excel (CSV)
            </button>
            <button
              onClick={onResetToMock}
              title="Xóa sạch toàn bộ dữ liệu đăng ký"
              className="px-2 py-1.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded transition flex items-center justify-center border border-white/10"
            >
              <Trash2 className="w-3.5 h-3.5 text-yellow-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Support Breakdown Custom Chart */}
      <div className="bg-white rounded border border-slate-300 p-4 shadow-sm">
        <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-yellow-600" />
          Thống kê khả năng đồng hành, hỗ trợ chương trình
        </h4>
        <div className="space-y-2.5">
          {[
            { label: 'Đóng góp quỹ hỗ trợ tổ chức lễ', count: supportFundCount, color: 'bg-red-700' },
            { label: 'Tài trợ học bổng cho học sinh nghèo', count: supportScholarshipCount, color: 'bg-yellow-500' },
            { label: 'Hỗ trợ công tác truyền thông, văn nghệ, chụp ảnh', count: supportMediaCount, color: 'bg-blue-600' },
            { label: 'Tham gia Ban liên lạc cựu học sinh', count: supportAlumniCount, color: 'bg-indigo-600' },
            { label: 'Đóng góp / Hỗ trợ khác', count: supportOtherCount, color: 'bg-emerald-600' }
          ].map((item, index) => {
            const percentage = totalCount > 0 ? (item.count / totalCount) * 100 : 0;
            return (
              <div key={index} className="space-y-0.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">{item.label}</span>
                  <span className="font-mono font-bold text-slate-900">{item.count} lượt ({percentage.toFixed(0)}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded overflow-hidden">
                  <div className={`h-full ${item.color} rounded`} style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Registrations Table View */}
      <div className="bg-white rounded border border-slate-300 shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50">
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Danh Sách Đăng Ký Chi Tiết</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Quản trị viên có quyền xem đầy đủ số điện thoại, địa chỉ và thực hiện sửa đổi/xóa.</p>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Tìm tên, SĐT, niên khóa, địa chỉ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-2.5 py-1 text-xs rounded border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-red-500 text-slate-700 w-full sm:w-auto"
            />
            {/* Role Filter */}
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="px-2 py-1 text-xs rounded border border-slate-300 text-slate-700 bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option value="all">Mọi đối tượng</option>
              <option value="teacher">Giáo viên</option>
              <option value="student">Học sinh</option>
            </select>
            {/* Attendance Filter */}
            <select
              value={attendanceFilter}
              onChange={(e) => setAttendanceFilter(e.target.value as any)}
              className="px-2 py-1 text-xs rounded border border-slate-300 text-slate-700 bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option value="all">Mọi tham dự</option>
              <option value="yes">Chắc chắn</option>
              <option value="maybe">Có thể</option>
              <option value="no">Vắng mặt</option>
            </select>
          </div>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <th className="p-3">Họ và tên</th>
                <th className="p-3">Thông tin cựu</th>
                <th className="p-3">Số điện thoại / Email</th>
                <th className="p-3">Địa chỉ hiện tại</th>
                <th className="p-3">Khả năng tham dự</th>
                <th className="p-3">Đồng hành & Hỗ trợ</th>
                <th className="p-3 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRegs.map((reg) => {
                const isEditing = editingId === reg.id;

                return (
                  <tr key={reg.id} className="hover:bg-slate-50 transition-colors">
                    
                    {/* Column: Full Name */}
                    <td className="p-3 font-bold text-slate-900 min-w-[140px]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.fullName || ''}
                          onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                          className="w-full px-2 py-1 rounded border border-red-300 focus:outline-none bg-white text-xs font-bold"
                        />
                      ) : (
                        reg.fullName
                      )}
                    </td>

                    {/* Column: Role & Niên Khóa */}
                    <td className="p-3 min-w-[150px]">
                      {isEditing ? (
                        <div className="space-y-1">
                          <select
                            value={editForm.role || ''}
                            onChange={(e) => setEditForm({ ...editForm, role: e.target.value as any })}
                            className="px-2 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-xs w-full"
                          >
                            <option value="teacher">Cựu Giáo viên</option>
                            <option value="student">Cựu Học sinh</option>
                          </select>
                          <input
                            type="text"
                            value={editForm.yearsOfWorkOrStudy || ''}
                            onChange={(e) => setEditForm({ ...editForm, yearsOfWorkOrStudy: e.target.value })}
                            className="w-full px-2 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-[11px]"
                            placeholder="Niên khóa"
                          />
                        </div>
                      ) : (
                        <div>
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase mb-1 ${
                            reg.role === 'teacher' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-blue-50 text-blue-700 border border-blue-100'
                          }`}>
                            {reg.role === 'teacher' ? 'Giáo viên' : 'Học sinh'}
                          </span>
                          <p className="font-bold text-slate-700">{reg.yearsOfWorkOrStudy}</p>
                          {reg.currentJob && <p className="text-[10px] text-slate-500 italic">{reg.currentJob}</p>}
                        </div>
                      )}
                    </td>

                    {/* Column: Phone / Email / FB */}
                    <td className="p-3 min-w-[160px]">
                      {isEditing ? (
                        <div className="space-y-1">
                          <input
                            type="text"
                            value={editForm.phoneNumber || ''}
                            onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
                            className="w-full px-2 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-[11px]"
                            placeholder="Số điện thoại"
                          />
                          <input
                            type="text"
                            value={editForm.email || ''}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            className="w-full px-2 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-[11px]"
                            placeholder="Email"
                          />
                        </div>
                      ) : (
                        <div className="space-y-0.5 text-slate-700 font-medium">
                          <p>📱 <a href={`tel:${reg.phoneNumber}`} className="hover:underline hover:text-red-700 font-mono font-bold">{reg.phoneNumber}</a></p>
                          {reg.email && <p className="truncate max-w-[160px]">✉️ <a href={`mailto:${reg.email}`} className="hover:underline hover:text-red-700">{reg.email}</a></p>}
                          {reg.facebookLink && <p className="truncate max-w-[160px]">👥 <a href={reg.facebookLink} target="_blank" referrerPolicy="no-referrer" rel="noreferrer" className="text-sky-600 hover:underline font-bold">Link Facebook</a></p>}
                        </div>
                      )}
                    </td>

                    {/* Column: Address */}
                    <td className="p-3 min-w-[140px] max-w-[180px]">
                      {isEditing ? (
                        <textarea
                          value={editForm.currentAddress || ''}
                          onChange={(e) => setEditForm({ ...editForm, currentAddress: e.target.value })}
                          className="w-full px-2 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-[11px]"
                          rows={2}
                        />
                      ) : (
                        <p className="line-clamp-2 text-slate-600">{reg.currentAddress}</p>
                      )}
                    </td>

                    {/* Column: Attendance */}
                    <td className="p-3 min-w-[100px]">
                      {isEditing ? (
                        <select
                          value={editForm.attendance || ''}
                          onChange={(e) => setEditForm({ ...editForm, attendance: e.target.value as any })}
                          className="px-1 py-0.5 rounded border border-red-300 focus:outline-none bg-white text-xs w-full"
                        >
                          <option value="yes">Chắc chắn</option>
                          <option value="maybe">Có thể</option>
                          <option value="no">Vắng mặt</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                          reg.attendance === 'yes' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          reg.attendance === 'maybe' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                          'bg-slate-50 text-slate-500 border border-slate-200'
                        }`}>
                          {reg.attendance === 'yes' ? 'Chắc chắn' :
                           reg.attendance === 'maybe' ? 'Có thể' : 'Vắng mặt'}
                        </span>
                      )}
                    </td>

                    {/* Column: Support & Other */}
                    <td className="p-3 max-w-[180px]">
                      <div className="flex flex-wrap gap-0.5">
                        {reg.supportOptions.map((opt, i) => (
                          <span key={i} title={opt} className="inline-block px-1 py-0.5 bg-slate-100 text-[9px] rounded text-slate-600 border border-slate-200 truncate max-w-[130px]">
                            {opt}
                          </span>
                        ))}
                        {reg.otherSupport && (
                          <span className="inline-block px-1 py-0.5 bg-yellow-100 text-yellow-950 text-[9px] rounded border border-yellow-200">
                            Khác: {reg.otherSupport}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Column: Actions */}
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {isEditing ? (
                          <>
                            <button
                              onClick={saveEdit}
                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                              title="Lưu"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                              title="Hủy"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(reg)}
                              className="p-1 text-slate-500 hover:text-red-700 hover:bg-slate-100 rounded transition"
                              title="Chỉnh sửa thông tin"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if(confirm(`Bạn có chắc chắn muốn xóa lượt đăng ký của: ${reg.fullName}?`)) {
                                  onDeleteRegistration(reg.id);
                                }
                              }}
                              className="p-1 text-slate-400 hover:text-red-700 hover:bg-slate-100 rounded transition"
                              title="Xóa thông tin"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>

                  </tr>
                );
              })}

              {filteredRegs.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 font-bold">
                    Không tìm thấy dữ liệu đăng ký thỏa mãn bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
