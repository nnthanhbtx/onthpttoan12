import React, { useState } from 'react';
import {
  Share2,
  Copy,
  CheckCircle2,
  Cloud,
  LogIn,
  LogOut,
  Radio,
  BookOpen,
  Users,
  BarChart3,
  RefreshCw,
  Globe,
} from 'lucide-react';
import { ExamRecord } from '../types';
import { User } from '../lib/firebase';

interface ShareClassroomModalProps {
  isOpen: boolean;
  onClose: () => void;
  exams: ExamRecord[];
  currentExamId: number;
  firebaseUser: User | null;
  onSignInGoogle: () => Promise<void>;
  onSignOutGoogle: () => Promise<void>;
  onSyncAllToCloud: () => Promise<void>;
  isLiveConnected: boolean;
  totalSubmissions: number;
  totalStudents: number;
  lastSyncedTime?: number | null;
  onOpenStatistics: () => void;
}

const DEFAULT_VERCEL_URL = 'https://onthpttoan12.vercel.app';
const PUBLIC_SHARED_APP_URL =
  'https://ais-pre-uaoq2drxfxnjy2pkpe2lrh-696445825369.asia-southeast1.run.app';

export const ShareClassroomModal: React.FC<ShareClassroomModalProps> = ({
  isOpen,
  onClose,
  exams,
  currentExamId,
  firebaseUser,
  onSignInGoogle,
  onSignOutGoogle,
  onSyncAllToCloud,
  isLiveConnected,
  totalSubmissions,
  totalStudents,
  lastSyncedTime,
  onOpenStatistics,
}) => {
  const [selectedExamParam, setSelectedExamParam] = useState<string>(
    String(currentExamId)
  );
  const [customDomain, setCustomDomain] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('thpt2027_share_domain');
      if (saved && saved.trim()) return saved.trim();
      if (
        typeof window !== 'undefined' &&
        window.location.origin.includes('.vercel.app')
      ) {
        return window.location.origin;
      }
    } catch {}
    return DEFAULT_VERCEL_URL;
  });
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [authError, setAuthError] = useState('');

  if (!isOpen) return null;

  const cleanBaseOrigin = (customDomain || DEFAULT_VERCEL_URL)
    .trim()
    .replace(/\/+$/, '');

  const selectedExamObj = exams.find(
    (e) => String(e.id) === selectedExamParam
  );

  const shareUrl =
    selectedExamParam === 'ALL'
      ? cleanBaseOrigin
      : `${cleanBaseOrigin}/?exam=${selectedExamParam}`;

  const invitationText =
    selectedExamParam === 'ALL'
      ? `📚 [ÔN THI THPT 2027 - KHỐI 12]\nCác em truy cập link sau để chọn đề, nhập Họ tên + Lớp và làm bài trực tuyến:\n👉 ${shareUrl}\n(Kết quả làm bài sẽ tự động gửi về hệ thống thống kê của giáo viên ngay khi nộp bài)`
      : `📚 [BÀI THI MÔN TOÁN KHỐI 12 - ${(selectedExamObj?.title || 'Đề thi').toUpperCase()}]\nCác em mở link sau, nhập đúng Họ và tên + Lớp rồi nhấn Bắt đầu làm bài:\n👉 ${shareUrl}\n⏱️ Thời gian: 90 phút (22 câu chuẩn cấu trúc 2027). Kết quả sẽ tự động lưu trực tiếp về máy giáo viên ngay khi nộp bài!`;

  const handleDomainChange = (val: string) => {
    setCustomDomain(val);
    try {
      localStorage.setItem('thpt2027_share_domain', val);
    } catch {}
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {}
  };

  const handleCopyInvitation = async () => {
    try {
      await navigator.clipboard.writeText(invitationText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {}
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await onSignInGoogle();
    } catch (e: any) {
      setAuthError(
        e?.message || 'Không thể mở cửa sổ đăng nhập Google. Vui lòng thử lại.'
      );
    }
  };

  const handleManualCloudSync = async () => {
    setIsSyncingCloud(true);
    try {
      await onSyncAllToCloud();
    } finally {
      setTimeout(() => setIsSyncingCloud(false), 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-3xl max-h-[92vh] bg-[#081126] border-2 border-amber-400/80 rounded-2xl shadow-2xl text-slate-100 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0e1e42] via-[#132857] to-[#0e1e42] px-4 sm:px-6 py-3.5 border-b border-[#1e345e] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/15 border border-emerald-400/60 flex items-center justify-center text-emerald-300 shrink-0">
              <Share2 size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-black text-[#facc15] uppercase tracking-wider truncate">
                GỬI LINK VERCEL.APP CHO KHỐI 12 & ĐỒNG BỘ TỨC THÌ
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                Học sinh làm bài trên onthpttoan12.vercel.app → Kết quả tự động trả về Thống kê tức thì
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0 font-bold"
            title="Đóng"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Live Status Banner */}
          <div className="bg-[#0b1734] border border-emerald-500/50 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-emerald-300 flex items-center gap-1.5">
                  <Radio size={15} />
                  <span>
                    {isLiveConnected
                      ? 'ĐANG KẾT NỐI FIREBASE CLOUD REAL-TIME (TỰ ĐỘNG THU BÀI TỨC THÌ)'
                      : 'ĐANG ĐỒNG BỘ TRỰC TUYẾN FIREBASE CLOUD'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Đã thu về: <strong className="text-amber-300">{totalSubmissions} lượt nộp bài</strong> từ{' '}
                  <strong className="text-cyan-300">{totalStudents} học sinh</strong>
                  {lastSyncedTime
                    ? ` • Cập nhật lúc ${new Date(lastSyncedTime).toLocaleTimeString('vi-VN')}`
                    : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleManualCloudSync}
                disabled={isSyncingCloud}
                className="px-2.5 py-2 rounded-xl bg-cyan-600/90 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition"
                title="Đẩy dữ liệu hiện có trên máy lên Cloud"
              >
                <RefreshCw
                  size={13}
                  className={isSyncingCloud ? 'animate-spin' : ''}
                />
                <span>{isSyncingCloud ? 'Đang đồng bộ...' : 'Đồng bộ Cloud'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenStatistics();
                }}
                className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow"
              >
                <BarChart3 size={14} />
                <span>Xem Bảng Thống Kê</span>
              </button>
            </div>
          </div>

          {/* Step 1: Domain & Exam Link Selector */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-4 space-y-3">
            <div className="text-xs sm:text-sm font-extrabold text-[#facc15] uppercase tracking-wider flex items-center gap-2">
              <Globe size={16} />
              <span>1. LINK VERCEL.APP GỬI CHO HỌC SINH KHỐI 12 LÀM BÀI</span>
            </div>

            {/* Domain Switcher (Vercel vs AI Studio) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <label className="sm:col-span-4 text-xs font-bold text-slate-300">
                Tên miền gửi học sinh:
              </label>
              <div className="sm:col-span-8 flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleDomainChange(DEFAULT_VERCEL_URL)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer transition ${
                      cleanBaseOrigin === DEFAULT_VERCEL_URL
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-[#060d1f] text-slate-300 border-[#1e345e]'
                    }`}
                  >
                    🌐 onthpttoan12.vercel.app
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDomainChange(PUBLIC_SHARED_APP_URL)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer transition ${
                      cleanBaseOrigin === PUBLIC_SHARED_APP_URL
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-[#060d1f] text-slate-300 border-[#1e345e]'
                    }`}
                  >
                    ⚡ Link Google Cloud Run trực tiếp
                  </button>
                </div>
                <input
                  type="text"
                  value={customDomain}
                  onChange={(e) => handleDomainChange(e.target.value)}
                  placeholder="https://onthpttoan12.vercel.app"
                  className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-amber-400 rounded-lg px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Exam Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center pt-1">
              <label className="sm:col-span-4 text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <BookOpen size={14} className="text-amber-400" />
                <span>Chọn đề giao cho học sinh:</span>
              </label>
              <div className="sm:col-span-8">
                <select
                  value={selectedExamParam}
                  onChange={(e) => setSelectedExamParam(e.target.value)}
                  className="w-full bg-[#060d1f] border border-amber-400/70 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-amber-300 focus:outline-none cursor-pointer"
                >
                  <option value="ALL">
                    📚 Mở trang chủ (Cho học sinh chọn trong tất cả {exams.length} đề)
                  </option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={String(ex.id)}>
                      🎯 Vào thẳng: {ex.title} ({ex.questions.length} câu)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Final Share URL Box */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-emerald-300 uppercase">
                👉 Link gửi học sinh (Nhấn Sao chép để gửi qua Zalo / Messenger):
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 bg-[#050b1a] border border-emerald-500/60 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono font-bold text-emerald-300 select-all focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-b from-emerald-500 to-emerald-700 hover:brightness-110 border border-emerald-300 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow"
                >
                  {copiedLink ? (
                    <>
                      <CheckCircle2 size={15} />
                      <span>Đã sao chép Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>Sao chép Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Ready-to-send Zalo / Classroom message */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase">
                  Mẫu tin nhắn gửi vào nhóm Zalo các lớp 12:
                </span>
                <button
                  type="button"
                  onClick={handleCopyInvitation}
                  className="text-xs font-extrabold text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      <span className="text-emerald-400">Đã chép tin nhắn mẫu!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Sao chép toàn bộ tin nhắn</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-[#050b1a] border border-[#1e345e] rounded-xl p-3 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                {invitationText}
              </pre>
            </div>
          </div>

          {/* Step 2: How Vercel + Firebase Real-Time Sync Works */}
          <div className="bg-[#0b1734] border border-cyan-500/40 rounded-xl p-4 space-y-2.5 text-xs text-slate-200">
            <div className="font-extrabold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
              <Cloud size={16} />
              <span>2. CƠ CHẾ TỰ ĐỘNG TRẢ KẾT QUẢ TỪ VERCEL.APP VỀ MÁY THẦY/CÔ</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
              <li>
                <strong>Đã nhúng trực tiếp Firebase Cloud Database vào mã nguồn:</strong> Cả trang <code className="text-amber-300 font-bold">onthpttoan12.vercel.app</code> và ứng dụng trên máy thầy/cô đều kết nối chung vào cùng một cơ sở dữ liệu đám mây <strong>Firebase Firestore</strong> theo thời gian thực (<code className="text-emerald-300">onSnapshot</code>).
              </li>
              <li>
                <strong>Học sinh không cần đăng nhập:</strong> Khi học sinh mở <code className="text-amber-300">onthpttoan12.vercel.app</code> trên điện thoại, điền <strong>Họ tên + Lớp</strong> và bấm <strong>Nộp bài</strong>, điểm số được bắn thẳng lên Firebase Cloud và hiện ngay lập tức trong mục <strong>THỐNG KÊ</strong> trên máy của thầy/cô sau 0.3 giây!
              </li>
              <li>
                <strong>Lưu ý quan trọng khi cập nhật lên Vercel:</strong> Hãy cập nhật (Push/Deploy) bản code mới nhất này lên GitHub/Vercel của <code className="text-amber-300 font-bold">onthpttoan12.vercel.app</code> để trang Vercel có cấu hình Firebase Cloud mới nhất vừa kích hoạt.
              </li>
            </ul>
          </div>

          {/* Optional Google Account Link */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {authError && (
              <div className="text-rose-300 text-xs font-bold">{authError}</div>
            )}
            {firebaseUser ? (
              <div className="flex items-center justify-between w-full gap-2">
                <span className="text-xs text-emerald-300 font-bold">
                  ✓ Tài khoản Giáo viên đang kết nối: {firebaseUser.email}
                </span>
                <button
                  type="button"
                  onClick={onSignOutGoogle}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <LogOut size={12} />
                  <span>Thoát</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2">
                <span className="text-xs text-slate-300">
                  🔒 Hệ thống đã tự động đồng bộ mà <strong>không cần đăng nhập</strong>. (Tuỳ chọn: Đăng nhập Google cho giáo viên):
                </span>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <LogIn size={13} />
                  <span>Đăng nhập Google (Tuỳ chọn)</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#060d1f] px-4 sm:px-6 py-3 border-t border-[#1e345e] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-extrabold text-xs uppercase bg-slate-700 hover:bg-slate-600 text-white transition cursor-pointer"
          >
            ĐÓNG
          </button>
        </div>
      </div>
    </div>
  );
};
