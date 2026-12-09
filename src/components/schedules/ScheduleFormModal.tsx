import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  X,
  Calendar,
  Clock,
  User,
  BookOpen,
  DoorOpen,
  GraduationCap,
  Sparkles,
  Layers
} from 'lucide-react';
import {
  Schedule,
  EnrichedSchedule,
  Subject,
  Teacher,
  AcademicClass,
  Classroom,
  Day,
  TimeSlot,
  AcademicYear,
  Semester,
  ScheduleConflict
} from '../../types';
import { ScheduleConflictService } from '../../services/scheduleConflictService';
import { khmer } from '../../locales/khmer';

interface ScheduleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (scheduleData: Partial<Schedule>) => void;
  initialData?: EnrichedSchedule | null;
  allSchedules: EnrichedSchedule[];
  subjects: Subject[];
  teachers: Teacher[];
  classes: AcademicClass[];
  classrooms: Classroom[];
  days: Day[];
  timeSlots: TimeSlot[];
  academicYears: AcademicYear[];
  semesters: Semester[];
  defaultDayId?: number;
  defaultSlotId?: number;
  defaultYearId?: number;
  defaultSemesterId?: number;
  defaultClassId?: number | 'all';
}

// Khmer labels for the common shift/period types used across the app
const SHIFT_LABELS_KH: Record<string, string> = {
  Morning: 'ព្រឹក',
  Afternoon: 'រសៀល',
  Evening: 'ល្ងាច',
};

