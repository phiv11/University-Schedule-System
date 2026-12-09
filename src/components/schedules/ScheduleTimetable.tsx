import React, { useState, useMemo } from "react";
import {
  Calendar,
  Layers,
  Building2,
  GraduationCap,
  Search,
  Printer,
  Download,
  Plus,
  Edit2,
  Trash2,
  AlertCircle,
  Clock,
  User,
  DoorOpen,
  BookOpen,
  Filter,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import {
  EnrichedSchedule,
  AcademicYear,
  Semester,
  Department,
  AcademicClass,
  Day,
  TimeSlot,
  Subject,
  Teacher,
  Classroom,
} from "../../types";

interface ScheduleTimetableProps {
  schedules: EnrichedSchedule[];
  academicYears: AcademicYear[];
  semesters: Semester[];
  departments: Department[];
  classes: AcademicClass[];
  days: Day[];
  timeSlots: TimeSlot[];
  subjects: Subject[];
  teachers: Teacher[];
  classrooms: Classroom[];
  selectedYearId: number;
  selectedSemesterId: number;
  selectedDeptId: number | "all";
  selectedClassId: number | "all";
  onYearChange: (id: number) => void;
  onSemesterChange: (id: number) => void;
  onDeptChange: (id: number | "all") => void;
  onClassChange: (id: number | "all") => void;
  onOpenCreateModal: (defaultDayId?: number, defaultSlotId?: number) => void;
  onOpenEditModal: (schedule: EnrichedSchedule) => void;
  onDeleteSchedule: (id: number) => void;
  onOpenPdfModal: () => void;
  onDirectDownloadPdf: () => void;
}

// Khmer labels for the common shift/period types used across the app
const SHIFT_LABELS_KH: Record<string, string> = {
  Morning: "ព្រឹក",
  Afternoon: "រសៀល",
  Evening: "ល្ងាច",
};

export const ScheduleTimetable: React.FC<ScheduleTimetableProps> = ({
  schedules,
  academicYears,
  semesters,
  departments,
  classes,
  days,
  timeSlots,
  selectedYearId,
  selectedSemesterId,
  selectedDeptId,
  selectedClassId,
  onYearChange,
  onSemesterChange,
  onDeptChange,
  onClassChange,
  onOpenCreateModal,
  onOpenEditModal,
  onDeleteSchedule,
  onOpenPdfModal,
  onDirectDownloadPdf,
}) => {
  const [filterSearch, setFilterSearch] = useState("");
  const [selectedShift, setSelectedShift] = useState<string>("all");
  const [activeCellDetail, setActiveCellDetail] =
    useState<EnrichedSchedule | null>(null);

  // Filter available classes by selected department
  const filteredClasses = useMemo(() => {
    if (selectedDeptId === "all") return classes;
    return classes.filter((c) => c.department_id === Number(selectedDeptId));
  }, [classes, selectedDeptId]);

  // Derive distinct shifts (វេនសិក្សា) available from the time slots, preserving first-seen order
  const shiftOptions = useMemo(() => {
    const seen = new Set<string>();
    const options: string[] = [];
    timeSlots.forEach((slot) => {
      const shift = slot.period_type || "Morning";
      if (!seen.has(shift)) {
        seen.add(shift);
        options.push(shift);
      }
    });
    return options;
  }, [timeSlots]);

  // Time slots restricted to the selected shift (used to render table rows)
  const displayedTimeSlots = useMemo(() => {
    if (selectedShift === "all") return timeSlots;
    return timeSlots.filter(
      (slot) => (slot.period_type || "Morning") === selectedShift,
    );
  }, [timeSlots, selectedShift]);

  // Filter schedules according to dropdown selections and search query
  const filteredSchedules = useMemo(() => {
    return schedules.filter((s) => {
      if (s.academic_year_id !== selectedYearId) return false;
      if (s.semester_id !== selectedSemesterId) return false;
      if (selectedClassId !== "all" && s.class_id !== selectedClassId)
        return false;
      if (selectedDeptId !== "all") {
        const cls = classes.find((c) => c.id === s.class_id);
        if (cls && cls.department_id !== Number(selectedDeptId)) return false;
      }
      if (selectedShift !== "all") {
        const slotShift = s.timeSlot?.period_type || "Morning";
        if (slotShift !== selectedShift) return false;
      }
      if (filterSearch.trim() !== "") {
        const query = filterSearch.toLowerCase();
        const subName = s.subject?.name.toLowerCase() || "";
        const subKh = s.subject?.name_kh?.toLowerCase() || "";
        const tchName = s.teacher?.name.toLowerCase() || "";
        const tchKh = s.teacher?.name_kh?.toLowerCase() || "";
        const roomName = s.classroom?.name.toLowerCase() || "";
        const clsName = s.academicClass?.name.toLowerCase() || "";
        if (
          !subName.includes(query) &&
          !subKh.includes(query) &&
          !tchName.includes(query) &&
          !tchKh.includes(query) &&
          !roomName.includes(query) &&
          !clsName.includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [
    schedules,
    selectedYearId,
    selectedSemesterId,
    selectedDeptId,
    selectedClassId,
    selectedShift,
    filterSearch,
    classes,
  ]);

  // Color theme generator for schedule cards based on subject
  const getSubjectColorStyles = (subjectId?: number) => {
    const palette = [
      {
        bg: "bg-blue-50/90",
        border: "border-blue-200",
        text: "text-blue-900",
        badge: "bg-blue-600 text-white",
        accent: "bg-blue-500",
      },
      {
        bg: "bg-emerald-50/90",
        border: "border-emerald-200",
        text: "text-emerald-900",
        badge: "bg-emerald-600 text-white",
        accent: "bg-emerald-500",
      },
      {
        bg: "bg-amber-50/90",
        border: "border-amber-200",
        text: "text-amber-900",
        badge: "bg-amber-600 text-white",
        accent: "bg-amber-500",
      },
      {
        bg: "bg-indigo-50/90",
        border: "border-indigo-200",
        text: "text-indigo-900",
        badge: "bg-indigo-600 text-white",
        accent: "bg-indigo-500",
      },
      {
        bg: "bg-purple-50/90",
        border: "border-purple-200",
        text: "text-purple-900",
        badge: "bg-purple-600 text-white",
        accent: "bg-purple-500",
      },
      {
        bg: "bg-rose-50/90",
        border: "border-rose-200",
        text: "text-rose-900",
        badge: "bg-rose-600 text-white",
        accent: "bg-rose-500",
      },
      {
        bg: "bg-teal-50/90",
        border: "border-teal-200",
        text: "text-teal-900",
        badge: "bg-teal-600 text-white",
        accent: "bg-teal-500",
      },
    ];
    return palette[(subjectId || 1) % palette.length];
  };

  const selectedClassObj = classes.find((c) => c.id === selectedClassId);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Academic Timetable Matrix</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold font-khmer">
                កាលវិភាគបង្រៀន និងរៀន
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Filter by Academic Year, Semester, Shift, Department, or
              specific Class group to view and print official timetable.
            </p>
          </div>

          {/* Action Buttons: Print PDF & Download PDF */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              id="btn-timetable-print-pdf"
              onClick={onOpenPdfModal}
              className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              <span>Print Official PDF</span>
            </button>

            <button
              id="btn-timetable-download-pdf"
              onClick={onDirectDownloadPdf}
              className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF (A4)</span>
            </button>

            <button
              id="btn-timetable-add-schedule"
              onClick={() => onOpenCreateModal()}
              className="flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Schedule</span>
            </button>
          </div>
        </div>

        {/* Dropdown Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-slate-100">
          {/* Academic Year */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Academic Year{" "}
              <span className="font-khmer normal-case">/ ជំនាន់</span>
            </label>
            <div className="relative">
              <select
                id="filter-academic-year"
                value={selectedYearId}
                onChange={(e) => onYearChange(Number(e.target.value))}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-medium"
              >
                {academicYears.map((ay) => (
                  <option key={ay.id} value={ay.id}>
                    {ay.name} {ay.is_current ? " (Current)" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Semester */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Semester / ឆមាស
            </label>
            <select
              id="filter-semester"
              value={selectedSemesterId}
              onChange={(e) => onSemesterChange(Number(e.target.value))}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-medium font-khmer"
            >
              {semesters.map((sem) => (
                <option key={sem.id} value={sem.id}>
                  {sem.name} ({sem.name_kh || sem.code})
                </option>
              ))}
            </select>
          </div>

          {/* Shift / វេនសិក្សា */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Shift / វេនសិក្សា
            </label>
            <select
              id="filter-shift"
              value={selectedShift}
              onChange={(e) => setSelectedShift(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-medium font-khmer"
            >
              <option value="all">All Shifts (គ្រប់វេនទាំងអស់)</option>
              {shiftOptions.map((shift) => (
                <option key={shift} value={shift}>
                  {shift} {SHIFT_LABELS_KH[shift] ? `(${SHIFT_LABELS_KH[shift]})` : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Department / ដេប៉ាតឺម៉ង់
            </label>
            <select
              id="filter-department"
              value={selectedDeptId}
              onChange={(e) => {
                const val =
                  e.target.value === "all" ? "all" : Number(e.target.value);
                onDeptChange(val);
              }}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-medium"
            >
              <option value="all">All Departments (ទាំងអស់)</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name} ({dept.code})
                </option>
              ))}
            </select>
          </div>

          {/* Class / Group */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Class / ថ្នាក់
            </label>
            <select
              id="filter-class"
              value={selectedClassId}
              onChange={(e) => {
                const val =
                  e.target.value === "all" ? "all" : Number(e.target.value);
                onClassChange(val);
              }}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 font-semibold text-blue-900"
            >
              <option value="all">All Classes (គ្រប់ថ្នាក់ទាំងអស់)</option>
              {filteredClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} - {cls.group}
                </option>
              ))}
            </select>
          </div>

          {/* Search Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              Quick Filter
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                placeholder="Search subject/teacher..."
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-2 pl-8 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Class Banner Info (if specific class selected) */}
      {selectedClassObj && (
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600/40 border border-blue-400/30 flex items-center justify-center font-bold">
              Y{selectedClassObj.year}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base">
                  {selectedClassObj.name}
                </span>
                <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-200 rounded-md font-mono">
                  {selectedClassObj.group}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-khmer">
                {selectedClassObj.name_kh}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-300">
            <div>
              <span className="text-slate-400">Total Students:</span>{" "}
              <strong className="text-white">
                {selectedClassObj.total_students || 32}
              </strong>
            </div>
            <div>
              <span className="text-slate-400">Weekly Classes:</span>{" "}
              <strong className="text-white">
                {filteredSchedules.length} slots
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* Timetable Matrix Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Header / Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-900 text-white text-xs border-b border-slate-800">
                <th className="py-3 px-4 w-32 font-bold uppercase tracking-wider text-slate-300 border-r border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>Time Slot</span>
                  </div>
                </th>
                {days.map((day) => (
                  <th
                    key={day.id}
                    className="py-3 px-3 text-center border-r border-slate-800 last:border-r-0 min-w-[170px]"
                  >
                    <div className="font-bold text-white text-sm">
                      {day.name}
                    </div>
                    <div className="text-[11px] font-khmer text-blue-200 font-normal">
                      {day.name_kh}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 text-xs">
              {displayedTimeSlots.length > 0 ? (
                displayedTimeSlots.map((slot) => (
                  <tr
                    key={slot.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    {/* Time slot column */}
                    <td className="py-4 px-3 bg-slate-50 font-mono text-slate-700 font-bold border-r border-slate-200 text-center align-middle">
                      <div className="text-xs text-blue-900">
                        {slot.label}
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                        {slot.period_type || "Morning"}
                      </div>
                    </td>

                    {/* Day Columns */}
                    {days.map((day) => {
                      // Find schedules in this exact slot and day
                      const matchingSchedules = filteredSchedules.filter(
                        (s) =>
                          s.day_id === day.id && s.time_slot_id === slot.id,
                      );

                      return (
                        <td
                          key={day.id}
                          className="py-2.5 px-2.5 border-r border-slate-200 last:border-r-0 align-top h-28 min-h-[110px]"
                        >
                          {matchingSchedules.length > 0 ? (
                            <div className="space-y-2">
                              {matchingSchedules.map((schedule) => {
                                const colors = getSubjectColorStyles(
                                  schedule.subject_id,
                                );
                                return (
                                  <div
                                    key={schedule.id}
                                    className={`p-2.5 rounded-xl border ${colors.border} ${colors.bg} shadow-2xs hover:shadow-xs transition-all relative group cursor-pointer`}
                                    onClick={() =>
                                      setActiveCellDetail(schedule)
                                    }
                                  >
                                    {/* Subject Title */}
                                    <div className="flex items-start justify-between gap-1">
                                      <h4
                                        className={`font-bold text-xs ${colors.text} leading-tight`}
                                      >
                                        {schedule.subject?.name}
                                      </h4>
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/90 border border-slate-200/60 text-slate-600 font-bold">
                                        {schedule.subject?.code}
                                      </span>
                                    </div>

                                    {/* Teacher Khmer Name (e.g. លោក ហេង កុសល) */}
                                    <div className="mt-1 flex items-center gap-1 font-khmer text-[11px] text-slate-800 font-semibold">
                                      <User className="w-3 h-3 text-slate-500 flex-shrink-0" />
                                      <span className="truncate">
                                        {schedule.teacher?.name_kh ||
                                          schedule.teacher?.name}
                                      </span>
                                    </div>

                                    {/* Credits & Classroom tags */}
                                    <div className="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                                      <span className="font-semibold text-blue-700 bg-blue-100/70 px-1.5 py-0.2 rounded font-khmer">
                                        {schedule.subject?.credit} ក្រេឌីត
                                      </span>
                                      <span className="font-mono font-bold text-emerald-800 bg-emerald-100/70 px-1.5 py-0.2 rounded border border-emerald-200/50">
                                        {schedule.classroom?.name}
                                      </span>
                                    </div>

                                    {/* If viewing all classes, show class badge */}
                                    {selectedClassId === "all" && (
                                      <div className="mt-1 text-[9px] text-slate-500 font-medium truncate">
                                        {schedule.academicClass?.name}
                                      </div>
                                    )}

                                    {/* Hover Actions: Quick Edit / Delete */}
                                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 p-1 rounded-md shadow-xs backdrop-blur-xs">
                                      <button
                                        title="Edit Schedule Slot"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onOpenEditModal(schedule);
                                        }}
                                        className="p-1 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                                      >
                                        <Edit2 className="w-3 h-3" />
                                      </button>
                                      <button
                                        title="Delete Slot"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (
                                            confirm(
                                              `Delete schedule for ${schedule.subject?.name}?`,
                                            )
                                          ) {
                                            onDeleteSchedule(schedule.id);
                                          }
                                        }}
                                        className="p-1 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            // Empty slot with quick-add button
                            <button
                              title={`Assign subject on ${day.name} at ${slot.label}`}
                              onClick={() =>
                                onOpenCreateModal(day.id, slot.id)
                              }
                              className="w-full h-full min-h-[85px] rounded-xl border border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-slate-300 hover:text-blue-600 flex flex-col items-center justify-center gap-1 transition-all group"
                            >
                              <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                              <span className="text-[10px] font-medium text-slate-400 group-hover:text-blue-600">
                                Assign
                              </span>
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={days.length + 1}
                    className="py-10 text-center text-slate-400 text-xs"
                  >
                    No time slots found for the selected shift (វេនសិក្សា)
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Timetable Footer Legend */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-slate-800">Visual Code:</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span>Programming / Core</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Electronics / Lab</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              <span>Networking & Systems</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              <span>Design & Multimedia</span>
            </div>
          </div>

          <div className="text-slate-500 font-khmer text-[11px]">
            ចុចលើប្រអប់កាលវិភាគដើម្បីមើលព័ត៌មានលម្អិត ឬកែសម្រួល
          </div>
        </div>
      </div>

      {/* Popover Detail Modal when clicking on cell */}
      {activeCellDetail && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {activeCellDetail.subject?.code}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {activeCellDetail.subject?.name}
                </h3>
                <p className="text-xs text-slate-500 font-khmer">
                  {activeCellDetail.subject?.name_kh}
                </p>
              </div>
              <button
                onClick={() => setActiveCellDetail(null)}
                className="text-slate-400 hover:text-slate-600 text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
              <div>
                <div className="text-slate-400 text-[10px] uppercase font-bold">
                  Faculty Teacher
                </div>
                <div className="font-semibold text-slate-800 mt-0.5">
                  {activeCellDetail.teacher?.name}
                </div>
                <div className="text-[11px] font-khmer text-blue-800">
                  {activeCellDetail.teacher?.name_kh}
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeCellDetail.teacher?.phone}
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px] uppercase font-bold">
                  Classroom / Lab
                </div>
                <div className="font-semibold text-emerald-800 mt-0.5">
                  {activeCellDetail.classroom?.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  {activeCellDetail.classroom?.building}
                </div>
                <div className="text-[10px] text-slate-500">
                  Cap: {activeCellDetail.classroom?.capacity} seats
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px] uppercase font-bold">
                  Class / Group
                </div>
                <div className="font-semibold text-slate-800 mt-0.5">
                  {activeCellDetail.academicClass?.name}
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeCellDetail.academicClass?.group}
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px] uppercase font-bold">
                  Academic Credits
                </div>
                <div className="font-semibold text-blue-700 mt-0.5">
                  {activeCellDetail.subject?.credit} Credits (ក្រេឌីត)
                </div>
                <div className="text-[10px] text-slate-500">
                  {activeCellDetail.day?.name} (
                  {activeCellDetail.timeSlot?.label})
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  const s = activeCellDetail;
                  setActiveCellDetail(null);
                  onOpenEditModal(s);
                }}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-2xs"
              >
                Edit Schedule
              </button>
              <button
                onClick={() => setActiveCellDetail(null)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};