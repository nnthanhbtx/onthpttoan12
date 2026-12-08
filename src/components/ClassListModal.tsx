import React, { useState, useMemo } from 'react';
import {
  Users,
  UserPlus,
  Trash2,
  Search,
  BarChart3,
  FolderPlus,
  CheckCircle2,
  ClipboardList,
  Play,
  GraduationCap,
} from 'lucide-react';
import { StudentRecord, LeaderboardEntry } from '../types';

interface ClassListModalProps {
  isOpen: boolean;
  onClose: () => void;
  classes: string[];
  students: StudentRecord[];
  submissions: LeaderboardEntry[];
  onAddClass: (className: string) => void;
  onDeleteClass: (className: string) => void;
  onAddStudent: (name: string, className: string, studentCode?: string) => void;
  onAddMultipleStudents: (names: string[], className: string) => void;
  onDeleteStudent: (studentId: string) => void;
  onSelectStudentForExam?: (name: string, className: string) => void;
  onOpenStudentStats?: (studentName: string, className: string) => void;
}

export const ClassListModal: React.FC<ClassListModalProps> = ({
  isOpen,
  onClose,
  classes,
  students,
  submissions,
  onAddClass,
  onDeleteClass,
  onAddStudent,
  onAddMultipleStudents,
  onDeleteStudent,
  onSelectStudentForExam,
  onOpenStudentStats,
}) => {
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('');
  const [newClassInput, setNewClassInput] = useState('');
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [batchText, setBatchText] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Merge explicitly created classes + classes from students + classes from submissions
  const allClasses = useMemo(() => {
    const set = new Set<string>();
    classes.forEach((c) => {
      if (c.trim()) set.add(c.trim());
    });
    students.forEach((s) => {
      if (s.className?.trim()) set.add(s.className.trim());
    });
    submissions.forEach((sub) => {
      if (sub.className?.trim()) set.add(sub.className.trim());
    });
    return Array.from(set).sort((a, b) =>
      a.localeCompare(b, 'vi', { numeric: true })
    );
  }, [classes, students, submissions]);

  // Merge registered students + students who submitted exams without prior registration
  const mergedStudents = useMemo(() => {
    const map = new Map<
      string,
      {
        id: string;
        name: string;
        className: string;
        isRegistered: boolean;
        attemptCount: number;
        distinctExamCount: number;
        avgScore: number;
        maxScore: number;
        lastAttemptDate?: number;
      }
    >();

    const makeKey = (name: string, cls: string) =>
      `${name.trim().toLowerCase()}__${(cls || 'Chưa phân lớp').trim().toLowerCase()}`;

    students.forEach((st) => {
      const key = makeKey(st.name, st.className);
      map.set(key, {
        id: st.id,
        name: st.name.trim(),
        className: st.className.trim() || 'Chưa phân lớp',
        isRegistered: true,
        attemptCount: 0,
        distinctExamCount: 0,
        avgScore: 0,
        maxScore: 0,
      });
    });

    // Aggregate submission stats per student
    const subGroups = new Map<string, LeaderboardEntry[]>();
    submissions.forEach((sub) => {
      const cls = sub.className?.trim() || 'Chưa phân lớp';
      const key = makeKey(sub.playerName, cls);
      if (!map.has(key)) {
        map.set(key, {
          id: `auto_${key}`,
          name: sub.playerName.trim(),
          className: cls,
          isRegistered: false,
          attemptCount: 0,
          distinctExamCount: 0,
          avgScore: 0,
          maxScore: 0,
        });
      }
      const list = subGroups.get(key) || [];
      list.push(sub);
      subGroups.set(key, list);
    });

    subGroups.forEach((list, key) => {
      const item = map.get(key);
      if (!item) return;
      const count = list.length;
      const sum = list.reduce((acc, s) => acc + s.score, 0);
      const max = list.reduce((acc, s) => Math.max(acc, s.score), 0);
      const lastDate = list.reduce((acc, s) => Math.max(acc, s.date || 0), 0);
      const distinctExams = new Set(list.map((s) => s.examTitle || 'Đề 01')).size;
      item.attemptCount = count;
      item.distinctExamCount = distinctExams;
      item.avgScore = count > 0 ? sum / count : 0;
      item.maxScore = max;
      item.lastAttemptDate = lastDate;
    });

    return Array.from(map.values()).sort((a, b) => {
      const clsCmp = a.className.localeCompare(b.className, 'vi', { numeric: true });
      if (clsCmp !== 0) return clsCmp;
      return a.name.localeCompare(b.name, 'vi');
    });
  }, [students, submissions]);

  const filteredStudents = useMemo(() => {
    return mergedStudents.filter((st) => {
      if (selectedClass !== 'ALL' && st.className.toLowerCase() !== selectedClass.toLowerCase()) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          st.name.toLowerCase().includes(q) ||
          st.className.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [mergedStudents, selectedClass, searchQuery]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 2800);
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    const cls = newClassInput.trim().toUpperCase();
    if (!cls) return;
    onAddClass(cls);
    setSelectedClass(cls);
    setNewStudentClass(cls);
    setNewClassInput('');
    showToast(`Đã thêm lớp ${cls}`);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const targetClass =
      (newStudentClass.trim() || (selectedClass !== 'ALL' ? selectedClass : '') || allClasses[0] || '12A1').toUpperCase();
    if (isBatchMode) {
      const lines = batchText
        .split(/\r?\n/)
        .map((line) => line.replace(/^\d+[\.\)\-\s]+/, '').trim())
        .filter(Boolean);
      if (lines.length === 0) return;
      onAddMultipleStudents(lines, targetClass);
      setBatchText('');
      showToast(`Đã thêm ${lines.length} học sinh vào lớp ${targetClass}`);
    } else {
      const name = newStudentName.trim();
      if (!name) return;
      onAddStudent(name, targetClass);
      setNewStudentName('');
      showToast(`Đã thêm học sinh "${name}" vào lớp ${targetClass}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#081126] border-2 border-amber-400/80 rounded-2xl shadow-2xl text-slate-100 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0e1e42] via-[#132857] to-[#0e1e42] px-4 sm:px-6 py-3.5 border-b border-[#1e345e] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/60 flex items-center justify-center text-amber-300 shrink-0">
              <Users size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-black text-[#facc15] uppercase tracking-wider truncate">
                QUẢN LÝ DANH SÁCH LỚP & HỌC SINH
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                Tổng cộng: <strong className="text-amber-300">{allClasses.length} lớp</strong> •{' '}
                <strong className="text-emerald-300">{mergedStudents.length} học sinh</strong>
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
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">
          {feedbackMsg && (
            <div className="bg-emerald-950/90 border border-emerald-400/70 text-emerald-200 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          {/* Top Class Pills & Add Class Form */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <GraduationCap size={16} />
                <span>DANH SÁCH CÁC LỚP HỌC ({allClasses.length})</span>
              </div>

              <form onSubmit={handleCreateClass} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={newClassInput}
                  onChange={(e) => setNewClassInput(e.target.value)}
                  placeholder="Tên lớp mới (VD: 12A1)..."
                  className="bg-[#060d1f] border border-[#1e345e] focus:border-amber-400 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none w-44 sm:w-48"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-b from-amber-400 to-amber-500 text-slate-950 font-extrabold text-xs flex items-center gap-1 hover:brightness-110 cursor-pointer shrink-0"
                >
                  <FolderPlus size={14} />
                  <span>Thêm lớp</span>
                </button>
              </form>
            </div>

            {/* Class Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedClass('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition cursor-pointer flex items-center gap-1.5 ${
                  selectedClass === 'ALL'
                    ? 'bg-[#facc15] text-slate-950 border-amber-300 shadow'
                    : 'bg-[#071026] text-slate-300 border-[#1e345e] hover:border-slate-500'
                }`}
              >
                <span>Tất cả các lớp</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">
                  {mergedStudents.length}
                </span>
              </button>

              {allClasses.map((cls) => {
                const count = mergedStudents.filter(
                  (s) => s.className.toLowerCase() === cls.toLowerCase()
                ).length;
                const isSelected = selectedClass.toLowerCase() === cls.toLowerCase();
                return (
                  <div
                    key={cls}
                    className={`inline-flex items-center rounded-lg border text-xs font-extrabold transition ${
                      isSelected
                        ? 'bg-[#facc15] text-slate-950 border-amber-300 shadow'
                        : 'bg-[#071026] text-slate-200 border-[#1e345e] hover:border-slate-500'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClass(cls);
                        setNewStudentClass(cls);
                      }}
                      className="px-2.5 py-1.5 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Lớp {cls}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                          isSelected ? 'bg-slate-900 text-amber-300' : 'bg-slate-800 text-amber-300'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                    {classes.includes(cls) && allClasses.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteClass(cls)}
                        className={`pr-2 pl-0.5 py-1.5 hover:text-rose-500 cursor-pointer ${
                          isSelected ? 'text-slate-800' : 'text-slate-500'
                        }`}
                        title={`Xoá lớp ${cls}`}
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Student Box (Single or Batch) */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 sm:p-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <UserPlus size={15} />
                <span>THÊM HỌC SINH VÀO DANH SÁCH LỚP</span>
              </div>

              <div className="flex items-center gap-1 bg-[#060d1f] p-1 rounded-lg border border-[#1e345e]">
                <button
                  type="button"
                  onClick={() => setIsBatchMode(false)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ${
                    !isBatchMode
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Thêm từng học sinh
                </button>
                <button
                  type="button"
                  onClick={() => setIsBatchMode(true)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition flex items-center gap-1 ${
                    isBatchMode
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <ClipboardList size={12} />
                  <span>Nhập nhanh cả lớp</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateStudent} className="space-y-2.5">
              {!isBatchMode ? (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      placeholder="Nhập họ và tên học sinh (VD: Nguyễn Văn An)..."
                      className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-emerald-400 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <input
                      type="text"
                      list="class-suggestions"
                      value={
                        newStudentClass ||
                        (selectedClass !== 'ALL' ? selectedClass : '')
                      }
                      onChange={(e) => setNewStudentClass(e.target.value)}
                      placeholder="Lớp (VD: 12A1)"
                      className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-emerald-400 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                    <datalist id="class-suggestions">
                      {allClasses.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full min-h-[36px] px-3 py-2 rounded-lg bg-gradient-to-b from-emerald-500 to-emerald-700 border border-emerald-400/60 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer shadow"
                    >
                      <UserPlus size={14} />
                      <span>Thêm học sinh</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="text-xs text-slate-300 font-semibold">
                      Chọn lớp để thêm danh sách:
                    </span>
                    <input
                      type="text"
                      list="class-suggestions"
                      value={
                        newStudentClass ||
                        (selectedClass !== 'ALL' ? selectedClass : '12A1')
                      }
                      onChange={(e) => setNewStudentClass(e.target.value)}
                      placeholder="Nhập tên lớp (VD: 12A1)"
                      className="bg-[#060d1f] border border-[#1e345e] focus:border-emerald-400 rounded-lg px-3 py-1.5 text-xs text-white w-40 focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={batchText}
                    onChange={(e) => setBatchText(e.target.value)}
                    placeholder={`Dán danh sách họ tên học sinh (mỗi dòng 1 học sinh):\nNguyễn Văn An\nTrần Thị Bình\nLê Hoàng Cường`}
                    className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-emerald-400 rounded-lg p-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-gradient-to-b from-emerald-500 to-emerald-700 border border-emerald-400/60 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:brightness-110 cursor-pointer shadow"
                  >
                    <UserPlus size={14} />
                    <span>Lưu toàn bộ danh sách vào lớp</span>
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Search & Student Table */}
          <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#facc15]">
                DANH SÁCH HỌC SINH{' '}
                {selectedClass !== 'ALL' ? `LỚP ${selectedClass}` : 'TẤT CẢ CÁC LỚP'}{' '}
                ({filteredStudents.length} học sinh)
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm tên học sinh, lớp..."
                  className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-amber-400 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs sm:text-sm bg-[#071026] rounded-xl border border-dashed border-[#1e345e]">
                Chưa có học sinh nào trong danh sách này. Hãy thêm học sinh ở khung phía trên!
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#1e345e]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#060d1f] text-slate-300 border-b border-[#1e345e] text-[11px] uppercase tracking-wider">
                      <th className="py-2.5 px-3 font-extrabold text-center w-12">STT</th>
                      <th className="py-2.5 px-3 font-extrabold">Họ và tên học sinh</th>
                      <th className="py-2.5 px-3 font-extrabold text-center">Lớp</th>
                      <th className="py-2.5 px-3 font-extrabold text-center">Số lượt thi</th>
                      <th className="py-2.5 px-3 font-extrabold text-center">Điểm TB</th>
                      <th className="py-2.5 px-3 font-extrabold text-center">Cao nhất</th>
                      <th className="py-2.5 px-3 font-extrabold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1e345e]/60">
                    {filteredStudents.map((st, idx) => (
                      <tr
                        key={st.id}
                        className="bg-[#08122c] hover:bg-[#0e1e45] transition-colors"
                      >
                        <td className="py-2.5 px-3 text-center font-mono text-slate-400 font-bold">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-white">
                          <div className="flex items-center gap-2">
                            <span>{st.name}</span>
                            {st.attemptCount > 0 && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-semibold">
                                Đã làm {st.distinctExamCount} đề
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="px-2 py-0.5 rounded-md bg-indigo-950/90 border border-indigo-400/50 text-indigo-200 font-bold text-xs">
                            {st.className}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-200">
                          {st.attemptCount}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-extrabold">
                          {st.attemptCount > 0 ? (
                            <span className="text-amber-300">
                              {st.avgScore.toFixed(2)} đ
                            </span>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-extrabold">
                          {st.attemptCount > 0 ? (
                            <span className="text-emerald-400">
                              {st.maxScore.toFixed(2)} đ
                            </span>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {onSelectStudentForExam && (
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectStudentForExam(st.name, st.className);
                                  onClose();
                                }}
                                className="px-2 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                                title="Chọn học sinh này để bắt đầu làm bài"
                              >
                                <Play size={11} className="fill-current" />
                                <span>Làm bài</span>
                              </button>
                            )}
                            {onOpenStudentStats && (
                              <button
                                type="button"
                                onClick={() => {
                                  onOpenStudentStats(st.name, st.className);
                                }}
                                className="px-2 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/60 text-amber-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                                title="Xem thống kê kết quả của học sinh này"
                              >
                                <BarChart3 size={12} />
                                <span>Kết quả</span>
                              </button>
                            )}
                            {st.isRegistered && (
                              <button
                                type="button"
                                onClick={() => onDeleteStudent(st.id)}
                                className="p-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-700 text-rose-300 hover:text-white border border-rose-500/40 cursor-pointer transition"
                                title="Xoá học sinh khỏi danh sách"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#060d1f] px-4 sm:px-6 py-3 border-t border-[#1e345e] flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-400">
            💡 Học sinh khi bắt đầu làm bài sẽ tự động được đồng bộ vào Danh sách lớp & Thống kê.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-extrabold text-xs uppercase bg-slate-700 hover:bg-slate-600 text-white transition cursor-pointer shrink-0"
          >
            ĐÓNG
          </button>
        </div>
      </div>
    </div>
  );
};
