import React from 'react';
import {
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  DoorOpen,
  Calendar,
  AlertTriangle,
  Clock,
  PlusCircle,
  FileText,
  Printer,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import {
  EnrichedSchedule,
  ScheduleConflict,
  Teacher,
  Subject,
  AcademicClass,
  Classroom,
  Department,
  Day,
  TimeSlot,
  ActiveTab
} from '../../types';
import { khmer } from '../../locales/khmer';

interface DashboardViewProps {
  schedules: EnrichedSchedule[];
  teachers: Teacher[];
  subjects: Subject[];
  classes: AcademicClass[];
  classrooms: Classroom[];
  departments: Department[];
  days: Day[];
  timeSlots: TimeSlot[];
  conflicts: ScheduleConflict[];
  onNavigate: (tab: ActiveTab) => void;
  onOpenNewSchedule: () => void;
  onOpenPdfModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  schedules,
  teachers,
  subjects,
  classes,
  classrooms,
  departments,
  days,
  timeSlots,
  conflicts,
  onNavigate,
  onOpenNewSchedule,
  onOpenPdfModal,
}) => {
  // Calculate total students enrolled across all classes
  const totalStudents = classes.reduce((sum: number, c: AcademicClass) => sum + (c.total_students || 30), 0);

  // Today's classes calculation (default to Monday or day 1 if weekend)
  const currentDayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday...
  const activeDayId = currentDayIndex >= 1 && currentDayIndex <= 6 ? currentDayIndex : 1;
  const currentDay = days.find((d: Day) => d.id === activeDayId) || days[0];

  const todaysClasses = schedules
    .filter((s: EnrichedSchedule) => s.day_id === activeDayId)
    .sort((a: EnrichedSchedule, b: EnrichedSchedule) => (a.time_slot_id || 0) - (b.time_slot_id || 0));

  // Recent schedules
  const recentSchedules = [...schedules].reverse().slice(0, 5);

  const kpiCards = [
    {
      id: 'kpi-teachers',
      labelKh: 'សាស្ត្រាចារ្យសរុប',
      value: teachers.length,
      subtext: `${teachers.filter((t: Teacher) => t.gender === 'Female').length} Female, ${teachers.filter((t: Teacher) => t.gender === 'Male').length} Male`,
      icon: Users,
      color: 'indigo',
      tab: 'teachers' as ActiveTab,
    },
    {
      id: 'kpi-subjects',
      labelKh: 'មុខវិជ្ជាសរុប',
      value: subjects.length,
      subtext: `${subjects.reduce((sum: number, s: Subject) => sum + (s.credit || 0), 0).toFixed(1)} សរុប ${khmer.labels.credits}`,
      icon: BookOpen,
      color: 'sky',
      tab: 'subjects' as ActiveTab,
    },
    {
      id: 'kpi-classes',
      labelKh: 'បន្ទប់សិក្សាសរុប',
      value: classes.length,
      subtext: `${departments.length} ដេប៉ាតឺម៉ង់`,
      icon: Building2,
      color: 'emerald',
      tab: 'classes' as ActiveTab,
    },
    {
      id: 'kpi-schedules',
      labelKh: 'កាលវិភាគបង្រៀន',
      value: schedules.length,
      subtext: 'ម៉ោងសិក្សាដែលបានកំណត់',
      icon: Calendar,
      color: 'purple',
      tab: 'schedules' as ActiveTab,
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header & Greeting Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-green-200  text-black rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
           ផ្ទាំងគ្រប់គ្រងកាលវិភាគសិក្សា និងបន្ទប់រៀនប្រចាំមហាវិទ្យាល័យវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា
          </h1>
        </div>
        {/* Quick Top Actions */}
        <div className="relative z-10 flex flex-wrap items-center gap-2.5">
          <button
            id="btn-quick-new-schedule"
            onClick={onOpenNewSchedule}
            className="flex items-center gap-2 px-4 py-2 bg-green-200 hover:bg-green-400 text-black text-xs font-semibold rounded-xl shadow-xs transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{khmer.dashboard.newSchedule}</span>
          </button>
          <button
            id="btn-quick-pdf-report"
            onClick={onOpenPdfModal}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-green-400 text-black text-xs font-semibold rounded-xl border border-white/20 transition-colors backdrop-blur-xs"
          >
            <Printer className="w-4 h-4" />
            <span>{khmer.dashboard.printTimetable}</span>
          </button>
        </div>

        {/* Subtle background decoration */}
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Conflict Alert Banner (if conflicts detected) */}
      {conflicts.length > 0 ? (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-700 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="flex-1 space-y-1">
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-center justify-between text-xs text-emerald-800 shadow-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Conflict Validator Status:</strong> All {schedules.length} class schedules are perfectly synchronized. No teacher, room, or class overlaps.
            </span>
          </div>
          <span className="text-emerald-700 font-khmer text-[11px] hidden sm:inline">គ្មានការជាន់គ្នាកាលវិភាគឡើយ</span>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => onNavigate(card.tab)}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs hover:border-blue-300 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center text-slate-700 group-hover:text-blue-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 transition-colors" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {card.value}
                </div>
                <div className="text-[10px] text-slate-500 font-khmer truncate">
                  {card.labelKh}
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-500 truncate">
                {card.subtext}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Row: Today's Classes & Quick Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Classes Widget */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">Today's Classes</h2>
              <span className="text-xs text-slate-500 font-khmer">({currentDay?.name_kh || 'ថ្ងៃនេះ'})</span>
            </div>
            <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-md">
              {todaysClasses.length} Sessions
            </span>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto max-h-95 pr-1">
            {todaysClasses.length > 0 ? (
              todaysClasses.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-blue-50/40 hover:border-blue-200 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-blue-900">{item.subject?.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white border border-slate-200 text-slate-600">
                      {item.timeSlot?.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="font-khmer text-[11px] text-slate-800 font-medium">
                      {item.teacher?.name_kh || item.teacher?.name}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                      {item.classroom?.name}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/60">
                    <span>{item.academicClass?.name}</span>
                    <span>{item.subject?.credit} Credits</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No classes scheduled for today.
              </div>
            )}
          </div>
        </div>

        {/* Weekly Schedule Heatmap / Summary Grid */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-2xs p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">ទិដ្ឋភាពទូទៅនៃកាលវិភាគប្រចាំសប្តាហ៍</h2>
            </div>
            <button
              id="btn-view-full-schedule"
              onClick={() => onNavigate('schedules')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>Open Timetable</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mini Timetable Grid */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse border border-slate-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <th className="p-2 border-r border-slate-200 w-24">Time</th>
                  {days.map((day) => (
                    <th key={day.id} className="p-2 text-center border-r border-slate-200 last:border-r-0">
                      <div>{day.name.slice(0, 3)}</div>
                      <div className="text-[10px] font-khmer text-slate-500 font-normal">{day.name_kh}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {timeSlots.map((slot) => (
                  <tr key={slot.id} className="hover:bg-slate-50/60">
                    <td className="p-2 font-mono text-[11px] font-medium text-slate-600 border-r border-slate-200 bg-slate-50">
                      {slot.start_time}-{slot.end_time}
                    </td>
                    {days.map((day) => {
                      const slotSchedules = schedules.filter(
                        (s) => s.day_id === day.id && s.time_slot_id === slot.id
                      );
                      const hasClass = slotSchedules.length > 0;
                      return (
                        <td
                          key={day.id}
                          className={`p-2 text-center border-r border-slate-200 last:border-r-0 transition-colors ${
                            hasClass ? 'bg-blue-50/50 hover:bg-blue-100/60 cursor-pointer' : 'bg-white'
                          }`}
                          onClick={() => onNavigate('schedules')}
                        >
                          {hasClass ? (
                            <div className="space-y-0.5">
                              <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white truncate max-w-22.5">
                                {slotSchedules[0]?.subject?.name?.slice(0, 12)}..
                              </span>
                              <div className="text-[9px] text-slate-500 truncate">
                                {slotSchedules[0]?.classroom?.name}
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-300 text-[10px]">-</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Showing active timetable distribution across 6 days</span>
            <span className="font-medium text-blue-600">Total {schedules.length} Class Slots</span>
          </div>
        </div>

      </div>

      {/* Bottom Row: Recent Schedules & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Schedule Changes */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-2xs p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Recent Class Schedules</h2>
              <p className="text-xs text-slate-500">Recently registered timetable slots and assignments</p>
            </div>
            <button
              id="btn-view-all-schedules-recent"
              onClick={() => onNavigate('schedules')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3"> មុខវិជ្ជា</th>
                  <th className="py-2.5 px-3"> គ្រូបង្រៀន</th>
                  <th className="py-2.5 px-3"> ថ្នាក់</th>
                  <th className="py-2.5 px-3">បន្ទប់</th>
                  <th className="py-2.5 px-3">ម៉ោង/ថ្ងៃ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentSchedules.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      <div>{s.subject?.name}</div>
                      <div className="text-[10px] text-slate-500 font-normal">{s.subject?.code} • {s.subject?.credit} cr</div>
                    </td>
                    <td className="py-2.5 px-3 font-khmer text-slate-700">
                      {s.teacher?.name_kh || s.teacher?.name}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {s.academicClass?.name}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-[11px]">
                        {s.classroom?.name}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      <div>{s.day?.name} ({s.day?.name_kh})</div>
                      <div className="text-[10px] text-slate-400 font-mono">{s.timeSlot?.label}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Administrative Actions Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Quick Operations</h2>
          <p className="text-xs text-slate-500">Shortcut tasks for academic coordinators</p>
          
          <div className="space-y-2 pt-1">
            <button
              id="btn-quick-add-schedule-item"
              onClick={onOpenNewSchedule}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all text-xs font-medium text-slate-800 text-left"
            >
              <div className="flex items-center gap-2.5">
                <PlusCircle className="w-4 h-4 text-blue-600" />
                <div>
                  <div className="font-semibold">Assign Class Schedule</div>
                  <div className="text-[10px] text-slate-500">With instant conflict protection</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              id="btn-quick-export-official-pdf"
              onClick={onOpenPdfModal}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all text-xs font-medium text-slate-800 text-left"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-indigo-600" />
                <div>
                  {/* <div className="font-semibold">Generate Khmer Official PDF</div> */}
                  <div className="text-[10px] text-slate-500 font-khmer">កាលវិភាគបង្រៀនទម្រង់ផ្លូវការ</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              id="btn-quick-view-teacher-workload"
              onClick={() => onNavigate('reports')}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all text-xs font-medium text-slate-800 text-left"
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-emerald-600" />
                <div>
                  <div className="font-semibold">Teacher Workload Report</div>
                  <div className="text-[10px] text-slate-500">Analyze hours & credits by faculty</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              id="btn-quick-view-laravel-code"
              onClick={() => onNavigate('laravel_code')}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50 transition-all text-xs font-medium text-emerald-900 text-left"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <div>
                  <div className="font-semibold">Laravel 12 Project Code</div>
                  <div className="text-[10px] text-emerald-700">Migrations, Models, DomPDF & Seeds</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-600" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
