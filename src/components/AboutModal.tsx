import React from 'react';
import { X, Shield, MapPin, Calendar, Globe, Building2, UserCheck } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-red-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-950 p-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-400 text-red-950">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-amber-300 uppercase tracking-tight">
                GIỚI THIỆU CÔNG AN XÃ PƠNG DRANG
              </h3>
              <p className="text-[11px] text-red-100">Xã Pơng Drang • Tỉnh Đắk Lắk</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-red-200 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-700">
          {/* Section 1: Overview */}
          <div className="p-3.5 bg-red-50/60 border border-red-200 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-red-950 text-xs sm:text-sm uppercase flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-700" />
              1. GIỚI THIỆU CHUNG
            </h4>
            <p className="leading-relaxed text-slate-700">
              Công an xã Pơng Drang là đơn vị Công an chính quy thuộc Công an tỉnh Đắk Lắk. Lực lượng Công an xã có trách nhiệm tham mưu cho Cấp ủy, Chính quyền địa phương và trực tiếp thực hiện công tác quản lý nhà nước về an ninh, trật tự, an toàn xã hội trên địa bàn xã Pơng Drang.
            </p>
          </div>

          {/* Section 2: Functions & Tasks */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm uppercase flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-amber-600" />
              2. CHỨC NĂNG & NHIỆM VỤ TRỌNG TÂM
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-slate-600 pl-1 leading-relaxed">
              <li>Nắm tình hình an ninh trật tự, phòng ngừa và đấu tranh chống tội phạm, tệ nạn xã hội.</li>
              <li>Quản lý cư trú, cấp Căn cước công dân và tài khoản Định danh điện tử (VNeID).</li>
              <li>Tuyên truyền, phổ biến giáo dục pháp luật và xây dựng phong trào Toàn dân bảo vệ an ninh Tổ quốc.</li>
              <li>Thực hiện công tác phòng cháy, chữa cháy và cứu nạn, cứu hộ tại địa bàn cơ sở.</li>
            </ul>
          </div>

          {/* Section 3: Reception Schedule */}
          <div className="p-3.5 bg-amber-50/80 border border-amber-300 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-amber-950 text-xs sm:text-sm uppercase flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-700" />
              3. LỊCH TIẾP CÔNG DÂN
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-amber-900">
              <div className="p-2 bg-white/80 rounded-xl border border-amber-200">
                <strong className="block font-bold">Thứ 2 đến Thứ 6:</strong>
                <span>Sáng: 07h30 - 11h30 | Chiều: 13h30 - 17h00</span>
              </div>
              <div className="p-2 bg-white/80 rounded-xl border border-amber-200">
                <strong className="block font-bold">Thứ 7:</strong>
                <span>Tiếp nhận & trả kết quả thủ tục HC buổi sáng (08h00 - 11h00)</span>
              </div>
            </div>
          </div>

          {/* Section 4: Contact & Office */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm uppercase flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-700" />
              4. ĐỊA CHỈ & THÔNG TIN LIÊN HỆ
            </h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-700">
              <p><strong>Địa chỉ trụ sở:</strong> Trụ sở Công an xã Pơng Drang, Tỉnh Đắk Lắk</p>
              <p><strong>Điện thoại trực ban:</strong> 0262 3876 113</p>
              <p><strong>Thư điện tử (Email):</strong> <span className="text-amber-700 font-bold">[CẬP NHẬT THÔNG TIN CHÍNH THỨC]</span></p>
              <p><strong>Ban chỉ huy Công an xã:</strong> <span className="text-amber-700 font-bold">[CẬP NHẬT THÔNG TIN CHÍNH THỨC]</span></p>
            </div>
          </div>

          {/* Section 5: Official Channels & PWA Info */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-blue-950 text-xs uppercase flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-700" />
              5. ỨNG DỤNG DI ĐỘNG PWA (PROGRESSIVE WEB APP)
            </h4>
            <p className="text-xs text-blue-900 leading-relaxed">
              Ứng dụng "Công an Pơng Drang" hỗ trợ đầy đủ chuẩn <strong>PWA</strong>. Quý dân có thể cài đặt trực tiếp lên Màn hình chính (Home Screen) trên điện thoại iOS (iPhone) và Android mà không cần tải từ cửa hàng ứng dụng.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-bold text-blue-950">
              <span className="px-2 py-1 bg-white rounded-lg border border-blue-200">📱 iOS & Android Ready</span>
              <span className="px-2 py-1 bg-white rounded-lg border border-blue-200">⚡ Hoạt động mượt mà & Offline</span>
              <span className="px-2 py-1 bg-white rounded-lg border border-blue-200">🔒 An toàn bảo mật</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
          <p className="text-[10px] text-slate-500 font-medium">Phiên bản PWA v1.0 • Công an xã Pơng Drang</p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl active:scale-95 transition-all"
          >
            Đóng trang giới thiệu
          </button>
        </div>
      </div>
    </div>
  );
};
