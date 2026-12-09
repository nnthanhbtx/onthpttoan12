import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, ShieldCheck, Lock, Users, Shuffle } from 'lucide-react';
import { StudentRecord } from '../types';

interface StartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStart: (name: string, className: string) => void;
  currentExamTitle?: string;
  currentExamCode?: string;
  totalQuestions?: number;
  onOpenExamBank?: () => void;
  onOpenClassList?: () => void;
  initialName?: string;
  initialClassName?: string;
  classes?: string[];
  students?: StudentRecord[];
}

export const StartModal: React.FC<StartModalProps> = ({
  isOpen,
  onClose,
  onStart,
  currentExamTitle = 'Đề 01',
  currentExamCode = '2701',
  totalQuestions = 22,
  onOpenExamBank,
  onOpenClassList,
  initialName = '',
  initialClassName = '',
  classes = [],
  students = [],
}) => {
  const [name, setName] = useState(initialName);
  const [className, setClassName] = useState(initialClassName);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialName) setName(initialName);
      if (initialClassName) setClassName(initialClassName);
      setError('');
    }
  }, [isOpen, initialName, initialClassName]);

  const availableClasses = useMemo(() => {
    const set = new Set<string>();
    classes.forEach((c) => c.trim() && set.add(c.trim()));
    students.forEach((s) => s.className?.trim() && set.add(s.className.trim()));
    return Array.from(set).sort((a, b) =>
      a.localeCompare(b, 'vi', { numeric: true })
    );
  }, [classes, students]);

  const studentsInSelectedClass = useMemo(() => {
    if (!className.trim()) return students;
    return students.filter(
      (s) => s.className.trim().toLowerCase() === className.trim().toLowerCase()
    );
  }, [students, className]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Vui lòng nhập họ và tên');
      return;
    }
    if (!className.trim()) {
      setError('Vui lòng nhập lớp');
      return;
    }
    setError('');
    onStart(name.trim(), className.trim().toUpperCase());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-150">
      <div className="bg-[#0f172a] border border-amber-400/80 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative text-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-4 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-900 hover:text-black hover:bg-amber-300 rounded-full w-8 h-8 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
          <h2 className="text-xl font-black text-slate-900 text-center font-serif tracking-wide">
            THÔNG TIN THÍ SINH
          </h2>
          <p className="text-xs font-semibold text-slate-900/80 text-center mt-1">
            Vui lòng điền hoặc chọn học sinh từ danh sách lớp để làm bài
          </p>
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Active Exam Badge */}
          <div className="p-3 rounded-xl bg-[#09132c] border border-[#1e345e] space-y-2 shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
                  ĐỀ GỐC & MÃ ĐỀ ĐƯỢC PHÁT TỰ ĐỘNG:
                </span>
                <div className="font-extrabold text-sm text-white flex items-center gap-1.5 flex-wrap mt-0.5">
                  <BookOpen size={14} className="text-amber-400 shrink-0" />
                  <span>{currentExamTitle}</span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono font-black text-xs flex items-center gap-1 shadow">
                    <Shuffle size={11} />
                    <span>MÃ ĐỀ {currentExamCode}</span>
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium block mt-0.5">
                  {totalQuestions} câu hỏi (Phần I, II, III) • Thời gian: 90 phút
                </span>
              </div>

              {onOpenExamBank && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenExamBank();
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-indigo-900/80 border border-indigo-500/60 hover:bg-indigo-800 text-indigo-200 text-xs font-bold shrink-0 transition-colors cursor-pointer"
                  title="Mở ngân hàng đề để chọn đề thi khác"
                >
                  Đổi đề khác
                </button>
              )}
            </div>
            <div className="pt-1.5 border-t border-[#1e345e]/80 text-[10px] text-cyan-300 font-medium leading-snug">
              🎲 Đề gốc được tự động trộn thành 4 mã đề (<strong>2701 • 2702 • 2703 • 2704</strong>). Hai học sinh chọn cùng đề gốc liên tiếp nhau sẽ tự động nhận 2 mã đề khác nhau.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs sm:text-sm font-semibold text-slate-300">
                  Lớp học *
                </label>
                {onOpenClassList && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenClassList();
                    }}
                    className="text-[11px] font-bold text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Users size={12} />
                    <span>Mở Danh sách lớp</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                list="start-modal-class-list"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-600 rounded-lg px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                placeholder="Nhập hoặc chọn lớp (Ví dụ: 12A1)"
              />
              <datalist id="start-modal-class-list">
                {availableClasses.map((cls) => (
                  <option key={cls} value={cls} />
                ))}
              </datalist>
              {availableClasses.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                  {availableClasses.slice(0, 6).map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setClassName(cls)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold border cursor-pointer transition ${
                        className.trim().toLowerCase() === cls.toLowerCase()
                          ? 'bg-amber-400 text-slate-950 border-amber-300'
                          : 'bg-[#09132c] text-slate-300 border-[#1e345e] hover:border-amber-400/50'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-slate-300 mb-1">
                Họ và tên thí sinh *
              </label>
              <input
                type="text"
                list="start-modal-student-list"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-600 rounded-lg px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                placeholder="Nhập hoặc chọn tên học sinh..."
                autoFocus
              />
              <datalist id="start-modal-student-list">
                {studentsInSelectedClass.map((st) => (
                  <option key={st.id} value={st.name}>
                    Lớp {st.className}
                  </option>
                ))}
              </datalist>
            </div>

            {/* Strict Exam Rules Notice */}
            <div className="bg-indigo-950/70 border border-indigo-500/50 rounded-xl p-3 space-y-2 text-[11px] text-indigo-200">
              <div className="flex items-start gap-2">
                <Lock size={14} className="text-amber-400 shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong className="text-amber-300">Chốt đáp án lần đầu duy nhất:</strong> Khi đã chọn phương án (hoặc chốt đáp số), lựa chọn sẽ khóa cố định và <strong>không thể thay đổi</strong>.
                </p>
              </div>
              <div className="flex items-start gap-2 pt-1.5 border-t border-indigo-500/30">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong className="text-emerald-300">Giám sát vi phạm nghiêm ngặt:</strong> Cấm chuyển tab, rời cửa sổ thi, sao chép đề hoặc mở công cụ hệ thống. Vi phạm đủ <strong>5 lần</strong> sẽ tự động thu bài.
                </p>
              </div>
            </div>

            {error && (
              <p className="text-rose-400 text-xs font-bold">{error}</p>
            )}

            <button
              type="submit"
              className="mt-1 w-full py-2.5 sm:py-3 px-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-900 font-extrabold rounded-xl transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs sm:text-sm"
            >
              <span>🚀</span> BẮT ĐẦU LÀM BÀI
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
