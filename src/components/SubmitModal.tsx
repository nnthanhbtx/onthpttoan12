import React, { useEffect } from 'react';
import { TestResult } from '../types';
import { fireSubmissionConfetti } from '../utils/confetti';
import { soundFx } from '../utils/sound';
import { Sparkles, CheckCircle2, RefreshCw, Cloud } from 'lucide-react';

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: TestResult;
  onReview: () => void;
  onRestart: () => void;
  onSaveScore: (name: string) => void;
  currentExamTitle?: string;
  totalPartI?: number;
  totalPartII?: number;
  totalPartIII?: number;
  studentName?: string;
  className?: string;
  cloudSyncStatus?: 'idle' | 'sending' | 'synced' | 'error';
  onRetryCloudSync?: () => void;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({
  isOpen,
  onClose,
  result,
  onReview,
  onRestart,
  currentExamTitle = 'Đề 01',
  totalPartI = 12,
  totalPartII = 4,
  totalPartIII = 6,
  studentName = '',
  className = '',
  cloudSyncStatus = 'synced',
  onRetryCloudSync,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const cleanup = fireSubmissionConfetti(result.score);
    return () => {
      if (typeof cleanup === 'function') cleanup();
    };
  }, [isOpen, result.score]);

  if (!isOpen) return null;

  const minutes = Math.floor(result.timeSpentSeconds / 60);
  const seconds = result.timeSpentSeconds % 60;

  const handleReplayFireworks = () => {
    soundFx.playCelebration();
    fireSubmissionConfetti(result.score);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-[#0a1228] border-2 border-amber-400/80 rounded-xl p-5 shadow-2xl text-slate-100 flex flex-col gap-3.5 animate-in fade-in zoom-in duration-200 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center border-b border-slate-700/80 pb-3 relative">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#facc15] font-serif uppercase tracking-wider block">
              KẾT QUẢ BÀI THI
            </span>
            <button
              onClick={handleReplayFireworks}
              title="Bắn pháo hoa ăn mừng"
              className="p-1.5 rounded-full bg-amber-400/20 text-amber-300 hover:bg-amber-400 hover:text-black transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-sm"
            >
              <Sparkles size={18} className="animate-spin-slow" />
            </button>
          </div>
          <div className="mt-1 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#0d1e44] border border-amber-400/60 text-amber-300 text-xs font-bold">
            <span>📖 Đề thi:</span>
            <span className="text-white font-extrabold">{currentExamTitle}</span>
          </div>
          {studentName && (
            <p className="text-xs text-cyan-300 font-bold mt-1">
              Học sinh: <span className="text-white">{studentName}</span>{' '}
              {className ? `(Lớp ${className})` : ''}
            </p>
          )}
        </div>

        {/* Cloud Sync Status Banner to Teacher's App */}
        <div
          className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center justify-between gap-2 ${
            cloudSyncStatus === 'sending'
              ? 'bg-sky-950/80 border-sky-400/60 text-sky-200'
              : cloudSyncStatus === 'error'
              ? 'bg-rose-950/80 border-rose-400/70 text-rose-200'
              : 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {cloudSyncStatus === 'sending' ? (
              <RefreshCw size={15} className="animate-spin text-sky-300 shrink-0" />
            ) : cloudSyncStatus === 'error' ? (
              <Cloud size={15} className="text-rose-300 shrink-0" />
            ) : (
              <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
            )}
            <span>
              {cloudSyncStatus === 'sending'
                ? 'Đang đồng bộ kết quả tức thì về máy Giáo viên...'
                : cloudSyncStatus === 'error'
                ? 'Chưa gửi được lên Cloud (kiểm tra mạng Internet)'
                : 'Đã gửi kết quả bài làm tức thì về hệ thống Thống kê của Giáo viên!'}
            </span>
          </div>
          {cloudSyncStatus === 'error' && onRetryCloudSync && (
            <button
              type="button"
              onClick={onRetryCloudSync}
              className="px-2 py-1 rounded bg-amber-400 text-slate-950 font-black text-[11px] shrink-0 cursor-pointer"
            >
              Gửi lại
            </button>
          )}
        </div>

        {/* Score Display */}
        <div className="flex flex-col items-center justify-center bg-[#050a18] p-4 rounded-lg border border-amber-400/40 shadow-inner relative group">
          <span className="text-4xl font-extrabold text-[#facc15] tracking-tight drop-shadow-[0_0_12px_rgba(250,204,21,0.4)]">
            {result.score.toFixed(2)} / 10
          </span>
          <p className="text-xs text-emerald-400 font-bold mt-1">
            Thời gian làm bài: {minutes} phút {seconds} giây
          </p>
          <button
            onClick={handleReplayFireworks}
            className="mt-2 text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 underline underline-offset-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <span>🎉 Bắn lại pháo hoa ăn mừng</span>
          </button>
        </div>

        {/* Section Stats Breakdown */}
        <div className="bg-[#0f1a36] p-3 rounded-lg border border-[#1e345e] space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between items-center text-slate-200">
            <span>Phần I (Trắc nghiệm {totalPartI} câu):</span>
            <span className="font-bold text-amber-300">
              {result.totalCorrectPartI} / {totalPartI} đúng ({result.partIScore.toFixed(2)} điểm)
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-200">
            <span>Phần II (Đúng/Sai {totalPartII} câu):</span>
            <span className="font-bold text-amber-300">
              {result.totalCorrectPartII} / {totalPartII} đúng ({result.partIIScore.toFixed(2)} điểm)
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-200">
            <span>Phần III (Trả lời ngắn {totalPartIII} câu):</span>
            <span className="font-bold text-amber-300">
              {result.totalCorrectPartIII} / {totalPartIII} đúng ({result.partIIIScore.toFixed(2)} điểm)
            </span>
          </div>

          {/* Anti-cheat Proctoring Status */}
          <div className="pt-2 border-t border-slate-700/60 flex justify-between items-center">
            <span className="text-slate-300 flex items-center gap-1.5">
              <span>🛡️</span>
              <span>Giám sát rời màn hình / chuyển tab:</span>
            </span>
            {result.violationCount === 0 ? (
              <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/60 text-[11px] font-bold">
                0 lần (Trung thực)
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-500/80 text-[11px] font-bold animate-pulse">
                ⚠️ {result.violationCount} lần vi phạm
              </span>
            )}
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => {
              onReview();
              onClose();
            }}
            className="py-2.5 px-3 rounded-lg font-bold text-[#0f172a] text-xs uppercase bg-gradient-to-b from-[#fde047] to-[#eab308] hover:brightness-110 active:scale-95 transition-all shadow cursor-pointer"
          >
            XEM CHI TIẾT ĐÁP ÁN
          </button>

          <button
            onClick={() => {
              onRestart();
              onClose();
            }}
            className="py-2.5 px-3 rounded-lg font-bold text-white text-xs uppercase bg-gradient-to-b from-[#f43f5e] to-[#be123c] hover:brightness-110 active:scale-95 transition-all shadow cursor-pointer"
          >
            THI LẠI TỪ ĐẦU
          </button>
        </div>
      </div>
    </div>
  );
};
