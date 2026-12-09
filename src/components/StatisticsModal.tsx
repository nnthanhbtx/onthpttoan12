import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart3,
  UserCheck,
  FileText,
  Search,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Trash2,
  Play,
  Download,
  RefreshCw,
} from 'lucide-react';
import { LeaderboardEntry, StudentRecord, ExamRecord } from '../types';
import { stripExamCodeFromTitle, extractExamCodeFromTitle } from '../lib/examCodeMixer';

interface StatisticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissions: LeaderboardEntry[];
  students: StudentRecord[];
  classes: string[];
  examHistory: ExamRecord[];
  initialTab?: 'BY_STUDENT' | 'BY_EXAM';
  initialStudentFilter?: { name: string; className: string } | null;
  onSelectExamToTake?: (exam: ExamRecord) => void;
  onClearAllSubmissions?: () => void;
  onRefreshCloud?: () => Promise<void>;
  isLiveConnected?: boolean;
}

export const StatisticsModal: React.FC<StatisticsModalProps> = ({
  isOpen,
  onClose,
  submissions,
  students,
  classes,
  examHistory,
  initialTab = 'BY_STUDENT',
  initialStudentFilter = null,
  onSelectExamToTake,
  onClearAllSubmissions,
  onRefreshCloud,
  isLiveConnected = true,
}) => {
  const [activeTab, setActiveTab] = useState<'BY_STUDENT' | 'BY_EXAM'>(initialTab);
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [expandedStudentKey, setExpandedStudentKey] = useState<string | null>(null);
  const [selectedExamTitle, setSelectedExamTitle] = useState<string>('ALL');
  const [confirmClear, setConfirmClear] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (initialStudentFilter) {
        const key = `${initialStudentFilter.name.trim().toLowerCase()}__${(
          initialStudentFilter.className || 'Chưa phân lớp'
        )
          .trim()
          .toLowerCase()}`;
        setExpandedStudentKey(key);
        setSelectedClass('ALL');
        setStudentSearch(initialStudentFilter.name);
      }
      setConfirmClear(false);
    }
  }, [isOpen, initialTab, initialStudentFilter]);

  const formatDuration = (sec: number) => {
    const m = Math.floor((sec || 0) / 60);
    const s = (sec || 0) % 60;
    return `${m}p ${s.toString().padStart(2, '0')}s`;
  };

  const formatDate = (ts: number) => {
    try {
      const d = new Date(ts);
      return d.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  // All available classes
  const allClasses = useMemo(() => {
    const set = new Set<string>();
    classes.forEach((c) => c.trim() && set.add(c.trim()));
    students.forEach((s) => s.className?.trim() && set.add(s.className.trim()));
    submissions.forEach((sub) => sub.className?.trim() && set.add(sub.className.trim()));
    return Array.from(set).sort((a, b) =>
      a.localeCompare(b, 'vi', { numeric: true })
    );
  }, [classes, students, submissions]);

  // 1. AGGREGATION BY STUDENT ("Kết quả làm bài theo từng học sinh")
  const studentStatsList = useMemo(() => {
    const makeKey = (name: string, cls: string) =>
      `${name.trim().toLowerCase()}__${(cls || 'Chưa phân lớp').trim().toLowerCase()}`;

    const map = new Map<
      string,
      {
        key: string;
        name: string;
        className: string;
        attempts: LeaderboardEntry[];
        attemptCount: number;
        distinctExamCount: number;
        avgScore: number;
        maxScore: number;
        minScore: number;
        totalTimeSeconds: number;
        totalViolations: number;
        lastDate: number;
      }
    >();

    // Include all students from Danh sách lớp
    students.forEach((st) => {
      const cls = st.className?.trim() || 'Chưa phân lớp';
      const key = makeKey(st.name, cls);
      if (!map.has(key)) {
        map.set(key, {
          key,
          name: st.name.trim(),
          className: cls,
          attempts: [],
          attemptCount: 0,
          distinctExamCount: 0,
          avgScore: 0,
          maxScore: 0,
          minScore: 0,
          totalTimeSeconds: 0,
          totalViolations: 0,
          lastDate: 0,
        });
      }
    });

    // Include all submissions
    submissions.forEach((sub) => {
      const cls = sub.className?.trim() || 'Chưa phân lớp';
      const key = makeKey(sub.playerName || 'Học sinh', cls);
      if (!map.has(key)) {
        map.set(key, {
          key,
          name: (sub.playerName || 'Học sinh').trim(),
          className: cls,
          attempts: [],
          attemptCount: 0,
          distinctExamCount: 0,
          avgScore: 0,
          maxScore: 0,
          minScore: 0,
          totalTimeSeconds: 0,
          totalViolations: 0,
          lastDate: 0,
        });
      }
      map.get(key)!.attempts.push(sub);
    });

    // Compute per-student metrics
    map.forEach((item) => {
      // Sort attempts newest first
      item.attempts.sort((a, b) => (b.date || 0) - (a.date || 0));
      const count = item.attempts.length;
      item.attemptCount = count;
      if (count > 0) {
        const scores = item.attempts.map((a) => a.score);
        item.avgScore = scores.reduce((s, v) => s + v, 0) / count;
        item.maxScore = Math.max(...scores);
        item.minScore = Math.min(...scores);
        item.totalTimeSeconds = item.attempts.reduce(
          (s, a) => s + (a.timeSpentSeconds || 0),
          0
        );
        item.totalViolations = item.attempts.reduce(
          (s, a) => s + (a.violationCount || 0),
          0
        );
        item.lastDate = Math.max(...item.attempts.map((a) => a.date || 0));
        item.distinctExamCount = new Set(
          item.attempts.map((a) => stripExamCodeFromTitle(a.examTitle || 'Đề 01'))
        ).size;
      }
    });

    return Array.from(map.values()).sort((a, b) => {
      if (b.avgScore !== a.avgScore) return b.avgScore - a.avgScore;
      if (b.attemptCount !== a.attemptCount) return b.attemptCount - a.attemptCount;
      return a.name.localeCompare(b.name, 'vi');
    });
  }, [students, submissions]);

  const filteredStudentStats = useMemo(() => {
    return studentStatsList.filter((item) => {
      if (
        selectedClass !== 'ALL' &&
        item.className.toLowerCase() !== selectedClass.toLowerCase()
      ) {
        return false;
      }
      if (studentSearch.trim()) {
        const q = studentSearch.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.className.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [studentStatsList, selectedClass, studentSearch]);

  // 2. AGGREGATION BY EXAM ("Kết quả làm bài của từng đề")
  const examStatsList = useMemo(() => {
    const map = new Map<
      string,
      {
        examId?: number;
        examTitle: string;
        questionCount: number;
        attempts: LeaderboardEntry[];
        attemptCount: number;
        uniqueStudentCount: number;
        avgScore: number;
        maxScore: number;
        minScore: number;
        avgPartI: number;
        avgPartII: number;
        avgPartIII: number;
        passCount: number; // >= 5.0
        goodCount: number; // >= 6.5 && < 8.0
        excellentCount: number; // >= 8.0
        belowPassCount: number; // < 5.0
      }
    >();

    // Seed with all exams in examHistory (Đề 01 -> Đề 17+)
    examHistory.forEach((ex) => {
      map.set(ex.title.trim(), {
        examId: ex.id,
        examTitle: ex.title.trim(),
        questionCount: ex.questions?.length || 22,
        attempts: [],
        attemptCount: 0,
        uniqueStudentCount: 0,
        avgScore: 0,
        maxScore: 0,
        minScore: 0,
        avgPartI: 0,
        avgPartII: 0,
        avgPartIII: 0,
        passCount: 0,
        goodCount: 0,
        excellentCount: 0,
        belowPassCount: 0,
      });
    });

    // Group submissions by examTitle (and filter by selectedClass if active)
    submissions.forEach((sub) => {
      if (
        selectedClass !== 'ALL' &&
        (sub.className || 'Chưa phân lớp').trim().toLowerCase() !==
          selectedClass.toLowerCase()
      ) {
        return;
      }
      const title = stripExamCodeFromTitle(sub.examTitle || 'Đề 01');
      if (!map.has(title)) {
        map.set(title, {
          examId: sub.examId,
          examTitle: title,
          questionCount: 22,
          attempts: [],
          attemptCount: 0,
          uniqueStudentCount: 0,
          avgScore: 0,
          maxScore: 0,
          minScore: 0,
          avgPartI: 0,
          avgPartII: 0,
          avgPartIII: 0,
          passCount: 0,
          goodCount: 0,
          excellentCount: 0,
          belowPassCount: 0,
        });
      }
      map.get(title)!.attempts.push(sub);
    });

    // Compute metrics for each exam
    map.forEach((exStat) => {
      // Sort attempts by highest score, then lowest time
      exStat.attempts.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (a.timeSpentSeconds || 0) - (b.timeSpentSeconds || 0);
      });
      const count = exStat.attempts.length;
      exStat.attemptCount = count;
      if (count > 0) {
        const scores = exStat.attempts.map((a) => a.score);
        exStat.avgScore = scores.reduce((s, v) => s + v, 0) / count;
        exStat.maxScore = Math.max(...scores);
        exStat.minScore = Math.min(...scores);
        exStat.uniqueStudentCount = new Set(
          exStat.attempts.map(
            (a) =>
              `${a.playerName.trim().toLowerCase()}__${(a.className || '').trim().toLowerCase()}`
          )
        ).size;

        const p1List = exStat.attempts.filter((a) => a.partIScore !== undefined);
        const p2List = exStat.attempts.filter((a) => a.partIIScore !== undefined);
        const p3List = exStat.attempts.filter((a) => a.partIIIScore !== undefined);

        exStat.avgPartI =
          p1List.length > 0
            ? p1List.reduce((s, a) => s + (a.partIScore || 0), 0) / p1List.length
            : 0;
        exStat.avgPartII =
          p2List.length > 0
            ? p2List.reduce((s, a) => s + (a.partIIScore || 0), 0) / p2List.length
            : 0;
        exStat.avgPartIII =
          p3List.length > 0
            ? p3List.reduce((s, a) => s + (a.partIIIScore || 0), 0) / p3List.length
            : 0;

        exStat.passCount = scores.filter((s) => s >= 5.0).length;
        exStat.excellentCount = scores.filter((s) => s >= 8.0).length;
        exStat.goodCount = scores.filter((s) => s >= 6.5 && s < 8.0).length;
        exStat.belowPassCount = scores.filter((s) => s < 5.0).length;
      }
    });

    return Array.from(map.values());
  }, [examHistory, submissions, selectedClass]);

  const activeExamStat = useMemo(() => {
    if (selectedExamTitle === 'ALL') return null;
    return (
      examStatsList.find((e) => e.examTitle === selectedExamTitle) || null
    );
  }, [examStatsList, selectedExamTitle]);

  // Overall global metrics
  const overallMetrics = useMemo(() => {
    const filteredSubs =
      selectedClass === 'ALL'
        ? submissions
        : submissions.filter(
            (s) =>
              (s.className || 'Chưa phân lớp').trim().toLowerCase() ===
              selectedClass.toLowerCase()
          );
    const totalAttempts = filteredSubs.length;
    const avgScore =
      totalAttempts > 0
        ? filteredSubs.reduce((acc, s) => acc + s.score, 0) / totalAttempts
        : 0;
    const maxScore =
      totalAttempts > 0
        ? filteredSubs.reduce((acc, s) => Math.max(acc, s.score), 0)
        : 0;
    const activeStudents = filteredStudentStats.length;
    return {
      totalAttempts,
      avgScore,
      maxScore,
      activeStudents,
    };
  }, [submissions, selectedClass, filteredStudentStats]);

  const handleExportExcelCsv = () => {
    const escapeCsv = (val: unknown) => {
      const str = String(val ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows: string[] = [];
    rows.push(
      [
        'STT',
        'Họ và tên học sinh',
        'Lớp',
        'Đề thi',
        'Tổng điểm (10đ)',
        'Điểm Phần I (3đ)',
        'Điểm Phần II (4đ)',
        'Điểm Phần III (3đ)',
        'Số câu đúng Phần I (/12)',
        'Số câu đúng Phần II (/4)',
        'Số câu đúng Phần III (/6)',
        'Thời gian làm bài',
        'Số lần vi phạm rời màn hình',
        'Thời điểm nộp bài',
      ]
        .map(escapeCsv)
        .join(',')
    );

    const listToExport =
      selectedClass === 'ALL'
        ? submissions
        : submissions.filter(
            (s) =>
              (s.className || 'Chưa phân lớp').trim().toLowerCase() ===
              selectedClass.toLowerCase()
          );

    listToExport.forEach((sub, index) => {
      rows.push(
        [
          index + 1,
          sub.playerName || 'Học sinh',
          sub.className || '12A1',
          sub.examTitle || 'Đề 01',
          (sub.score || 0).toFixed(2),
          (sub.partIScore ?? 0).toFixed(2),
          (sub.partIIScore ?? 0).toFixed(2),
          (sub.partIIIScore ?? 0).toFixed(2),
          sub.totalCorrectPartI ?? 0,
          sub.totalCorrectPartII ?? 0,
          sub.totalCorrectPartIII ?? 0,
          formatDuration(sub.timeSpentSeconds || 0),
          sub.violationCount || 0,
          formatDate(sub.date || Date.now()),
        ]
          .map(escapeCsv)
          .join(',')
      );
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Thong_Ke_Ket_Qua_Toan12_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-6xl max-h-[92vh] bg-[#081126] border-2 border-amber-400/80 rounded-2xl shadow-2xl text-slate-100 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0e1e42] via-[#132857] to-[#0e1e42] px-4 sm:px-6 py-3.5 border-b border-[#1e345e] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/60 flex items-center justify-center text-amber-300 shrink-0">
              <BarChart3 size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-xl font-black text-[#facc15] uppercase tracking-wider truncate">
                  THỐNG KÊ KẾT QUẢ HỌC TẬP & ĐỀ THI
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border flex items-center gap-1 ${
                    isLiveConnected
                      ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-300'
                      : 'bg-slate-800 border-slate-600 text-slate-300'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isLiveConnected ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'
                    }`}
                  />
                  <span>CLOUD LIVE • TỐI ĐA 5.000 LƯỢT TRỰC TIẾP</span>
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                Tự động cập nhật tức thì từ link onthpttoan12.vercel.app ngay sau khi học sinh bấm Nộp bài
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onRefreshCloud && (
              <button
                type="button"
                onClick={async () => {
                  setIsRefreshing(true);
                  await onRefreshCloud();
                  setIsRefreshing(false);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-sky-950/80 hover:bg-sky-900 border border-sky-400/60 text-sky-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                title="Làm mới dữ liệu từ Firebase Cloud ngay lập tức"
              >
                <RefreshCw size={13} className={isRefreshing ? 'animate-spin' : ''} />
                <span className="hidden sm:inline">Đồng bộ Cloud</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportExcelCsv}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-400/60 text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
              title="Tải file Excel (.CSV) toàn bộ bảng điểm về máy tính"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Xuất Excel (.CSV)</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0 font-bold"
              title="Đóng"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Top 2 Main Sub-Menu Tabs inside Thống Kê */}
        <div className="bg-[#060d1f] px-3 sm:px-6 pt-3 pb-2.5 border-b border-[#1e345e] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('BY_STUDENT')}
              className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 border transition cursor-pointer ${
                activeTab === 'BY_STUDENT'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-[#0b1734] text-slate-300 border-[#1e345e] hover:border-amber-400/50 hover:text-white'
              }`}
            >
              <UserCheck size={16} className="shrink-0" />
              <span>1. Kết quả làm bài theo từng học sinh</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('BY_EXAM')}
              className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 border transition cursor-pointer ${
                activeTab === 'BY_EXAM'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-[#0b1734] text-slate-300 border-[#1e345e] hover:border-amber-400/50 hover:text-white'
              }`}
            >
              <FileText size={16} className="shrink-0" />
              <span>2. Kết quả làm bài của từng đề</span>
            </button>
          </div>

          {/* Class Filter Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-slate-400 whitespace-nowrap">
              Lọc theo lớp:
            </span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-[#0b1734] border border-amber-400/60 rounded-lg px-3 py-1.5 text-xs font-bold text-amber-300 focus:outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả các lớp ({allClasses.length})</option>
              {allClasses.map((cls) => (
                <option key={cls} value={cls}>
                  Lớp {cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4">
          {/* Summary KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-slate-400 font-semibold uppercase">
                Tổng số học sinh
              </span>
              <span className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5">
                {overallMetrics.activeStudents}
              </span>
            </div>
            <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-slate-400 font-semibold uppercase">
                Tổng số lượt làm bài
              </span>
              <span className="text-xl sm:text-2xl font-black text-cyan-300 font-mono mt-0.5">
                {overallMetrics.totalAttempts}
              </span>
            </div>
            <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-slate-400 font-semibold uppercase">
                Điểm trung bình chung
              </span>
              <span className="text-xl sm:text-2xl font-black text-amber-300 font-mono mt-0.5">
                {overallMetrics.totalAttempts > 0
                  ? `${overallMetrics.avgScore.toFixed(2)} đ`
                  : '—'}
              </span>
            </div>
            <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 flex flex-col">
              <span className="text-[11px] text-slate-400 font-semibold uppercase">
                Điểm cao nhất
              </span>
              <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-0.5">
                {overallMetrics.totalAttempts > 0
                  ? `${overallMetrics.maxScore.toFixed(2)} đ`
                  : '—'}
              </span>
            </div>
          </div>

          {/* =====================================================================
              TAB 1: KẾT QUẢ LÀM BÀI THEO TỪNG HỌC SINH
             ===================================================================== */}
          {activeTab === 'BY_STUDENT' && (
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0b1734] border border-[#1e345e] rounded-xl p-3">
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <UserCheck size={16} />
                    <span>BẢNG KẾT QUẢ LÀM BÀI THEO TỪNG HỌC SINH</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Nhấp vào từng học sinh để xem chi tiết điểm số của từng đề đã làm và tiến độ hoàn thành 17 đề ôn tập.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Tìm học sinh theo tên hoặc lớp..."
                    className="w-full bg-[#060d1f] border border-[#1e345e] focus:border-amber-400 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              {filteredStudentStats.length === 0 ? (
                <div className="text-center py-10 bg-[#0b1734] border border-dashed border-[#1e345e] rounded-xl text-slate-400 text-xs sm:text-sm">
                  Chưa có dữ liệu học sinh hoặc kết quả làm bài. Hãy thêm học sinh trong mục Danh sách lớp hoặc bắt đầu làm bài thi!
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredStudentStats.map((st, idx) => {
                    const isExpanded = expandedStudentKey === st.key;
                    const completedExamMap = new Map<string, number>();
                    st.attempts.forEach((a) => {
                      const t = stripExamCodeFromTitle(a.examTitle || 'Đề 01');
                      const prevBest = completedExamMap.get(t) ?? -1;
                      if (a.score > prevBest) completedExamMap.set(t, a.score);
                    });

                    return (
                      <div
                        key={st.key}
                        className={`rounded-xl border transition-all overflow-hidden ${
                          isExpanded
                            ? 'bg-[#0c1a3a] border-amber-400/80 shadow-lg'
                            : 'bg-[#0b1734] border-[#1e345e] hover:border-slate-500'
                        }`}
                      >
                        {/* Student Summary Row */}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedStudentKey(isExpanded ? null : st.key)
                          }
                          className="w-full p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-8 h-8 rounded-xl font-mono font-black text-xs flex items-center justify-center shrink-0 ${
                                idx === 0 && st.attemptCount > 0
                                  ? 'bg-amber-400 text-slate-950'
                                  : idx === 1 && st.attemptCount > 0
                                  ? 'bg-slate-300 text-slate-950'
                                  : idx === 2 && st.attemptCount > 0
                                  ? 'bg-orange-500 text-white'
                                  : 'bg-[#060d1f] text-slate-300 border border-[#1e345e]'
                              }`}
                            >
                              {idx + 1}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-extrabold text-sm sm:text-base text-white">
                                  {st.name}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-indigo-950 border border-indigo-400/50 text-indigo-200 font-bold text-[11px]">
                                  Lớp {st.className}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]">
                                  Đã làm {st.distinctExamCount}/{examHistory.length} đề ({st.attemptCount} lượt)
                                </span>
                                {st.totalViolations > 0 && (
                                  <span className="px-2 py-0.5 rounded-md bg-rose-950 border border-rose-500/60 text-rose-300 font-bold text-[10px]">
                                    ⚠️ {st.totalViolations} vi phạm
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                {st.attemptCount > 0
                                  ? `Lần nộp gần nhất: ${formatDate(st.lastDate)} • Tổng thời gian làm: ${formatDuration(st.totalTimeSeconds)}`
                                  : 'Chưa có lượt nộp bài nào'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#1e345e]/60 shrink-0">
                            <div className="text-center">
                              <div className="text-[10px] text-slate-400 uppercase font-bold">
                                Điểm TB
                              </div>
                              <div className="font-mono font-black text-sm sm:text-base text-amber-300">
                                {st.attemptCount > 0
                                  ? `${st.avgScore.toFixed(2)}đ`
                                  : '—'}
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-[10px] text-slate-400 uppercase font-bold">
                                Cao nhất
                              </div>
                              <div className="font-mono font-black text-sm sm:text-base text-emerald-400">
                                {st.attemptCount > 0
                                  ? `${st.maxScore.toFixed(2)}đ`
                                  : '—'}
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-[10px] text-slate-400 uppercase font-bold">
                                Thấp nhất
                              </div>
                              <div className="font-mono font-bold text-sm sm:text-base text-slate-300">
                                {st.attemptCount > 0
                                  ? `${st.minScore.toFixed(2)}đ`
                                  : '—'}
                              </div>
                            </div>

                            <div className="w-7 h-7 rounded-lg bg-[#060d1f] border border-[#1e345e] flex items-center justify-center text-amber-300">
                              {isExpanded ? (
                                <ChevronUp size={16} />
                              ) : (
                                <ChevronDown size={16} />
                              )}
                            </div>
                          </div>
                        </button>

                        {/* Expanded Student Detail: All Exam Attempts + Progress Across All 17 Exams */}
                        {isExpanded && (
                          <div className="p-3 sm:p-4 bg-[#071026] border-t border-[#1e345e] space-y-4">
                            {/* Exam Progress Matrix across all exams */}
                            <div className="space-y-2">
                              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center justify-between">
                                <span>
                                  TIẾN ĐỘ LÀM CÁC ĐỀ TRONG NGÂN HÀNG ({st.distinctExamCount}/{examHistory.length} ĐỀ)
                                </span>
                              </div>
                              <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-1.5">
                                {examHistory.map((ex) => {
                                  const best = completedExamMap.get(ex.title.trim());
                                  const done = best !== undefined;
                                  return (
                                    <div
                                      key={ex.id}
                                      className={`p-2 rounded-lg border text-center flex flex-col items-center justify-center ${
                                        done
                                          ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-200'
                                          : 'bg-[#0b1734] border-[#1e345e] text-slate-400'
                                      }`}
                                    >
                                      <span className="text-[11px] font-extrabold truncate max-w-full">
                                        {ex.title}
                                      </span>
                                      {done ? (
                                        <span className="text-xs font-mono font-black text-amber-300 mt-0.5">
                                          {best.toFixed(2)}đ
                                        </span>
                                      ) : (
                                        <span className="text-[10px] text-slate-500 mt-0.5">
                                          Chưa làm
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Detailed History Table of Student's Submissions */}
                            <div className="space-y-2">
                              <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                                LỊCH SỬ CHI TIẾT TỪNG LẦN LÀM BÀI CỦA {st.name.toUpperCase()} ({st.attempts.length} LƯỢT)
                              </div>

                              {st.attempts.length === 0 ? (
                                <div className="text-xs text-slate-400 italic py-3">
                                  Học sinh này chưa nộp bài thi nào.
                                </div>
                              ) : (
                                <div className="overflow-x-auto rounded-xl border border-[#1e345e]">
                                  <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                      <tr className="bg-[#040a1c] text-slate-300 border-b border-[#1e345e] text-[11px] uppercase">
                                        <th className="py-2 px-3 font-extrabold">Lần</th>
                                        <th className="py-2 px-3 font-extrabold">Đề thi</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Tổng điểm</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Phần I (3đ)</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Phần II (4đ)</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Phần III (3đ)</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Thời gian</th>
                                        <th className="py-2 px-3 font-extrabold text-center">Vi phạm</th>
                                        <th className="py-2 px-3 font-extrabold text-right">Thời điểm nộp</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#1e345e]/60">
                                      {st.attempts.map((att, aIdx) => (
                                        <tr
                                          key={att.id || aIdx}
                                          className="bg-[#09142e] hover:bg-[#0f2048]"
                                        >
                                          <td className="py-2 px-3 font-mono text-slate-400 font-bold">
                                            #{st.attempts.length - aIdx}
                                          </td>
                                          <td className="py-2 px-3 font-extrabold text-amber-300">
                                            📖 {att.examTitle || 'Đề 01'}
                                          </td>
                                          <td className="py-2 px-3 text-center font-mono font-black text-emerald-400 text-sm">
                                            {att.score.toFixed(2)} đ
                                          </td>
                                          <td className="py-2 px-3 text-center font-mono text-slate-200">
                                            {att.partIScore !== undefined
                                              ? `${att.partIScore.toFixed(2)}đ (${att.totalCorrectPartI ?? 0}/12)`
                                              : '—'}
                                          </td>
                                          <td className="py-2 px-3 text-center font-mono text-slate-200">
                                            {att.partIIScore !== undefined
                                              ? `${att.partIIScore.toFixed(2)}đ`
                                              : '—'}
                                          </td>
                                          <td className="py-2 px-3 text-center font-mono text-slate-200">
                                            {att.partIIIScore !== undefined
                                              ? `${att.partIIIScore.toFixed(2)}đ (${att.totalCorrectPartIII ?? 0}/6)`
                                              : '—'}
                                          </td>
                                          <td className="py-2 px-3 text-center font-mono text-slate-300">
                                            {formatDuration(att.timeSpentSeconds)}
                                          </td>
                                          <td className="py-2 px-3 text-center">
                                            {att.violationCount && att.violationCount > 0 ? (
                                              <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/50 text-[10px] font-bold">
                                                {att.violationCount} lần
                                              </span>
                                            ) : (
                                              <span className="text-emerald-400 text-[11px] font-semibold">
                                                0 (Hợp lệ)
                                              </span>
                                            )}
                                          </td>
                                          <td className="py-2 px-3 text-right font-mono text-slate-400 text-[11px]">
                                            {formatDate(att.date)}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* =====================================================================
              TAB 2: KẾT QUẢ LÀM BÀI CỦA TỪNG ĐỀ
             ===================================================================== */}
          {activeTab === 'BY_EXAM' && (
            <div className="space-y-4">
              {/* Exam Selector Pills */}
              <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 sm:p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <BookOpen size={16} />
                      <span>THỐNG KÊ KẾT QUẢ LÀM BÀI CỦA TỪNG ĐỀ ({examStatsList.length} ĐỀ)</span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Chọn một đề thi bất kỳ để xem phổ điểm và bảng xếp hạng chi tiết các học sinh đã làm đề đó.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setSelectedExamTitle('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition cursor-pointer ${
                      selectedExamTitle === 'ALL'
                        ? 'bg-[#facc15] text-slate-950 border-amber-300 shadow'
                        : 'bg-[#071026] text-slate-300 border-[#1e345e] hover:border-slate-500'
                    }`}
                  >
                    Tổng quan tất cả {examStatsList.length} đề
                  </button>

                  {examStatsList.map((ex) => {
                    const isSelected = selectedExamTitle === ex.examTitle;
                    return (
                      <button
                        key={ex.examTitle}
                        type="button"
                        onClick={() => setSelectedExamTitle(ex.examTitle)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold border transition cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#facc15] text-slate-950 border-amber-300 shadow'
                            : ex.attemptCount > 0
                            ? 'bg-emerald-950/60 text-emerald-200 border-emerald-500/50 hover:border-emerald-400'
                            : 'bg-[#071026] text-slate-300 border-[#1e345e] hover:border-slate-500'
                        }`}
                      >
                        <span>{ex.examTitle}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                            isSelected
                              ? 'bg-slate-900 text-amber-300'
                              : ex.attemptCount > 0
                              ? 'bg-emerald-800 text-white'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {ex.attemptCount} lượt
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Overview Table of All Exams when selectedExamTitle === 'ALL' */}
              {selectedExamTitle === 'ALL' && (
                <div className="bg-[#0b1734] border border-[#1e345e] rounded-xl p-3 sm:p-4 space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#facc15]">
                    BẢNG TỔNG HỢP KẾT QUẢ CỦA TỪNG ĐỀ THI
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-[#1e345e]">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#060d1f] text-slate-300 border-b border-[#1e345e] text-[11px] uppercase">
                          <th className="py-2.5 px-3 font-extrabold">Tên đề thi</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Số lượt làm</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Số học sinh</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Điểm TB</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Cao nhất</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Thấp nhất</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Đạt (≥ 5đ)</th>
                          <th className="py-2.5 px-3 font-extrabold text-center">Giỏi (≥ 8đ)</th>
                          <th className="py-2.5 px-3 font-extrabold text-right">Chi tiết</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1e345e]/60">
                        {examStatsList.map((ex) => {
                          const passRate =
                            ex.attemptCount > 0
                              ? Math.round((ex.passCount / ex.attemptCount) * 100)
                              : 0;
                          const excRate =
                            ex.attemptCount > 0
                              ? Math.round((ex.excellentCount / ex.attemptCount) * 100)
                              : 0;
                          return (
                            <tr
                              key={ex.examTitle}
                              className="bg-[#08122c] hover:bg-[#0e1e45] transition-colors"
                            >
                              <td className="py-2.5 px-3 font-extrabold text-amber-300">
                                📖 {ex.examTitle}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono font-bold text-white">
                                {ex.attemptCount}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono text-slate-300">
                                {ex.uniqueStudentCount}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono font-extrabold text-amber-300">
                                {ex.attemptCount > 0 ? `${ex.avgScore.toFixed(2)} đ` : '—'}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono font-extrabold text-emerald-400">
                                {ex.attemptCount > 0 ? `${ex.maxScore.toFixed(2)} đ` : '—'}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono text-slate-300">
                                {ex.attemptCount > 0 ? `${ex.minScore.toFixed(2)} đ` : '—'}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono text-xs">
                                {ex.attemptCount > 0 ? (
                                  <span className="text-cyan-300 font-bold">
                                    {ex.passCount}/{ex.attemptCount} ({passRate}%)
                                  </span>
                                ) : (
                                  <span className="text-slate-500">—</span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono text-xs">
                                {ex.attemptCount > 0 ? (
                                  <span className="text-emerald-300 font-bold">
                                    {ex.excellentCount}/{ex.attemptCount} ({excRate}%)
                                  </span>
                                ) : (
                                  <span className="text-slate-500">—</span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedExamTitle(ex.examTitle)}
                                  className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/60 text-amber-300 text-xs font-bold cursor-pointer transition"
                                >
                                  Xem kết quả đề
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Detailed View for a Single Selected Exam */}
              {activeExamStat && (
                <div className="bg-[#0b1734] border border-amber-400/70 rounded-xl p-3 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1e345e]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs uppercase">
                          CHI TIẾT ĐỀ THI
                        </span>
                        <h4 className="text-base sm:text-lg font-black text-[#facc15] uppercase">
                          {activeExamStat.examTitle}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        Tổng số lượt làm bài: <strong className="text-white">{activeExamStat.attemptCount} lượt</strong> • Số học sinh tham gia: <strong className="text-emerald-300">{activeExamStat.uniqueStudentCount} học sinh</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {onSelectExamToTake && (
                        <button
                          type="button"
                          onClick={() => {
                            const found = examHistory.find(
                              (e) => e.title.trim() === activeExamStat.examTitle
                            );
                            if (found) {
                              onSelectExamToTake(found);
                              onClose();
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-gradient-to-b from-emerald-500 to-emerald-700 border border-emerald-400 text-white font-extrabold text-xs flex items-center gap-1.5 cursor-pointer shadow"
                        >
                          <Play size={13} className="fill-current" />
                          <span>Mở đề này để làm bài</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedExamTitle('ALL')}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                      >
                        ← Xem tất cả các đề
                      </button>
                    </div>
                  </div>

                  {/* Exam Score Breakdown & Distribution Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="bg-[#071026] border border-[#1e345e] rounded-xl p-3">
                      <div className="text-[11px] text-slate-400 font-bold uppercase">
                        Điểm TB của {activeExamStat.examTitle}
                      </div>
                      <div className="text-xl font-black font-mono text-amber-300 mt-0.5">
                        {activeExamStat.attemptCount > 0
                          ? `${activeExamStat.avgScore.toFixed(2)} / 10`
                          : '—'}
                      </div>
                    </div>
                    <div className="bg-[#071026] border border-[#1e345e] rounded-xl p-3">
                      <div className="text-[11px] text-slate-400 font-bold uppercase">
                        Cao nhất / Thấp nhất
                      </div>
                      <div className="text-xl font-black font-mono text-emerald-400 mt-0.5">
                        {activeExamStat.attemptCount > 0
                          ? `${activeExamStat.maxScore.toFixed(2)}đ / ${activeExamStat.minScore.toFixed(2)}đ`
                          : '—'}
                      </div>
                    </div>
                    <div className="bg-[#071026] border border-[#1e345e] rounded-xl p-3">
                      <div className="text-[11px] text-slate-400 font-bold uppercase">
                        Điểm TB từng phần (I / II / III)
                      </div>
                      <div className="text-xs sm:text-sm font-black font-mono text-cyan-300 mt-1">
                        {activeExamStat.attemptCount > 0
                          ? `P.I: ${activeExamStat.avgPartI.toFixed(2)} | P.II: ${activeExamStat.avgPartII.toFixed(2)} | P.III: ${activeExamStat.avgPartIII.toFixed(2)}`
                          : '—'}
                      </div>
                    </div>
                    <div className="bg-[#071026] border border-[#1e345e] rounded-xl p-3">
                      <div className="text-[11px] text-slate-400 font-bold uppercase">
                        Phổ điểm (Giỏi / Khá / Đạt / &lt;5)
                      </div>
                      <div className="text-xs font-bold text-slate-200 mt-1 flex items-center gap-1.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                          ≥8đ: {activeExamStat.excellentCount}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                          6.5-7.9đ: {activeExamStat.goodCount}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40">
                          &lt;5đ: {activeExamStat.belowPassCount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Table of all student results for this specific exam */}
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                      DANH SÁCH KẾT QUẢ HỌC SINH LÀM {activeExamStat.examTitle.toUpperCase()} ({activeExamStat.attempts.length} LƯỢT)
                    </div>

                    {activeExamStat.attempts.length === 0 ? (
                      <div className="text-center py-8 bg-[#071026] rounded-xl border border-dashed border-[#1e345e] text-slate-400 text-xs sm:text-sm">
                        Chưa có học sinh nào nộp bài cho {activeExamStat.examTitle}.
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-xl border border-[#1e345e]">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#060d1f] text-slate-300 border-b border-[#1e345e] text-[11px] uppercase">
                              <th className="py-2.5 px-3 font-extrabold text-center w-14">Hạng</th>
                              <th className="py-2.5 px-3 font-extrabold">Họ và tên học sinh</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Lớp</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Mã đề</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Tổng điểm</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Phần I</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Phần II</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Phần III</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Thời gian</th>
                              <th className="py-2.5 px-3 font-extrabold text-center">Vi phạm</th>
                              <th className="py-2.5 px-3 font-extrabold text-right">Ngày nộp</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#1e345e]/60">
                            {activeExamStat.attempts.map((att, idx) => {
                              const codeBadge =
                                att.examCode ||
                                extractExamCodeFromTitle(att.examTitle) ||
                                '2701';
                              return (
                              <tr
                                key={att.id || idx}
                                className="bg-[#08122c] hover:bg-[#0e1e45] transition-colors"
                              >
                                <td className="py-2.5 px-3 text-center font-mono font-black">
                                  {idx === 0 ? (
                                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs">
                                      🥇 1
                                    </span>
                                  ) : idx === 1 ? (
                                    <span className="px-2 py-0.5 rounded-full bg-slate-300 text-slate-950 text-xs">
                                      🥈 2
                                    </span>
                                  ) : idx === 2 ? (
                                    <span className="px-2 py-0.5 rounded-full bg-orange-500 text-white text-xs">
                                      🥉 3
                                    </span>
                                  ) : (
                                    <span className="text-slate-400">#{idx + 1}</span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 font-bold text-white">
                                  {att.playerName}
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className="px-2 py-0.5 rounded bg-indigo-950 border border-indigo-400/50 text-indigo-200 font-bold text-xs">
                                    {att.className || '—'}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-400/60 text-amber-300 font-mono font-black text-xs">
                                    Mã {codeBadge}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono font-black text-amber-300 text-sm">
                                  {att.score.toFixed(2)} đ
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-200 text-xs">
                                  {att.partIScore !== undefined
                                    ? `${att.partIScore.toFixed(2)}đ`
                                    : '—'}
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-200 text-xs">
                                  {att.partIIScore !== undefined
                                    ? `${att.partIIScore.toFixed(2)}đ`
                                    : '—'}
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-200 text-xs">
                                  {att.partIIIScore !== undefined
                                    ? `${att.partIIIScore.toFixed(2)}đ`
                                    : '—'}
                                </td>
                                <td className="py-2.5 px-3 text-center font-mono text-slate-300 text-xs">
                                  {formatDuration(att.timeSpentSeconds)}
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  {att.violationCount && att.violationCount > 0 ? (
                                    <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/50 text-[10px] font-bold">
                                      ⚠️ {att.violationCount}
                                    </span>
                                  ) : (
                                    <span className="text-emerald-400 text-xs font-semibold">
                                      0
                                    </span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-right font-mono text-slate-400 text-xs">
                                  {formatDate(att.date)}
                                </td>
                              </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#060d1f] px-4 sm:px-6 py-3 border-t border-[#1e345e] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {submissions.length > 0 && onClearAllSubmissions && (
              <>
                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-800 border border-rose-500/50 text-rose-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Trash2 size={13} />
                    <span>Xoá lịch sử kết quả</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 bg-rose-950/90 border border-rose-400 px-3 py-1 rounded-lg">
                    <span className="text-xs font-bold text-rose-200">
                      Xác nhận xoá toàn bộ kết quả?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearAllSubmissions();
                        setConfirmClear(false);
                      }}
                      className="px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Đồng ý
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-2 py-0.5 rounded bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                    >
                      Huỷ
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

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
