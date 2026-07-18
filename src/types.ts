export interface Registration {
  id: string;
  fullName: string;
  role: 'teacher' | 'student';
  yearsOfWorkOrStudy: string; // Niên khóa / Thời gian công tác
  currentJob?: string; // Đơn vị / Nghề nghiệp hiện tại
  currentAddress: string; // Địa chỉ hiện tại
  phoneNumber: string; // Số điện thoại (Zalo)
  email?: string; // Địa chỉ Email
  facebookLink?: string; // Link Facebook cá nhân
  attendance: 'yes' | 'maybe' | 'no'; // Khả năng tham dự Lễ kỷ niệm
  supportOptions: string[]; // Khả năng đồng hành, hỗ trợ chương trình
  otherSupport?: string; // Nội dung khác...
  createdAt: string; // Ngày đăng ký
}

export interface FormStats {
  total: number;
  teachers: number;
  students: number;
  attendanceYes: number;
  attendanceMaybe: number;
  attendanceNo: number;
  supportFund: number;
  supportScholarship: number;
  supportMedia: number;
  supportAlumni: number;
  supportOther: number;
}
