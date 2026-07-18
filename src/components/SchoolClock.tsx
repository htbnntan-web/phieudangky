import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, GraduationCap, Award } from 'lucide-react';

const schoolPhoenixYard = '/src/assets/images/school_yard_real_building_1784340638136.jpg';

// Helper function to project uniform angles onto a rounded rectangle (squircle)
function getRoundedRectPoint(angleRad: number, halfWidth: number, halfHeight: number, cornerRadius: number) {
  const theta = Math.PI / 2 - angleRad;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  
  let t = 0;
  if (Math.abs(cos) * halfHeight > Math.abs(sin) * halfWidth) {
    t = halfWidth / Math.abs(cos);
  } else {
    t = halfHeight / Math.abs(sin);
  }
  
  let x = t * cos;
  let y = t * sin;
  
  const cx = halfWidth - cornerRadius;
  const cy = halfHeight - cornerRadius;
  
  if (x > cx && y > cy) {
    const b = cx * cos + cy * sin;
    const c = cx * cx + cy * cy - cornerRadius * cornerRadius;
    const disc = b * b - c;
    if (disc >= 0) {
      t = b + Math.sqrt(disc);
      x = t * cos;
      y = t * sin;
    }
  } else if (x < -cx && y > cy) {
    const b = -cx * cos + cy * sin;
    const c = cx * cx + cy * cy - cornerRadius * cornerRadius;
    const disc = b * b - c;
    if (disc >= 0) {
      t = b + Math.sqrt(disc);
      x = t * cos;
      y = t * sin;
    }
  } else if (x < -cx && y < -cy) {
    const b = -cx * cos - cy * sin;
    const c = cx * cx + cy * cy - cornerRadius * cornerRadius;
    const disc = b * b - c;
    if (disc >= 0) {
      t = b + Math.sqrt(disc);
      x = t * cos;
      y = t * sin;
    }
  } else if (x > cx && y < -cy) {
    const b = cx * cos - cy * sin;
    const c = cx * cx + cy * cy - cornerRadius * cornerRadius;
    const disc = b * b - c;
    if (disc >= 0) {
      t = b + Math.sqrt(disc);
      x = t * cos;
      y = t * sin;
    }
  }
  
  return {
    x: 50 + x,
    y: 50 - y
  };
}

