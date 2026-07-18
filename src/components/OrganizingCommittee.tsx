import React, { useState } from 'react';
import { 
  Award, Shield, Users, Search, BookOpen, MessageSquare, DollarSign, 
  Coffee, ShieldAlert, Music, FileText, CheckCircle, ChevronRight, UserCircle,
  Phone
} from 'lucide-react';

interface Member {
  name: string;
  role: string;
  subcommitteeRole?: string;
}

interface Subcommittee {
  id: string;
  title: string;
  leader: { name: string; title: string };
  icon: React.ComponentType<any>;
  description: string;
  members: string[];
  guests?: string[];
}

export default function OrganizingCommittee() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'leaders' | 'content' | 'contact' | 'finance' | 'hospitality' | 'security' | 'music'>('all');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [contactViewMode, setContactViewMode] = useState<'table' | 'cards'>('table');

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone.replace(/\./g, ''));
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  const contactHotlines = [
    { name: 'Thầy Nguyễn Ngọc Tân', role: 'Trưởng Tiểu ban (Phó Hiệu trưởng)', phone: '0978.340.530', note: 'Trưởng Tiểu ban' },
    { name: 'Thầy Đào Thanh Thông', role: 'Nguyên Hiệu trưởng', phone: '0909.801.711', note: 'Hỗ trợ Cựu GV hưu trí' },
    { name: 'Cô Trần Thị Xuân Hương', role: 'Nguyên Hiệu trưởng', phone: '0908.227.471', note: 'Hỗ trợ Cựu GV' },
    { name: 'Thầy Trần Thanh Liêm', role: 'Thành viên tiểu ban', phone: '0933.415.181', note: 'Liên lạc niên khóa' },
    { name: 'Thầy Đào Quốc Tuấn', role: 'Thành viên tiểu ban', phone: '0971.616.645', note: 'Liên lạc niên khóa' },
    { name: 'Thầy Nguyễn Vũ Anh', role: 'Thành viên tiểu ban', phone: '0989.761.272', note: 'Liên lạc niên khóa' },
    { name: 'Nguyễn Thị Thanh Trang/Lý', role: 'Thành viên tiểu ban', phone: '0379.485.080', note: 'Tiểu ban liên lạc' },
    { name: 'Trương Thị Nguyệt Linh', role: 'Thành viên tiểu ban', phone: '0931.212.628', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Thúy Hằng', role: 'Thành viên tiểu ban', phone: '0932.184.833', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Út Phương', role: 'Thành viên tiểu ban', phone: '0919.880.169', note: 'Tiểu ban liên lạc' },
    { name: 'Hồ Thúy Hiệp', role: 'Thành viên tiểu ban', phone: '0906.093.182', note: 'Tiểu ban liên lạc' },
    { name: 'Huỳnh Thanh Vinh', role: 'Thành viên tiểu ban', phone: '0934.817.233', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Thanh Thảo', role: 'Thành viên tiểu ban', phone: '0937.376.456', note: 'Tiểu ban liên lạc' },
    { name: 'Huỳnh Thị Hạ Vũ', role: 'Thành viên tiểu ban', phone: '0949.488.419', note: 'Tiểu ban liên lạc' },
    { name: 'Võ Thị Kim Chi', role: 'Thành viên tiểu ban', phone: '0989.171.632', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Thu Lộc', role: 'Thành viên tiểu ban', phone: '0252.3610.619', note: 'Tiểu ban liên lạc' },
    { name: 'Phạm Thị Thúy Hằng', role: 'Thành viên tiểu ban', phone: '0975.622.630', note: 'Tiểu ban liên lạc' },
    { name: 'Huỳnh Thị Hoàng Oanh', role: 'Thành viên tiểu ban', phone: '0389.140.111', note: 'Tiểu ban liên lạc' },
    { name: 'Huỳnh Hồng Loan', role: 'Thành viên tiểu ban', phone: '0369.335.250', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Trần Hồng Nhường', role: 'Thành viên tiểu ban', phone: '0945.857.411', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Chi Lê', role: 'Thành viên tiểu ban', phone: '0913.118.854', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Ngọc Phương', role: 'Thành viên tiểu ban', phone: '0972.510.230', note: 'Tiểu ban liên lạc' },
    { name: 'Phùng Thị Như Mơ', role: 'Thành viên tiểu ban', phone: '0979.889.637', note: 'Tiểu ban liên lạc' },
    { name: 'Thông Thị Thanh Hà', role: 'Thành viên tiểu ban', phone: '0386.347.341', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Kim Sang', role: 'Thành viên tiểu ban', phone: '0384.072.886', note: 'Tiểu ban liên lạc' },
    { name: 'Lê Thị Hương Thu', role: 'Thành viên tiểu ban', phone: '0395.672.120', note: 'Tiểu ban liên lạc' },
    { name: 'Đoàn Thị Thu Dung', role: 'Thành viên tiểu ban', phone: '0848.642.679', note: 'Tiểu ban liên lạc' },
    { name: 'Lê Thị Phượng', role: 'Thành viên tiểu ban', phone: '0377.615.728', note: 'Tiểu ban liên lạc' },
    { name: 'Nguyễn Thị Lệ Thủy', role: 'Thành viên tiểu ban', phone: '0375.293.25', note: 'Tiểu ban liên lạc' }
  ];

  // Decision details
  const decisionNo = "199/QĐ-THPT. HTB";
  const decisionDate = "Ngày 10 tháng 7 năm 2026";
  const signedBy = "Hiệu trưởng Trần Trung Toàn";

  // Leaders list
  const leaders = [
    { name: "Trần Trung Toàn", title: "Bí thư Đảng ủy - Hiệu trưởng", role: "Trưởng Ban" },
    { name: "Nguyễn Ngọc Tân", title: "Phó Bí thư Đảng ủy - Phó Hiệu trưởng", role: "Phó trưởng Ban (Trưởng tiểu ban Liên lạc)" },
    { name: "Đinh Thanh Vũ", title: "UV BTV Đảng ủy - Phó Hiệu trưởng", role: "Phó trưởng Ban (Trưởng tiểu ban Lễ tân - Hậu cần)" },
    { name: "Tống Thị Lan", title: "Tổ trưởng chuyên môn Tổ Hóa", role: "Phó trưởng Ban" },
    { name: "Trần Thị Ngọc Chi", title: "Tổ trưởng chuyên môn Ngữ Văn", role: "Phó trưởng Ban" },
    { name: "Nguyễn Thị Như Hằng", title: "Tổ trưởng chuyên môn Lịch Sử", role: "Phó trưởng Ban" },
  ];

  // 12 core delegates / Commissioners (Ủy viên Ban tổ chức)
  const commissioners = [
    { name: "Nguyễn Ngọc Vũ", title: "Tổ trưởng CM GDQP-AN&VP", charge: "Tiểu ban lễ tân, hậu cần" },
    { name: "Nguyễn Thị Minh Xuân", title: "Trưởng Ban văn thể", charge: "Trưởng tiểu ban văn nghệ lễ tân" },
    { name: "Lê Duy Nhân", title: "TTCM Giáo dục thể chất", charge: "Trưởng tiểu ban AN-trật tự" },
    { name: "Nguyễn Thị Tuyết Linh", title: "Kế toán nhà trường", charge: "Trưởng tiểu ban Tài chính" },
    { name: "La Thanh Toàn", title: "Bí thư Đoàn trường", charge: "Tiểu ban nội dung (video tư liệu)" },
    { name: "Nguyễn Hoàng Đông Vũ", title: "Ban ĐDCMHS", charge: "Hậu cần" },
    { name: "Trần Thị Bích Thủy", title: "Tổ phó Ngữ Văn", charge: "Ban nội dung" },
    { name: "Nguyễn Ngọc Lộc", title: "Phó Bí thư Đoàn trường", charge: "Ban lễ tân" },
    { name: "Nguyễn Quốc Trung", title: "Tổ trưởng Tổ Địa lý", charge: "Ban nội dung" },
    { name: "Huỳnh Thị Hồng Thắm", title: "Giáo viên Ngữ Văn", charge: "Ban nội dung" },
    { name: "Mai Thị Kim Tiến", title: "Phó Bí thư Đoàn trường", charge: "Ban lễ tân" },
    { name: "Phan Thị Hằng", title: "Thư ký nhà trường", charge: "Ban lễ tân" },
  ];

  // Subcommittees data
  const subcommittees: Subcommittee[] = [
    {
      id: 'content',
      title: 'Tiểu ban Nội dung chương trình & Tư liệu',
      icon: BookOpen,
      description: 'Chịu trách nhiệm kịch bản, nội dung, sản xuất phim phóng sự, xây dựng cuốn kỷ yếu 50 năm và tổng hợp tư liệu truyền thống.',
      leader: { name: 'Trần Trung Toàn', title: 'Trưởng tiểu ban (Hiệu trưởng)' },
      members: [
        'Trần Thị Ngọc Chi', 'Trần Thị Bích Thủy', 'La Thanh Toàn', 
        'Nguyễn Thị Hồng Thơ', 'Nguyễn Thị Như Hằng', 'Nguyễn Quốc Trung', 
        'Nguyễn Thanh Sang', 'Phan Thị Hằng', 'Mai Thị Kim Tiến', 
        'Nguyễn Lê Danh', 'Trần Nữ Anh Đào', 'Huỳnh Thị Hồng Thắm', 
        'Võ Thị Tam Chung', 'Nguyễn Ngọc Lộc', 'Lê Hoài Bảo', 
        'Phan Đình Dương', 'Nguyễn Thị Thu Trang'
      ],
      guests: [
        'Thầy Lê Phương (Tổng hợp nội dung & viết kỷ yếu)',
        'Ông Nguyễn Hoàng Đông Vũ (Đại diện CMHS)',
        'Bà Ngô Thị Hồng Thuận (Đại diện CMHS)',
        'Mời PV Đài TH Lâm Đồng (Thực hiện phim phóng sự)',
        'Mời MC Đài TH Lâm Đồng (Dẫn chương trình đại lễ)'
      ]
    },
    {
      id: 'contact',
      title: 'Tiểu ban Liên lạc kết nối cựu giáo viên & học sinh',
      icon: MessageSquare,
      description: 'Đầu mối liên lạc, tiếp nhận phiếu đăng ký, tập hợp danh sách các cựu giáo viên, cựu học sinh các khóa qua các thời kỳ.',
      leader: { name: 'Nguyễn Ngọc Tân', title: 'Trưởng tiểu ban (Phó Hiệu trưởng)' },
      members: [
        'Trần Thanh Liêm', 'Đào Quốc Tuấn', 'Nguyễn Vũ Anh', 'Nguyễn Thị Thanh Trang/Lý', 
        'Trương Thị Nguyệt Linh', 'Nguyễn Thị Thúy Hằng', 'Nguyễn Thị Út Phương', 'Hồ Thúy Hiệp', 
        'Huỳnh Thanh Vinh', 'Nguyễn Thị Thanh Thảo', 'Huỳnh Thị Hạ Vũ', 'Võ Thị Kim Chi', 
        'Nguyễn Thị Thu Lộc', 'Phạm Thị Thúy Hằng', 'Huỳnh Thị Hoàng Oanh', 'Huỳnh Hồng Loan', 
        'Nguyễn Trần Hồng Nhường', 'Nguyễn Thị Chi Lê', 'Nguyễn Thị Ngọc Phương', 'Phùng Thị Như Mơ', 
        'Thông Thị Thanh Hà', 'Nguyễn Thị Kim Sang', 'Lê Thị Hương Thu', 'Đoàn Thị Thu Dung', 
        'Lê Thị Phượng', 'Nguyễn Thị Lệ Thủy'
      ],
      guests: [
        'Thầy Đào Thanh Thông (Nguyên Hiệu trưởng - Liên lạc hưu trí)',
        'Cô Trần Thị Xuân Hương (Nguyên Hiệu trưởng - Liên lạc cựu giáo viên)'
      ]
    },
    {
      id: 'finance',
      title: 'Tiểu ban Tài chính & Huy động',
      icon: DollarSign,
      description: 'Lập dự toán ngân sách, quản lý nguồn kinh phí tài trợ, ủng hộ từ cựu học sinh, các mạnh thường quân và quyết toán lễ hội.',
      leader: { name: 'Nguyễn Thị Tuyết Linh', title: 'Trưởng tiểu ban (Kế toán trưởng)' },
      members: [
        'Tống Thị Lan', 'Nguyễn Thị Ngọc Bích'
      ],
      guests: [
        'Võ Thị Mỹ (Hỗ trợ công tác phát hành kỷ yếu)'
      ]
    },
    {
      id: 'hospitality',
      title: 'Tiểu ban Lễ tân & Hậu cần tiếp đón',
      icon: Coffee,
      description: 'Phụ trách khâu khánh tiết, tiếp đón đại biểu, chuẩn bị tiệc mặn, quà lưu niệm, trang trí khánh tiết sân trường rực rỡ.',
      leader: { name: 'Đinh Thanh Vũ', title: 'Trưởng tiểu ban (Phó Hiệu trưởng)' },
      members: [
        'Nguyễn Ngọc Vũ', 'Huỳnh Văn Thanh', 'Nguyễn Ngọc Lộc', 'Bùi Thị Minh Thi', 'Võ Thị Mỹ', 
        'Trần Thị Thắm Tươi', 'Nguyễn Thị Ngọc Thơ', 'Nguyễn Thế Vương', 'Lê Kiều Xuyên Vân Én', 
        'Nguyễn Thị Anh Kiên', 'Nguyễn Quốc Anh', 'Phan Thị Thu Hiền', 'Nguyễn Thu Vân', 
        'Lưu Thị Kim Thúy', 'Trần Thị Thảo', 'Bùi Thị Mai Linh', 'Trần Thị Ngọc Thảo', 
        'Mai Thị Xuyến', 'Nguyễn Thị Kim Uyên', 'Huỳnh Ngọc Bích Hoàng', 'Nguyễn Thị Minh Châu', 
        'Nguyễn Thị Thắm', 'Trần Thị Hồng Hạnh', 'Nguyễn Thị Thanh Trang/Td', 'Võ Thị Vĩnh Nhung', 
        'Trần Thị Bích Thảo', 'Bùi Thị Thanh Tuyền', 'Nguyễn Thị Thủy', 'Lương Thị Thùy Giang', 
        'Giang Thị Thanh Dung', 'Trần Thị Phương Linh', 'Nguyễn Thị Mỹ Trang', 'Nguyễn Hương Nguyên', 
        'Lê Thị Thu', 'Nguyễn Thị Mỹ Thảo', 'Nguyễn Ngọc Hiến', 'Võ Ngọc Tuấn', 'Nguyễn Thành Nhân', 
        'Nguyễn Thị Gấm', 'Lê Thị Kim Phượng', 'Nguyễn Thị Lựu', 'Trần Thủy Đò', 'Huỳnh Hòa Lan', 
        'Trương Thị Thanh Bình', 'Đoàn Thị Vân Anh', 'Nguyễn Thị Cẩm Hạnh', 'Lương Thị Thanh Tuyền', 
        'Đỗ Thị Kim Kiều', 'Trương Thị Vinh Sang', 'Lê Thị Hà'
      ]
    },
    {
      id: 'security',
      title: 'Tiểu ban An ninh, Trật tự & Giao thông',
      icon: ShieldAlert,
      description: 'Đảm bảo trật tự an toàn trong khuôn viên đại lễ, sắp xếp vị trí đỗ xe cho hàng ngàn cựu học sinh và khách quý.',
      leader: { name: 'Lê Duy Nhân', title: 'Trưởng tiểu ban (TTCM Thể dục)' },
      members: [
        'Trần Văn Bảo', 'Trần Phú Duyên', 'Ngô Ngọc Lê', 'Huỳnh Quốc Việt', 
        'Đỗ Cao Trí', 'La Thanh Phú', 'Thoại Ngọc Hiếu', 'Nguyễn Thanh Xuân'
      ],
      guests: [
        'Lực lượng nhân viên bảo vệ trường học',
        'Phối hợp Công an địa phương xã Hàm Thuận'
      ]
    },
    {
      id: 'music',
      title: 'Tiểu ban Văn nghệ & Sự kiện ngoài trời',
      icon: Music,
      description: 'Dàn dựng chương trình đại nhạc hội kỷ niệm, tập duyệt các tiết mục văn nghệ đặc sắc của giáo viên & học sinh các thế hệ.',
      leader: { name: 'Nguyễn Thị Minh Xuân', title: 'Trưởng tiểu ban (Trưởng Ban Văn thể)' },
      members: [
        'Mai Thị Kim Tiến', 'Nguyễn Hương Nguyên', 'Thái Thị Ngọc Lin', 
        'Nguyễn Vũ Anh', 'Nguyễn Sơn Ca', 'Vũ Thị Kim Chi'
      ],
      guests: [
        'Mời Ca sỹ cựu học sinh nổi tiếng về biểu diễn',
        'Mời Đoàn Ca Múa Nhạc Biển Xanh tỉnh Bình Thuận'
      ]
    }
  ];

  // Search logic
  const filteredSubcommittees = subcommittees.map(sub => {
    const matchesLeader = sub.leader.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchedMembers = sub.members.filter(m => m.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchedGuests = sub.guests?.filter(g => g.toLowerCase().includes(searchTerm.toLowerCase())) || [];
    const matchesTitle = sub.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDesc = sub.description.toLowerCase().includes(searchTerm.toLowerCase());

    const isMatched = matchesLeader || matchedMembers.length > 0 || matchedGuests.length > 0 || matchesTitle || matchesDesc;

    return {
      ...sub,
      isMatched,
      matchedMembers,
      matchedGuests
    };
  }).filter(sub => activeSubTab === 'all' || sub.id === activeSubTab);

  // Search leaders & commissioners
  const matchedLeaders = leaders.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const matchedCommissioners = commissioners.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.charge.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="organizing-committee-panel" className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden w-full text-slate-800">
      
      {/* Official Decision Header Header */}
      <div className="bg-slate-50 border-b border-slate-200 p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border border-red-100">
              <Award className="w-3.5 h-3.5" />
              <span>Quyết định chính thức</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-tight">
              Ban tổ chức Lễ Kỷ Niệm 50 Năm Thành Lập
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Được thành lập theo Quyết định số <strong className="text-slate-800 font-bold">{decisionNo}</strong> ban hành {decisionDate} bởi {signedBy}.
            </p>
          </div>
          <div className="bg-red-700 text-white p-3 rounded-lg flex flex-col items-center justify-center shrink-0 min-w-[120px] shadow border border-red-800">
            <span className="text-[9px] font-bold uppercase tracking-wider text-red-200">Kỷ niệm</span>
            <span className="text-xl font-black text-yellow-300 font-mono leading-none my-0.5">1976 - 2026</span>
            <span className="text-[9px] font-medium text-center text-red-100 opacity-90">THPT Hàm Thuận Bắc</span>
          </div>
        </div>
      </div>

      {/* Search & Sub-tabs */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/50 space-y-3.5">
        
        {/* Search Bar */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm thành viên ban tổ chức hoặc chức danh..."
            className="block w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-600 bg-white shadow-inner"
          />
        </div>

        {/* Categories navigation */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Tất cả ban ngành', icon: Users },
            { id: 'leaders', label: 'Ban chỉ đạo & Ban tổ chức', icon: Shield },
            { id: 'content', label: 'Tiểu ban Nội dung', icon: BookOpen },
            { id: 'contact', label: 'Tiểu ban Liên lạc', icon: MessageSquare },
            { id: 'finance', label: 'Tiểu ban Tài chính', icon: DollarSign },
            { id: 'hospitality', label: 'Lễ tân & Hậu cần', icon: Coffee },
            { id: 'security', label: 'An ninh trật tự', icon: ShieldAlert },
            { id: 'music', label: 'Văn nghệ & Sự kiện', icon: Music },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSubTab(tab.id as any);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  activeSubTab === tab.id
                    ? 'bg-red-700 text-white border-red-700 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main lists */}
      <div className="p-5 space-y-6">

        {/* 1. Show Leaders if 'all' or 'leaders' selected */}
        {(activeSubTab === 'all' || activeSubTab === 'leaders') && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
              <Shield className="w-5 h-5 text-red-700 shrink-0" />
              <h3 className="text-sm font-black uppercase text-slate-800 tracking-wide">
                Ban chỉ đạo & Ban tổ chức
              </h3>
            </div>

            {matchedLeaders.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Không tìm thấy thành viên phù hợp trong ban chỉ đạo.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {matchedLeaders.map((leader, idx) => (
                  <div 
                    key={idx} 
                    className="bg-gradient-to-br from-red-50 to-white p-3.5 rounded-lg border border-red-100 shadow-sm flex gap-3 items-start relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-12 h-12 bg-red-700/5 rounded-bl-full pointer-events-none" />
                    <div className="w-9 h-9 rounded-full bg-red-100 text-red-700 font-black text-xs flex items-center justify-center shrink-0 border border-red-200 shadow-inner">
                      {leader.name.split(' ').pop()?.substring(0, 2)}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 leading-tight flex items-center gap-1.5">
                        {leader.name}
                        <span className="text-[9px] bg-red-700 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider scale-95 origin-left">
                          {leader.role.split(' (')[0]}
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-600 font-semibold mt-1">{leader.title}</p>
                      {leader.role.includes('(') && (
                        <p className="text-[10px] text-red-700 font-bold mt-1.5 bg-red-50 px-1.5 py-0.5 rounded border border-red-100/40 inline-block">
                          {leader.role.substring(leader.role.indexOf('(') + 1, leader.role.length - 1)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Core Commissioners list */}
            {activeSubTab === 'leaders' && (
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
                  <Users className="w-4.5 h-4.5 text-slate-600 shrink-0" />
                  <h3 className="text-xs font-black uppercase text-slate-600 tracking-wide">
                    Ủy viên Ban tổ chức (12 Ủy viên chính)
                  </h3>
                </div>
                
                {matchedCommissioners.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Không tìm thấy ủy viên phù hợp.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {matchedCommissioners.map((c, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200">
                          {idx + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-black text-slate-900 truncate">{c.name}</h4>
                          <p className="text-[10px] text-slate-500 font-medium truncate">{c.title}</p>
                          <div className="mt-1 flex items-center gap-1">
                            <span className="text-[8px] font-black uppercase tracking-wider text-slate-400">Phụ trách:</span>
                            <span className="text-[9px] font-bold text-slate-700 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200 truncate">{c.charge}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2. Show subcommittees if selected 'all' or specific subcommittee */}
        {activeSubTab !== 'leaders' && filteredSubcommittees.map((sub) => {
          const Icon = sub.icon;
          if (searchTerm && !sub.isMatched) return null;

          return (
            <div key={sub.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-left">
              
              {/* Subcommittee header */}
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wide text-slate-900 leading-snug">
                    {sub.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium mt-1 leading-normal">
                    {sub.description}
                  </p>
                </div>
              </div>

              {/* Leader info banner */}
              <div className="px-4 py-2.5 bg-red-50/40 border-b border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-red-800 bg-red-100 px-2 py-0.5 rounded border border-red-200">Trưởng ban</span>
                  <span className="text-xs font-black text-slate-900">{sub.leader.name}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-semibold">{sub.leader.title}</span>
              </div>

              {/* Members grid list */}
              <div className="p-4 space-y-4">
                
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <UserCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Thành viên ({sub.members.length} người)</span>
                  </h4>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                    {sub.members.map((member, mIdx) => {
                      const isHighlighted = searchTerm && member.toLowerCase().includes(searchTerm.toLowerCase());
                      return (
                        <div 
                          key={mIdx} 
                          className={`px-2.5 py-2 rounded text-xs transition-all border flex items-center gap-1.5 ${
                            isHighlighted 
                              ? 'bg-yellow-50 text-yellow-950 font-bold border-yellow-300 scale-105 shadow-sm' 
                              : 'bg-slate-50/50 text-slate-700 border-slate-200 hover:bg-slate-100/60'
                          }`}
                        >
                          <span className="w-1 h-1 rounded-full bg-slate-400 shrink-0" />
                          <span className="truncate">{member}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Guest invites if present */}
                {sub.guests && sub.guests.length > 0 && (
                  <div className="pt-3 border-t border-slate-100">
                    <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Đặc biệt & khách mời phối hợp</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {sub.guests.map((guest, gIdx) => {
                        const isHighlighted = searchTerm && guest.toLowerCase().includes(searchTerm.toLowerCase());
                        return (
                          <div 
                            key={gIdx} 
                            className={`px-2.5 py-1 rounded text-[11px] font-medium border flex items-center gap-1.5 ${
                              isHighlighted 
                                ? 'bg-yellow-50 text-yellow-950 font-black border-yellow-300' 
                                : 'bg-emerald-50/30 text-emerald-800 border-emerald-100'
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                            <span>{guest}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Contact Hotlines list specifically for the Contact subcommittee */}
                {sub.id === 'contact' && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-red-700 animate-pulse" />
                          <span>Thông tin số điện thoại liên lạc (Hotline hỗ trợ các Niên khóa)</span>
                        </h4>
                        <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                          Đầu mối hỗ trợ liên lạc, tiếp nhận thông tin đăng ký của các thế hệ cựu học sinh và giáo viên.
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 self-start sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => setContactViewMode('table')}
                          className={`px-3 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer ${
                            contactViewMode === 'table'
                              ? 'bg-white text-red-800 shadow-sm border border-slate-200/50'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Dạng bảng Excel
                        </button>
                        <button
                          type="button"
                          onClick={() => setContactViewMode('cards')}
                          className={`px-3 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer ${
                            contactViewMode === 'cards'
                              ? 'bg-white text-red-800 shadow-sm border border-slate-200/50'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          Dạng thẻ
                        </button>
                      </div>
                    </div>

                    {/* Filtered hotlines array */}
                    {(() => {
                      const filteredHotlines = contactHotlines.filter(hotline => {
                        if (!searchTerm) return true;
                        const term = searchTerm.toLowerCase();
                        return (
                          hotline.name.toLowerCase().includes(term) ||
                          hotline.role.toLowerCase().includes(term) ||
                          hotline.note.toLowerCase().includes(term) ||
                          hotline.phone.replace(/\./g, '').includes(term)
                        );
                      });

                      if (filteredHotlines.length === 0) {
                        return (
                          <div className="py-6 text-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
                            <span className="text-xs text-slate-400 font-semibold">Không tìm thấy số điện thoại nào phù hợp với từ khóa "{searchTerm}"</span>
                          </div>
                        );
                      }

                      if (contactViewMode === 'table') {
                        return (
                          <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm bg-white">
                            <table className="w-full text-left border-collapse font-sans text-xs">
                              <thead>
                                <tr className="bg-red-50 text-red-900 border-b border-slate-200 font-extrabold uppercase text-[10px] tracking-wider">
                                  <th className="py-2.5 px-3 border-r border-slate-200 text-center w-[60px]">STT</th>
                                  <th className="py-2.5 px-4 border-r border-slate-200">Họ và tên</th>
                                  <th className="py-2.5 px-4 border-r border-slate-200">Chức vụ / Ghi chú</th>
                                  <th className="py-2.5 px-4 text-right">Số điện thoại / Thao tác</th>
                                </tr>
                              </thead>
                              <tbody>
                                {filteredHotlines.map((hotline, idx) => {
                                  const isCopied = copiedPhone === hotline.phone;
                                  // Determine STT from index or properties
                                  let sttDisplay = "";
                                  if (hotline.note === 'Trưởng Tiểu ban') {
                                    sttDisplay = "Trưởng ban";
                                  } else if (hotline.role === 'Nguyên Hiệu trưởng') {
                                    sttDisplay = "Nguyên HT";
                                  } else if (hotline.note.includes('Hỗ trợ Cựu GV')) {
                                    sttDisplay = "Cựu GV";
                                  } else {
                                    // Calculate standard index based on position in total list
                                    const rawIdx = contactHotlines.indexOf(hotline);
                                    // In the excel list: leader has no STT, then hưu trí/cựu GV have no STT, and standard starts at Trần Thanh Liêm (index 3 in contactHotlines is STT 1)
                                    if (rawIdx >= 3) {
                                      sttDisplay = (rawIdx - 2).toString();
                                    } else {
                                      sttDisplay = "-";
                                    }
                                  }

                                  const isLeader = hotline.note === 'Trưởng Tiểu ban';

                                  return (
                                    <tr 
                                      key={idx} 
                                      className={`border-b border-slate-100 hover:bg-slate-50 transition-all ${
                                        isLeader ? 'bg-red-50/10 font-bold' : ''
                                      }`}
                                    >
                                      <td className="py-2 px-3 border-r border-slate-200 text-center font-mono font-bold text-slate-500">
                                        {sttDisplay}
                                      </td>
                                      <td className="py-2 px-4 border-r border-slate-200 font-extrabold text-slate-900 flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                                        {hotline.name}
                                      </td>
                                      <td className="py-2 px-4 border-r border-slate-200 font-semibold text-slate-600">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-slate-700">{hotline.role}</span>
                                          <span className="text-[9px] text-red-700/80 font-bold uppercase tracking-wider">{hotline.note}</span>
                                        </div>
                                      </td>
                                      <td className="py-2 px-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                          <a 
                                            href={`tel:${hotline.phone.replace(/\./g, '')}`}
                                            className="flex items-center gap-1 text-xs font-mono font-black text-red-700 hover:text-red-900 hover:underline transition-all"
                                          >
                                            <Phone className="w-3.5 h-3.5 text-red-600" />
                                            {hotline.phone}
                                          </a>
                                          <button
                                            type="button"
                                            onClick={() => handleCopyPhone(hotline.phone)}
                                            className={`px-2 py-0.5 rounded text-[9px] font-extrabold transition-all border shrink-0 cursor-pointer ${
                                              isCopied 
                                                ? 'bg-emerald-600 text-white border-emerald-600' 
                                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                            }`}
                                          >
                                            {isCopied ? 'Đã chép' : 'Chép số'}
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        );
                      }

                      return (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {filteredHotlines.map((hotline, hIdx) => {
                            const isCopied = copiedPhone === hotline.phone;
                            return (
                              <div 
                                key={hIdx} 
                                className="bg-red-50/20 hover:bg-red-50/40 rounded-lg p-3 border border-red-100/60 shadow-sm flex flex-col justify-between transition-all"
                              >
                                <div className="mb-2">
                                  <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="text-[9px] bg-red-100 text-red-700 font-extrabold px-1.5 py-0.5 rounded border border-red-200">
                                      {hotline.note}
                                    </span>
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                                      {hotline.role}
                                    </span>
                                  </div>
                                  <h5 className="text-xs font-black text-slate-900 leading-tight">
                                    {hotline.name}
                                  </h5>
                                </div>
                                
                                <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded border border-slate-200/60 mt-1 shadow-inner">
                                  <a 
                                    href={`tel:${hotline.phone.replace(/\./g, '')}`}
                                    className="flex items-center gap-1.5 text-xs font-mono font-black text-red-700 hover:text-red-800 hover:underline transition-all"
                                  >
                                    <Phone className="w-3.5 h-3.5" />
                                    {hotline.phone}
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyPhone(hotline.phone)}
                                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold transition-all border cursor-pointer ${
                                      isCopied 
                                        ? 'bg-emerald-600 text-white border-emerald-600' 
                                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                    }`}
                                  >
                                    {isCopied ? 'Đã chép' : 'Sao chép'}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                )}

              </div>

            </div>
          );
        })}

        {/* If searching and nothing returned */}
        {searchTerm && filteredSubcommittees.length === 0 && matchedLeaders.length === 0 && matchedCommissioners.length === 0 && (
          <div className="py-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-500 font-bold">Không tìm thấy thành viên nào tương thích với từ khóa "{searchTerm}"</p>
            <p className="text-xs text-slate-400 mt-1">Vui lòng thử tìm kiếm lại với cụm từ khác.</p>
          </div>
        )}

      </div>

    </div>
  );
}
