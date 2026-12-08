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
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [authError, setAuthError] = useState('');

  if (!isOpen) return null;

  const baseOrigin =
    typeof window !== 'undefined' &&
    window.location.origin &&
    !window.location.origin.includes('ais-dev-')
      ? window.location.origin
      : PUBLIC_SHARED_APP_URL;

  const selectedExamObj = exams.find(
    (e) => String(e.id) === selectedExamParam
  );

  const shareUrl =
    selectedExamParam === 'ALL'
      ? baseOrigin
      : `${baseOrigin}/?exam=${selectedExamParam}`;

  const invitationText =
    selectedExamParam === 'ALL'
      ? `📚 [ÔN THI THPT 2027 - KHỐI 12]\nCác em truy cập link sau để chọn đề, nhập Họ tên + Lớp và làm bài trực tuyến:\n👉 ${shareUrl}\n(Kết quả làm bài sẽ tự động gửi về hệ thống thống kê của giáo viên ngay khi nộp bài)`
      : `📚 [BÀI THI MÔN TOÁN KHỐI 12 - ${(selectedExamObj?.title || 'Đề thi').toUpperCase()}]\nCác em mở link sau, nhập đúng Họ và tên + Lớp rồi nhấn Bắt đầu làm bài:\n👉 ${shareUrl}\n⏱️ Thời gian: 90 phút (22 câu chuẩn cấu trúc 2027). Kết quả sẽ tự động lưu trực tiếp về máy giáo viên ngay khi nộp bài!`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleCopyInvitation = async () => {
    try {
      await navigator.clipboard.writeText(invitationText);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Fallback
    }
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
                GỬI LINK CHO KHỐI 12 & ĐỒNG BỘ KẾT QUẢ TỨC THÌ
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                Mọi bài nộp từ điện thoại/máy tính của học sinh sẽ tự động lưu tức thì về máy của thầy/cô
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
                      ? 'ĐANG BẬT ĐỒNG BỘ TỨC THÌ (REAL-TIME LIVE STREAM + CLOUD)'
                      : 'ĐANG KẾT NỐI ĐỒNG BỘ TRỰC TUYẾN'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Đã ghi nhận: <strong className="text-amber-300">{totalSubmissions} lượt nộp bài</strong> từ{' '}
                  <strong className="text-cyan-300">{totalStudents} học sinh</strong>
                  {lastSyncedTime
                    ? ` • Cập nhật lúc ${new Date(lastSyncedTime).toLocaleTimeString('vi-VN')}`
                    : ''}
                </p>
              </div>
            </div>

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

          {/* Step 1: Choose Exam & Copy Share Link */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-4 space-y-3">
            <div className="text-xs sm:text-sm font-extrabold text-[#facc15] uppercase tracking-wider flex items-center gap-2">
              <BookOpen size={16} />
              <span>1. CHỌN ĐỀ GIAO CHO HỌC SINH KHỐI 12 & LẤY LINK</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <label className="sm:col-span-4 text-xs font-bold text-slate-300">
                Chọn đề khi học sinh mở link:
              </label>
              <div className="sm:col-span-8">
                <select
                  value={selectedExamParam}
                  onChange={(e) => setSelectedExamParam(e.target.value)}
                  className="w-full bg-[#060d1f] border border-amber-400/70 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-amber-300 focus:outline-none cursor-pointer"
                >
                  <option value="ALL">
                    📚 Cho phép học sinh tự chọn trong tất cả {exams.length} đề
                  </option>
                  {exams.map((ex) => (
                    <option key={ex.id} value={String(ex.id)}>
                      🎯 Giao trực tiếp: {ex.title} ({ex.questions.length} câu)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Share URL Box */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase">
                Đường link gửi cho học sinh (Hoạt động trên mọi điện thoại iPhone/Android & Máy tính):
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 bg-[#050b1a] border border-[#1e345e] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-cyan-300 select-all focus:outline-none"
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
                  Mẫu tin nhắn gửi vào nhóm Zalo / Messenger các lớp 12:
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

          {/* Step 2: Firebase Cloud Permanent Backup */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                  <Cloud size={16} />
                  <span>2. LƯU TRỮ ĐÁM MÂY VĨNH VIỄN (FIREBASE CLOUD FIRESTORE)</span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Khi thầy/cô đăng nhập tài khoản Google trên máy của mình, toàn bộ bài nộp trực tiếp từ học sinh cả khối sẽ tự động được sao lưu vĩnh viễn lên cơ sở dữ liệu Firebase Cloud.
                </p>
              </div>
            </div>

            {authError && (
              <div className="p-2.5 rounded-lg bg-rose-950/90 border border-rose-500/60 text-rose-200 text-xs font-bold">
                {authError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#060d1f] border border-[#1e345e] rounded-xl p-3">
              {firebaseUser ? (
                <>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-emerald-300 font-black text-xs shrink-0">
                      ✓
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-emerald-300 truncate">
                        Đã kết nối Firebase Cloud: {firebaseUser.email}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Tất cả kết quả học sinh nộp về đang được tự động lưu vĩnh viễn vào Firestore.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleManualCloudSync}
                      disabled={isSyncingCloud}
                      className="px-3 py-1.5 rounded-lg bg-cyan-600/90 hover:bg-cyan-500 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <RefreshCw
                        size={13}
                        className={isSyncingCloud ? 'animate-spin' : ''}
                      />
                      <span>
                        {isSyncingCloud ? 'Đang đồng bộ...' : 'Đồng bộ Cloud ngay'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={onSignOutGoogle}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition"
                    >
                      <LogOut size={13} />
                      <span>Thoát</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-xs text-slate-300">
                    💡 <strong className="text-amber-300">Khuyến nghị cho Giáo viên:</strong> Nhấn đăng nhập Google (1 chạm) để kích hoạt sao lưu vĩnh viễn trên Cloud Firebase cho tài khoản của thầy/cô. (Học sinh làm bài <strong>không cần</strong> đăng nhập).
                  </div>
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:brightness-110 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow"
                  >
                    <LogIn size={15} />
                    <span>Đăng nhập Google Cloud</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Step 3: How it works guide */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-4 space-y-2 text-xs text-slate-300">
            <div className="font-extrabold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Users size={15} />
              <span>3. QUY TRÌNH TỰ ĐỘNG KHI HỌC SINH CẢ KHỐI 12 LÀM BÀI</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-slate-200 leading-relaxed">
              <li>
                <strong>Học sinh không cần tài khoản:</strong> Học sinh chỉ cần bấm vào link thầy/cô gửi trên Zalo/Messenger, nhập <strong>Lớp</strong> (VD: <code>12A1</code>, <code>12A2</code>...) và <strong>Họ và tên</strong> rồi làm bài.
              </li>
              <li>
                <strong>Cập nhật tức thì (0.5 giây):</strong> Ngay khi học sinh nhấn <strong>Nộp bài</strong>, điểm số (Tổng điểm, Điểm Phần I/II/III, Thời gian làm bài, Số lần vi phạm chuyển tab) sẽ tự động nhảy trực tiếp vào mục <strong>THỐNG KÊ</strong> và <strong>DANH SÁCH LỚP</strong> trên máy của thầy/cô mà không cần tải lại trang.
              </li>
              <li>
                <strong>Tự động phân loại theo lớp & theo đề:</strong> Thầy/cô mở mục <strong>THỐNG KÊ</strong> sẽ thấy ngay kết quả của từng học sinh thuộc từng lớp (12A1, 12A2...) và bảng điểm tổng hợp của từng đề (Đề 01 – Đề 17).
              </li>
            </ul>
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