export default function SchoolClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  const daysOfWeek = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const dayName = daysOfWeek[time.getDay()];
  const dateStr = `${dayName}, ngày ${time.getDate()}/${time.getMonth() + 1}/${time.getFullYear()}`;

  const radH = (hourAngle * Math.PI) / 180;
  const radM = (minuteAngle * Math.PI) / 180;
  const radS = (secondAngle * Math.PI) / 180;

  const lenH = 17;
  const lenM = 26;
  const lenS = 31;

  const hHandX = 50 + lenH * Math.sin(radH);
  const hHandY = 50 - lenH * Math.cos(radH);

  const mHandX = 50 + lenM * Math.sin(radM);
  const mHandY = 50 - lenM * Math.cos(radM);

  const sHandX = 50 + lenS * Math.sin(radS);
  const sHandY = 50 - lenS * Math.cos(radS);

  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 * Math.PI) / 180;
    const isMajor = i % 5 === 0;
    const outer = getRoundedRectPoint(angle, 46, 46, 13);
    const inner = getRoundedRectPoint(
      angle, 
      isMajor ? 41 : 43.5, 
      isMajor ? 41 : 43.5, 
      isMajor ? 10 : 11.5
    );
    ticks.push({ x1: outer.x, y1: outer.y, x2: inner.x, y2: inner.y, isMajor });
  }

  const clockNumbers = [];
  for (let num = 1; num <= 12; num++) {
    const angle = (num * 30 * Math.PI) / 180;
    const pt = getRoundedRectPoint(angle, 34, 34, 9);
    clockNumbers.push({ val: num, x: pt.x, y: pt.y });
  }

  return (
    <div id="unified-school-card" className="w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 flex flex-col">
      
      {/* Top Section: Landscape School Clock with Real Background */}
      <div className="relative w-full h-[250px] sm:h-[285px] overflow-hidden group">
        {/* Background Image of the School Yard (No red scarves!) */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${schoolPhoenixYard})` }}
        />
        
        {/* Semi-transparent Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/45 via-red-900/40 to-black/60" />

        {/* Content Layout inside Landscape image */}
        <div className="absolute inset-0 flex items-center p-3.5 gap-3.5 z-10">
          
          {/* Left Side: Squircle Analog Clock Dial */}
          <div className="h-full aspect-square relative flex items-center justify-center shrink-0">
            {/* Glassmorphic backplate */}
            <div className="absolute inset-0 rounded-[24px] bg-white/20 backdrop-blur-[1px] border border-white/30 shadow-[inset_0_2px_8px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.15)]" />
            
            <svg className="w-full h-full relative z-10 select-none" viewBox="0 0 100 100">
              <rect x="2.5" y="2.5" width="95" height="95" rx="26" fill="none" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="0.8" />
              <rect x="3.5" y="3.5" width="93" height="93" rx="25" fill="none" stroke="rgba(15, 23, 42, 0.5)" strokeWidth="0.6" />

              {ticks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isMajor ? '#0f172a' : '#475569'}
                  strokeWidth={t.isMajor ? '1.5' : '0.8'}
                  strokeLinecap="round"
                />
              ))}

              {clockNumbers.map((num) => (
                <text
                  key={num.val}
                  x={num.x}
                  y={num.y + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                  paintOrder="stroke fill"
                  fontSize="9.5"
                  fontWeight="900"
                  className="font-sans select-none tracking-tighter"
                >
                  {num.val}
                </text>
              ))}

              {/* Central School Logo */}
              <g transform="translate(50, 50)" className="pointer-events-none">
                <circle cx="0" cy="0" r="16.5" fill="#1e3a8a" stroke="#ffffff" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="13.5" fill="#ffffff" />

                <path id="logoTextPathTop" d="M -11 0 A 11 11 0 0 1 11 0" fill="none" />
                <path id="logoTextPathBottom" d="M 11 0 A 11 11 0 0 1 -11 0" fill="none" />

                <text fontSize="2.1" fontWeight="bold" fill="#ffffff" className="tracking-widest">
                  <textPath href="#logoTextPathTop" startOffset="50%" textAnchor="middle">
                    SỞ GD & ĐT LÂM ĐỒNG
                  </textPath>
                </text>
                <text fontSize="2.1" fontWeight="bold" fill="#ffffff" className="tracking-widest">
                  <textPath href="#logoTextPathBottom" startOffset="50%" textAnchor="middle">
                    THPT HÀM THUẬN BẮC
                  </textPath>
                </text>

                <path d="M -5.5 -3.5 L 5.5 -3.5 L 0 5.5 Z" fill="#fef08a" stroke="#1d4ed8" strokeWidth="0.3" />
                <rect x="-3" y="-1.5" width="6" height="3.8" rx="0.3" fill="#ffffff" stroke="#1d4ed8" strokeWidth="0.2" />
                <line x1="0" y1="-1.5" x2="0" y2="2.3" stroke="#1d4ed8" strokeWidth="0.2" />
                <path d="M -0.4 -2.5 L 0.4 -2.5 L 0 1 Z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="0.2" />
                <path d="M -0.8 -2.5 Q 0 -5 0.8 -2.5 Q 0 -3.8 -0.8 -2.5" fill="#dc2626" />
                <text x="0" y="1" fontSize="1.8" fontWeight="bold" fill="#1e293b" textAnchor="middle">1976</text>
              </g>

              {/* Hands */}
              <line x1="50" y1="50" x2={hHandX} y2={hHandY} stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="50" y1="50" x2={50 - 4.5 * Math.sin(radH)} y2={50 + 4.5 * Math.cos(radH)} stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />

              <line x1="50" y1="50" x2={mHandX} y2={mHandY} stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="50" y1="50" x2={50 - 6 * Math.sin(radM)} y2={50 + 6 * Math.cos(radM)} stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />

              <line x1="50" y1="50" x2={sHandX} y2={sHandY} stroke="#dc2626" strokeWidth="0.7" strokeLinecap="round" />
              <line x1="50" y1="50" x2={50 - 8 * Math.sin(radS)} y2={50 + 8 * Math.cos(radS)} stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round" />

              <circle cx="50" cy="50" r="1.8" fill="#111827" stroke="#ffffff" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Right Side: Elegant branding and live clock stats */}
          <div className="flex-1 flex flex-col justify-between h-full py-2.5 text-white select-none">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-yellow-300 uppercase">
                  TRƯỜNG THPT
                </span>
              </div>
              
              <h4 className="text-base sm:text-lg font-black uppercase tracking-wide text-white leading-tight drop-shadow-md">
                Hàm Thuận Bắc
              </h4>
              <p className="text-xs sm:text-sm text-red-100 font-bold drop-shadow-sm uppercase tracking-wide">
                Mái trường 50 năm mến yêu
              </p>
            </div>

            <div className="bg-black/50 backdrop-blur-[4px] rounded-xl p-3 border border-white/10 shadow-xl mt-auto">
              <div className="text-xl sm:text-2xl font-black font-mono text-yellow-300 tracking-wider leading-none drop-shadow-md">
                {time.toLocaleTimeString('vi-VN')}
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-slate-200 mt-1.5 leading-none">
                {dateStr}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section: School Information Profile integrated directly */}
      <div className="bg-gradient-to-br from-red-800 to-red-950 text-white p-3.5 border-t border-red-950/40 relative overflow-hidden">
        {/* Ambient background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-500/10 rounded-full blur-xl" />

        <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-white/10">
          <Award className="w-4 h-4 text-yellow-400 shrink-0" />
          <div>
            <h3 className="text-[11px] font-black uppercase tracking-widest text-white leading-tight">THÔNG TIN TRƯỜNG HỌC</h3>
            <p className="text-[8px] text-red-200 font-bold uppercase tracking-wider">50 năm nghĩa tình thầy trò</p>
          </div>
        </div>

        <div className="space-y-2 text-[11px] text-left w-full text-red-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
            <div className="leading-none">
              <span className="font-bold text-white uppercase text-[9px] tracking-wide inline-block mr-1">Thành lập:</span>
              Năm 1976 tại Hàm Thuận Bắc, Bình Thuận
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
            <div className="leading-none">
              <span className="font-bold text-white uppercase text-[9px] tracking-wide inline-block mr-1">Địa chỉ:</span>
              Thôn Ma Lâm, Xã Hàm Thuận, Tỉnh Lâm Đồng
            </div>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
            <div className="leading-none">
              <span className="font-bold text-white uppercase text-[9px] tracking-wide inline-block mr-1">Sứ mệnh:</span>
              Tri ân Thầy Cô & kết nối các khóa cựu học sinh
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
