import React, { useState } from 'react';
import { Registration } from '../types';
import { motion } from 'motion/react';
import { User, GraduationCap, Calendar, Briefcase, MapPin, Phone, Mail, Facebook, Sparkles, CheckCircle2 } from 'lucide-react';

interface FormSectionProps {
  onAddRegistration: (reg: Omit<Registration, 'id' | 'createdAt'>) => void;
}

export default function FormSection({ onAddRegistration }: FormSectionProps) {
  // Form State
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'teacher' | 'student' | ''>('');
  const [yearsOfWorkOrStudy, setYearsOfWorkOrStudy] = useState('');
  const [currentJob, setCurrentJob] = useState('');
  const [currentAddress, setCurrentAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [facebookLink, setFacebookLink] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'maybe' | 'no' | ''>('');
  const [supportOptions, setSupportOptions] = useState<string[]>([]);
  const [otherSupport, setOtherSupport] = useState('');
  
  // UI States
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Available options
  const supportChoices = [
    'Đóng góp quỹ hỗ trợ tổ chức lễ',
    'Tài trợ học bổng cho học sinh nghèo vượt khó của trường',
    'Hỗ trợ công tác truyền thông, văn nghệ hoặc chụp ảnh sự kiện',
    'Tham gia Ban liên lạc cựu học sinh theo niên khóa'
  ];

  const handleCheckboxChange = (option: string) => {
    if (supportOptions.includes(option)) {
      setSupportOptions(supportOptions.filter(item => item !== option));
    } else {
      setSupportOptions([...supportOptions, option]);
    }
  };

  const validateStep = (currentStep: number) => {
    const stepErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!fullName.trim()) stepErrors.fullName = 'Họ và tên là bắt buộc';
      if (!role) stepErrors.role = 'Vui lòng chọn đối tượng tham gia';
      if (!yearsOfWorkOrStudy.trim()) {
        stepErrors.yearsOfWorkOrStudy = 'Niên khóa / Thời gian công tác là bắt buộc';
      }
    } else if (currentStep === 2) {
      if (!currentAddress.trim()) stepErrors.currentAddress = 'Địa chỉ hiện tại là bắt buộc';
      
      if (!phoneNumber.trim()) {
        stepErrors.phoneNumber = 'Số điện thoại là bắt buộc';
      } else {
        const phoneRegex = /^(0|84)[0-9]{9,10}$/;
        if (!phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
          stepErrors.phoneNumber = 'Số điện thoại không hợp lệ (ví dụ: 0912345678)';
        }
      }

      if (email.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          stepErrors.email = 'Địa chỉ email không đúng định dạng';
        }
      }

      if (facebookLink.trim()) {
        if (!facebookLink.startsWith('http://') && !facebookLink.startsWith('https://') && !facebookLink.includes('facebook.com')) {
          stepErrors.facebookLink = 'Đường dẫn Facebook chưa hợp lệ';
        }
      }
    } else if (currentStep === 3) {
      if (!attendance) stepErrors.attendance = 'Vui lòng chọn khả năng tham dự';
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      onAddRegistration({
        fullName: fullName.trim(),
        role: role as 'teacher' | 'student',
        yearsOfWorkOrStudy: yearsOfWorkOrStudy.trim(),
        currentJob: currentJob.trim() || undefined,
        currentAddress: currentAddress.trim(),
        phoneNumber: phoneNumber.trim(),
        email: email.trim() || undefined,
        facebookLink: facebookLink.trim() || undefined,
        attendance: attendance as 'yes' | 'maybe' | 'no',
        supportOptions: supportOptions,
        otherSupport: supportOptions.includes('Khác...') ? otherSupport.trim() : undefined
      });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetForm = () => {
    setFullName('');
    setRole('');
    setYearsOfWorkOrStudy('');
    setCurrentJob('');
    setCurrentAddress('');
    setPhoneNumber('');
    setEmail('');
    setFacebookLink('');
    setAttendance('');
    setSupportOptions([]);
    setOtherSupport('');
    setStep(1);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        id="registration-success-card"
        className="bg-white rounded-lg p-6 shadow-md border border-slate-200 max-w-2xl mx-auto text-center"
      >
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-700 border border-red-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        
        <h3 className="text-xl font-black text-slate-800 mb-3 uppercase tracking-wide">
          Đăng Ký Thành Công!
        </h3>
        
        <div className="space-y-3.5 text-slate-600 leading-relaxed mb-6 text-justify bg-slate-50 p-5 rounded border border-slate-200 text-xs">
          <p className="font-bold text-slate-800">
            Ban Tổ chức xin chân thành cảm ơn Quý Thầy Cô và các anh chị đã đăng ký thông tin.
          </p>
          <p>
            Thông tin của Anh/Chị sẽ được sử dụng nhằm phục vụ công tác kết nối cựu giáo viên, cựu học sinh và tổ chức các hoạt động Kỷ niệm 50 năm thành lập Trường THPT Hàm Thuận Bắc (1976–2026).
          </p>
          <p className="font-bold text-red-700">
            Kính chúc Quý Thầy Cô và Anh/Chị sức khỏe, hạnh phúc và thành công!
          </p>
          <p className="text-right font-medium text-slate-500 italic">
            Trân trọng cảm ơn!
          </p>
        </div>

        <button
          onClick={resetForm}
          className="px-6 py-2 bg-red-700 hover:bg-red-800 text-white rounded font-bold uppercase text-xs tracking-wider transition shadow flex items-center gap-1.5 mx-auto"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Gửi biểu mẫu mới
        </button>
      </motion.div>
    );
  }

  return (
    <div id="registration-form-card" className="bg-white rounded-lg shadow-md border border-slate-200 max-w-3xl mx-auto overflow-hidden">
      {/* Red/Gold accent banner */}
      <div className="bg-red-700 p-5 text-white relative border-b border-yellow-500">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="relative">
          <span className="inline-block px-2 py-0.5 bg-yellow-400 text-red-950 text-[9px] font-bold uppercase tracking-wider mb-2 rounded border border-yellow-300">
            1976 - 2026 • 50 NĂM PHÁT TRIỂN
          </span>
          <h2 className="text-lg font-black tracking-tight mb-1 uppercase leading-snug">
            Phiếu Đăng Ký Thông Tin Cựu Giáo Viên & Cựu Học Sinh
          </h2>
          <p className="text-red-100 text-xs font-semibold uppercase tracking-wide">
            Kỷ niệm 50 năm thành lập trường THPT Hàm Thuận Bắc (1976 - 2026)
          </p>
        </div>
      </div>

      {/* Form Introductory Text */}
      <div className="p-4 sm:p-5 pb-0">
        <div className="px-4 py-3 bg-white border-l-4 border-yellow-500 shadow-sm rounded-r border border-slate-200">
          <p className="text-xs leading-relaxed text-slate-600 text-justify">
            <strong>Kính gửi quý Thầy Cô và các anh chị cựu học sinh trường THPT Hàm Thuận Bắc,</strong> Hướng tới Kỷ niệm 50 năm thành lập trường (1976 - 2026), Ban liên lạc nhà trường triển khai thu thập thông tin nhằm kết nối các thế hệ và chuẩn bị chu đáo cho công tác tổ chức. Rất mong quý Thầy Cô và các anh chị dành ít phút để hoàn thành phiếu thông tin này. Xin trân trọng cảm ơn!
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between my-4 px-2">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                  step === s 
                    ? 'bg-red-700 text-white ring-4 ring-red-100' 
                    : step > s 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-slate-100 border border-slate-200 text-slate-400'
                }`}>
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                <span className={`text-[10px] mt-1.5 font-bold uppercase tracking-wide ${step === s ? 'text-red-700 font-extrabold' : 'text-slate-400'}`}>
                  {s === 1 ? 'Thông tin' : s === 2 ? 'Liên hệ' : 'Tham dự'}
                </span>
              </div>
              {s < 3 && (
                <div className="flex-1 h-[2px] mx-3 -mt-5 bg-slate-200 relative overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-600 to-red-700 transition-all duration-500" 
                    style={{ width: step > s ? '100%' : step === s ? '0%' : '0%' }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Form Fields */}
      <form onSubmit={handleSubmit} className="p-4 sm:p-5 pt-0">
        
        {/* STEP 1: GENERAL INFORMATION */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-4"
          >
            {/* Q1: Họ và tên */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-red-600" />
                1. Họ và tên <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                }}
                placeholder="Nguyễn Văn A"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.fullName ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.fullName && (
                <p className="text-[10px] font-bold text-red-600">{errors.fullName}</p>
              )}
            </div>

            {/* Q2: Đối tượng tham gia */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-red-600" />
                2. Đối tượng tham gia <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className={`flex items-center gap-2 px-3 py-2.5 rounded border cursor-pointer transition text-xs ${
                  role === 'teacher' 
                    ? 'border-red-500 bg-red-50/40 text-red-900 font-semibold shadow-sm' 
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}>
                  <input
                    type="radio"
                    name="role"
                    value="teacher"
                    checked={role === 'teacher'}
                    onChange={() => {
                      setRole('teacher');
                      if (errors.role) setErrors(prev => ({ ...prev, role: '' }));
                    }}
                    className="w-4 h-4 text-red-700 accent-red-700 border-slate-300"
                  />
                  <span>Cựu Giáo viên / CB-NV</span>
                </label>
                <label className={`flex items-center gap-2 px-3 py-2.5 rounded border cursor-pointer transition text-xs ${
                  role === 'student' 
                    ? 'border-red-500 bg-red-50/40 text-red-900 font-semibold shadow-sm' 
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}>
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={role === 'student'}
                    onChange={() => {
                      setRole('student');
                      if (errors.role) setErrors(prev => ({ ...prev, role: '' }));
                    }}
                    className="w-4 h-4 text-red-700 accent-red-700 border-slate-300"
                  />
                  <span>Cựu Học sinh</span>
                </label>
              </div>
              {errors.role && (
                <p className="text-[10px] font-bold text-red-600">{errors.role}</p>
              )}
            </div>

            {/* Q3: Niên khóa / Thời gian công tác */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-red-600" />
                3. Niên khóa / Thời gian công tác <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={yearsOfWorkOrStudy}
                onChange={(e) => {
                  setYearsOfWorkOrStudy(e.target.value);
                  if (errors.yearsOfWorkOrStudy) setErrors(prev => ({ ...prev, yearsOfWorkOrStudy: '' }));
                }}
                placeholder="Ví dụ: Khóa 2000 - 2003 hoặc Công tác từ năm 1990 - 2005"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.yearsOfWorkOrStudy ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.yearsOfWorkOrStudy && (
                <p className="text-[10px] font-bold text-red-600">{errors.yearsOfWorkOrStudy}</p>
              )}
            </div>

            {/* Q4: Đơn vị / Nghề nghiệp công tác hiện tại */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                4. Nghề nghiệp / Công tác hiện tại
              </label>
              <input
                type="text"
                value={currentJob}
                onChange={(e) => setCurrentJob(e.target.value)}
                placeholder="Ví dụ: Kỹ sư, Kinh doanh, Giáo viên nghỉ hưu, v.v."
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-red-500 outline-none transition"
              />
            </div>
          </motion.div>
        )}

        {/* STEP 2: CONTACT INFORMATION */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-4"
          >
            {/* Q5: Địa chỉ hiện tại */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                5. Địa chỉ hiện tại <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={currentAddress}
                onChange={(e) => {
                  setCurrentAddress(e.target.value);
                  if (errors.currentAddress) setErrors(prev => ({ ...prev, currentAddress: '' }));
                }}
                placeholder="Nhập địa chỉ cư trú hiện tại"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.currentAddress ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.currentAddress && (
                <p className="text-[10px] font-bold text-red-600">{errors.currentAddress}</p>
              )}
            </div>

            {/* Q6: Số điện thoại (Zalo) */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-red-600" />
                6. Số điện thoại (Zalo) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  if (errors.phoneNumber) setErrors(prev => ({ ...prev, phoneNumber: '' }));
                }}
                placeholder="Ví dụ: 0912345678"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.phoneNumber ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.phoneNumber && (
                <p className="text-[10px] font-bold text-red-600">{errors.phoneNumber}</p>
              )}
            </div>

            {/* Q7: Địa chỉ Email */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                7. Địa chỉ Email
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
                placeholder="vi_du@gmail.com"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.email ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.email && (
                <p className="text-[10px] font-bold text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Q8: Đường link Facebook cá nhân */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Facebook className="w-3.5 h-3.5 text-slate-500" />
                8. Link Facebook cá nhân
              </label>
              <input
                type="text"
                value={facebookLink}
                onChange={(e) => {
                  setFacebookLink(e.target.value);
                  if (errors.facebookLink) setErrors(prev => ({ ...prev, facebookLink: '' }));
                }}
                placeholder="https://facebook.com/username"
                className={`w-full text-sm px-3 py-2 border ${
                  errors.facebookLink ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-red-500'
                } rounded outline-none transition`}
              />
              {errors.facebookLink && (
                <p className="text-[10px] font-bold text-red-600">{errors.facebookLink}</p>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 3: ATTENDANCE & SUPPORT OPTIONS */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-4"
          >
            {/* Q9: Khả năng tham dự Lễ kỷ niệm trực tiếp */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-red-600" />
                9. Khả năng tham dự trực tiếp <span className="text-red-500">*</span>
              </label>
              <div className="space-y-1.5">
                {[
                  { value: 'yes', label: 'Chắc chắn tham dự' },
                  { value: 'maybe', label: 'Có thể tham dự (Sẽ xác nhận sau)' },
                  { value: 'no', label: 'Rất tiếc không thể tham dự trực tiếp' }
                ].map((option) => (
                  <label key={option.value} className={`flex items-center gap-2.5 p-2 rounded border cursor-pointer transition text-xs ${
                    attendance === option.value 
                      ? 'border-red-500 bg-red-50/40 text-red-900 font-semibold' 
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}>
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attendance === option.value}
                      onChange={() => {
                        setAttendance(option.value as 'yes' | 'maybe' | 'no');
                        if (errors.attendance) setErrors(prev => ({ ...prev, attendance: '' }));
                      }}
                      className="w-4 h-4 text-red-700 accent-red-700 border-slate-300"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.attendance && (
                <p className="text-[10px] font-bold text-red-600">{errors.attendance}</p>
              )}
            </div>

            {/* Q10: Khả năng đồng hành, hỗ trợ chương trình */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase flex flex-col">
                <span>10. Khả năng đồng hành & hỗ trợ</span>
              </label>
              <div className="space-y-1.5">
                {supportChoices.map((choice) => (
                  <label key={choice} className={`flex items-start gap-2.5 p-2 rounded border cursor-pointer transition text-xs ${
                    supportOptions.includes(choice)
                      ? 'border-red-500 bg-red-50/20 text-red-900 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}>
                    <input
                      type="checkbox"
                      checked={supportOptions.includes(choice)}
                      onChange={() => handleCheckboxChange(choice)}
                      className="w-4 h-4 mt-0.5 rounded text-red-700 accent-red-700 border-slate-300"
                    />
                    <span className="leading-tight">{choice}</span>
                  </label>
                ))}

                {/* Optional "Other" choice */}
                <label className={`flex flex-col gap-2 p-2 rounded border cursor-pointer transition text-xs ${
                  supportOptions.includes('Khác...')
                    ? 'border-red-500 bg-red-50/20 text-red-900 font-medium'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={supportOptions.includes('Khác...')}
                      onChange={() => handleCheckboxChange('Khác...')}
                      className="w-4 h-4 rounded text-red-700 accent-red-700 border-slate-300"
                    />
                    <span>Khác... (Vui lòng ghi rõ bên dưới)</span>
                  </div>
                  
                  {supportOptions.includes('Khác...') && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pl-6 pt-1"
                    >
                      <input
                        type="text"
                        value={otherSupport}
                        onChange={(e) => setOtherSupport(e.target.value)}
                        placeholder="Nội dung đóng góp, hỗ trợ khác..."
                        className="w-full px-3 py-1.5 rounded border border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-xs"
                      />
                    </motion.div>
                  )}
                </label>
              </div>
            </div>
          </motion.div>
        )}

        {/* Buttons / Controls */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded text-xs font-bold uppercase tracking-wider transition"
            >
              Quay lại
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-5 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-bold uppercase tracking-wider transition shadow"
            >
              Tiếp tục
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-2 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-bold uppercase tracking-wider transition shadow border border-yellow-500"
            >
              Gửi Đăng Ký
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