export const ScheduleFormModal: React.FC<ScheduleFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  allSchedules,
  subjects,
  teachers,
  classes,
  classrooms,
  days,
  timeSlots,
  academicYears,
  semesters,
  defaultDayId,
  defaultSlotId,
  defaultYearId,
  defaultSemesterId,
  defaultClassId,
}) => {
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<Partial<Schedule>>({
    subject_id: subjects[0]?.id || 1,
    teacher_id: teachers[0]?.id || 1,
    class_id: defaultClassId && defaultClassId !== 'all' ? defaultClassId : classes[0]?.id || 1,
    classroom_id: classrooms[0]?.id || 1,
    day_id: defaultDayId || days[0]?.id || 1,
    time_slot_id: defaultSlotId || timeSlots[0]?.id || 1,
    academic_year_id: defaultYearId || academicYears.find(y => y.is_current)?.id || academicYears[0]?.id || 1,
    semester_id: defaultSemesterId || semesters[0]?.id || 1,
    color_code: 'blue',
    notes: '',
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Derive distinct shifts (វេនសិក្សា) available from the time slots, preserving first-seen order
  const shiftOptions = useMemo(() => {
    const seen = new Set<string>();
    const options: string[] = [];
    timeSlots.forEach((slot) => {
      const shift = slot.period_type || 'Morning';
      if (!seen.has(shift)) {
        seen.add(shift);
        options.push(shift);
      }
    });
    return options;
  }, [timeSlots]);

  const [selectedShift, setSelectedShift] = useState<string>(shiftOptions[0] || 'Morning');

  // Time slots restricted to the currently selected shift, used to populate the Time Slot select
  const shiftFilteredTimeSlots = useMemo(() => {
    return timeSlots.filter((slot) => (slot.period_type || 'Morning') === selectedShift);
  }, [timeSlots, selectedShift]);

  // Update form data when initialData or defaults change
  useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.id,
        subject_id: initialData.subject_id,
        teacher_id: initialData.teacher_id,
        class_id: initialData.class_id,
        classroom_id: initialData.classroom_id,
        day_id: initialData.day_id,
        time_slot_id: initialData.time_slot_id,
        academic_year_id: initialData.academic_year_id,
        semester_id: initialData.semester_id,
        color_code: initialData.color_code || 'blue',
        notes: initialData.notes || '',
      });
      // Sync the shift selector to whichever shift the existing slot belongs to
      const existingSlot = timeSlots.find(ts => ts.id === initialData.time_slot_id);
      setSelectedShift(existingSlot?.period_type || shiftOptions[0] || 'Morning');
    } else {
      const initialSlotId = defaultSlotId || timeSlots[0]?.id || 1;
      setFormData({
        subject_id: subjects[0]?.id || 1,
        teacher_id: teachers[0]?.id || 1,
        class_id: defaultClassId && defaultClassId !== 'all' ? defaultClassId : classes[0]?.id || 1,
        classroom_id: classrooms[0]?.id || 1,
        day_id: defaultDayId || days[0]?.id || 1,
        time_slot_id: initialSlotId,
        academic_year_id: defaultYearId || academicYears.find(y => y.is_current)?.id || academicYears[0]?.id || 1,
        semester_id: defaultSemesterId || semesters[0]?.id || 1,
        color_code: 'blue',
        notes: '',
      });
      const initialSlot = timeSlots.find(ts => ts.id === initialSlotId);
      setSelectedShift(initialSlot?.period_type || shiftOptions[0] || 'Morning');
    }
  }, [initialData, defaultDayId, defaultSlotId, defaultYearId, defaultSemesterId, defaultClassId, subjects, teachers, classes, classrooms, days, timeSlots, academicYears, semesters]);

  // When the shift changes, snap the selected time slot to the first slot in the new shift
  const handleShiftChange = (shift: string) => {
    setSelectedShift(shift);
    const firstSlotInShift = timeSlots.find((slot) => (slot.period_type || 'Morning') === shift);
    if (firstSlotInShift) {
      setFormData((prev) => ({ ...prev, time_slot_id: firstSlotInShift.id }));
    }
  };

  // LIVE conflict check whenever form fields change!
  const detectedConflicts: ScheduleConflict[] = useMemo(() => {
    if (!formData.subject_id || !formData.teacher_id || !formData.class_id || !formData.classroom_id || !formData.day_id || !formData.time_slot_id) {
      return [];
    }

    return ScheduleConflictService.checkConflicts(
      {
        id: initialData?.id,
        subject_id: Number(formData.subject_id),
        teacher_id: Number(formData.teacher_id),
        class_id: Number(formData.class_id),
        classroom_id: Number(formData.classroom_id),
        day_id: Number(formData.day_id),
        time_slot_id: Number(formData.time_slot_id),
        academic_year_id: Number(formData.academic_year_id),
        semester_id: Number(formData.semester_id),
      },
      allSchedules,
      subjects,
      teachers,
      classes,
      classrooms,
      days,
      timeSlots
    );
  }, [formData, initialData, allSchedules, subjects, teachers, classes, classrooms, days, timeSlots]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!formData.subject_id) errors.push('Please select a subject.');
    if (!formData.teacher_id) errors.push('Please select a teacher.');
    if (!formData.class_id) errors.push('Please select a class/group.');
    if (!formData.classroom_id) errors.push('Please select a classroom.');
    if (!formData.day_id) errors.push('Please select a day.');
    if (!formData.time_slot_id) errors.push('Please select a time slot.');

    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    // If there are strict conflicts, prevent saving unless explicitly approved
    if (detectedConflicts.length > 0) {
      const confirmOverride = confirm(
        `Schedule conflict detected: ${detectedConflicts[0].description}\n\nDo you want to override and proceed anyway?`
      );
      if (!confirmOverride) return;
    }

    onSave(formData);
    onClose();
  };

  const selectedTeacher = teachers.find(t => t.id === Number(formData.teacher_id));
  const selectedSubject = subjects.find(s => s.id === Number(formData.subject_id));
  const selectedClass = classes.find(c => c.id === Number(formData.class_id));

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <span>{isEditing ? 'Edit Class Schedule' : 'Assign New Class Schedule'}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-black font-khmer">
                {isEditing ? 'កែប្រែកាលវិភាគ' : 'បង្កើតកាលវិភាគថ្មី'}
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              {khmer.schedule.selectParameters}. {khmer.schedule.conflictEngine}.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-800 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>{khmer.validation.required}:</span>
            </div>
            <ul className="list-disc list-inside space-y-0.5">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Live Conflict Warning Box */}
        {detectedConflicts.length > 0 ? (
          <div className="bg-amber-50 border-2 border-amber-400/80 rounded-xl p-4 space-y-2 animate-pulse">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>{khmer.validation.conflictDetected} ({detectedConflicts.length})</span>
            </div>
            {detectedConflicts.map((c, idx) => (
              <div key={idx} className="bg-white/80 p-2.5 rounded-lg border border-amber-200 text-xs text-amber-950 space-y-1">
                <p className="font-semibold leading-tight">{c.description}</p>
                <p className="text-[11px] font-khmer text-amber-800 leading-snug">{c.description_kh}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{khmer.validation.slotRoomOpen}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Academic Year */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ឆ្នាំសិក្សា <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.academic_year_id}
                onChange={(e) => setFormData({ ...formData, academic_year_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              >
                {academicYears.map((ay) => (
                  <option key={ay.id} value={ay.id}>
                    {ay.name} {ay.is_current ? '(Current)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ឆមាស <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.semester_id}
                onChange={(e) => setFormData({ ...formData, semester_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium font-khmer"
              >
                {semesters.map((sem) => (
                  <option key={sem.id} value={sem.id}>
                    {sem.name} ({sem.name_kh || sem.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Class / Group */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ថ្នាក់ <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.class_id}
                onChange={(e) => setFormData({ ...formData, class_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-semibold text-blue-900"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.group})
                  </option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                មុខវិជ្ជា <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.subject_id}
                onChange={(e) => setFormData({ ...formData, subject_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-semibold text-slate-900"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code}) - {s.credit} Credits
                  </option>
                ))}
              </select>
              {selectedSubject && (
                <p className="text-[11px] text-slate-500 font-khmer mt-1 truncate">
                  {selectedSubject.name_kh}
                </p>
              )}
            </div>

            {/* Teacher */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                 សាស្រ្តាចារ្យ <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.teacher_id}
                onChange={(e) => setFormData({ ...formData, teacher_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              >
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.name_kh}) - {t.teacher_code}
                  </option>
                ))}
              </select>
              {selectedTeacher && (
                <p className="text-[11px] text-blue-700 font-khmer mt-1">
                  {selectedTeacher.name_kh} • {selectedTeacher.qualification || 'Lecturer'}
                </p>
              )}
            </div>

            {/* Classroom */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                 បន្ទប់ <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.classroom_id}
                onChange={(e) => setFormData({ ...formData, classroom_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              >
                {classrooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.room_type}) - Cap: {r.capacity}
                  </option>
                ))}
              </select>
            </div>

            {/* Day of Week */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
               ថ្ងៃ <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.day_id}
                onChange={(e) => setFormData({ ...formData, day_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium font-khmer"
              >
                {days.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.name_kh})
                  </option>
                ))}
              </select>
            </div>

            {/* Shift / វេនសិក្សា */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                វេនសិក្សា <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedShift}
                onChange={(e) => handleShiftChange(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium font-khmer"
              >
                {shiftOptions.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift} {SHIFT_LABELS_KH[shift] ? `(${SHIFT_LABELS_KH[shift]})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Slot */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ម៉ោង <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.time_slot_id}
                onChange={(e) => setFormData({ ...formData, time_slot_id: Number(e.target.value) })}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono font-medium"
              >
                {shiftFilteredTimeSlots.map((ts) => (
                  <option key={ts.id} value={ts.id}>
                    {ts.label} ({ts.period_type || 'Session'})
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Notes / Special Instructions (Optional)
            </label>
            <input
              type="text"
              value={formData.notes || ''}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Bring laboratory equipment, Midterm review session"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
            >
              {khmer.actions.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
            >
              {isEditing ? khmer.actions.updateSchedule : khmer.schedule.newSchedule}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};