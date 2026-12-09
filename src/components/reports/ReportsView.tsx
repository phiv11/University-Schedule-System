import React, { useState, useMemo } from "react";
import {
  BarChart3,
  Users,
  DoorOpen,
  Building2,
  GraduationCap,
  Calendar,
  Clock,
  Printer,
  Download,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
} from "lucide-react";
import {
  EnrichedSchedule,
  Teacher,
  Subject,
  AcademicClass,
  Classroom,
  Department,
  Day,
  TimeSlot,
} from "../../types";

interface ReportsViewProps {
  schedules: EnrichedSchedule[];
  teachers: Teacher[];
  subjects: Subject[];
  classes: AcademicClass[];
  classrooms: Classroom[];
  departments: Department[];
  days: Day[];
  timeSlots: TimeSlot[];
}

type ReportType =
  | "by_class"
  | "by_teacher"
  | "by_classroom"
  | "by_department"
  | "teacher_workload"
  | "classroom_usage"
  | "daily_distribution";

export const ReportsView: React.FC<ReportsViewProps> = ({
  schedules,
  teachers,
  subjects,
  classes,
  classrooms,
  departments,
  days,
  timeSlots,
}) => {
  const [activeReport, setActiveReport] =
    useState<ReportType>("teacher_workload");
  const [selectedTeacherId, setSelectedTeacherId] = useState<number>(
    teachers[0]?.id || 1,
  );
  const [selectedClassId, setSelectedClassId] = useState<number>(
    classes[0]?.id || 1,
  );
  const [selectedRoomId, setSelectedRoomId] = useState<number>(
    classrooms[0]?.id || 1,
  );
  const [selectedDeptId, setSelectedDeptId] = useState<number>(
    departments[0]?.id || 1,
  );

  // 1. Teacher workload calculations
  const teacherWorkloadData = useMemo(() => {
    return teachers.map((t) => {
      const teacherSchedules = schedules.filter((s) => s.teacher_id === t.id);
      const totalSessions = teacherSchedules.length;
      const totalHours = (totalSessions * 1.5).toFixed(1); // 1.5 hours per session
      const uniqueSubjects = new Set(teacherSchedules.map((s) => s.subject_id))
        .size;
      const totalCredits = teacherSchedules.reduce(
        (sum, s) => sum + (s.subject?.credit || 0),
        0,
      );
      const dept = departments.find((d) => d.id === t.department_id);

      return {
        ...t,
        totalSessions,
        totalHours,
        uniqueSubjects,
        totalCredits: totalCredits.toFixed(1),
        departmentName: dept?.name || "Faculty",
        status:
          totalSessions >= 4
            ? "Full Load"
            : totalSessions > 0
              ? "Normal"
              : "Unassigned",
      };
    });
  }, [teachers, schedules, departments]);

  // 2. Classroom usage calculations
  const totalPossibleSlots = days.length * timeSlots.length; // e.g. 6 x 5 = 30 slots
  const classroomUsageData = useMemo(() => {
    return classrooms.map((r) => {
      const roomSchedules = schedules.filter((s) => s.classroom_id === r.id);
      const occupiedSlots = roomSchedules.length;
      const utilizationRate =
        totalPossibleSlots > 0
          ? Math.round((occupiedSlots / totalPossibleSlots) * 100)
          : 0;

      return {
        ...r,
        occupiedSlots,
        freeSlots: totalPossibleSlots - occupiedSlots,
        utilizationRate,
        schedules: roomSchedules,
      };
    });
  }, [classrooms, schedules, totalPossibleSlots]);

  // 3. Day distribution
  const dayDistributionData = useMemo(() => {
    return days.map((d) => {
      const count = schedules.filter((s) => s.day_id === d.id).length;
      return {
        ...d,
        count,
        percentage:
          schedules.length > 0
            ? Math.round((count / schedules.length) * 100)
            : 0,
      };
    });
  }, [days, schedules]);

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Academic Reports & Analytics
            </h1>
            <p className="text-xs text-slate-500 font-khmer">
              របាយការណ៍កាលវិភាគ បន្ទុកបង្រៀនរបស់គ្រូ និងការប្រើប្រាស់បន្ទប់
            </p>
          </div>
        </div>

        <button
          onClick={handlePrintReport}
          className="no-print flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
        >
          <Printer className="w-4 h-4 text-slate-300" />
          <span>Print Report</span>
        </button>
      </div>

      {/* Report Type Selector Tabs */}
      <div className="no-print flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
        {[
          {
            id: "teacher_workload",
            label: "Teacher Workload",
            labelKh: "បន្ទុកបង្រៀនគ្រូ",
            icon: Users,
          },
          {
            id: "classroom_usage",
            label: "Classroom Usage",
            labelKh: "ការប្រើបន្ទប់",
            icon: DoorOpen,
          },
          {
            id: "by_class",
            label: "Schedule by Class",
            labelKh: "តាមថ្នាក់",
            icon: GraduationCap,
          },
          {
            id: "by_teacher",
            label: "Schedule by Teacher",
            labelKh: "តាមគ្រូ",
            icon: Users,
          },
          {
            id: "by_classroom",
            label: "Schedule by Room",
            labelKh: "តាមបន្ទប់",
            icon: DoorOpen,
          },
          {
            id: "daily_distribution",
            label: "Classes per Day",
            labelKh: "តាមថ្ងៃ",
            icon: Calendar,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeReport === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveReport(tab.id as ReportType)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? "bg-white text-blue-900 font-bold shadow-xs border border-slate-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${isActive ? "text-blue-600" : "text-slate-400"}`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. TEACHER WORKLOAD REPORT */}
      {activeReport === "teacher_workload" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              {/* <h2 className="text-sm font-bold text-slate-900">Faculty Teaching Load Analysis</h2> */}
              <p className="text-xs text-slate-500 font-khmer">
                ការវិភាគម៉ោងបង្រៀន និងក្រេឌីតសរុបប្រចាំសប្តាហ៍របស់សាស្ត្រាចារ្យ
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md">
              {teachers.length} Faculty Members
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-3">កូដ</th>
                  <th className="py-3 px-3">ឈ្មោះគ្រូ</th>
                  <th className="py-3 px-3">ដេប៉ាតឺម៉ង់</th>
                  <th className="py-3 px-3 text-center">ចំនួនថ្នាក់ / សប្តាហ៍</th>
                  <th className="py-3 px-3 text-center">ម៉ោងសរុប / សប្តាហ៍</th>
                  <th className="py-3 px-3 text-center">ក្រេឌីតដែលបានកំណត់</th>
                  <th className="py-3 px-3">ស្ថានភាពបន្ទុកការងារ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teacherWorkloadData.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-3 font-mono font-bold text-blue-800">
                      {t.teacher_code}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{t.name}</div>
                      <div className="font-khmer text-blue-900 text-[11px] font-medium">
                        {t.name_kh}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {t.departmentName}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-slate-900">
                      {t.totalSessions} sessions
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-semibold text-slate-800">
                      {t.totalHours} hrs
                    </td>
                    <td className="py-3 px-3 text-center font-semibold text-blue-700">
                      {t.totalCredits} cr
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          t.status === "Full Load"
                            ? "bg-emerald-100 text-emerald-800"
                            : t.status === "Normal"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. CLASSROOM USAGE REPORT */}
      {activeReport === "classroom_usage" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Classroom & Laboratory Utilization
              </h2>
              <p className="text-xs text-slate-500 font-khmer">
                អត្រាប្រើប្រាស់បន្ទប់សិក្សា និងបន្ទប់កុំព្យូទ័រ (ផ្អែកលើ ៣០
                ម៉ោងក្នុងមួយសប្តាហ៍)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classroomUsageData.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">
                    {r.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200">
                    Cap: {r.capacity}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  {r.building} • {r.room_type}
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Utilization Rate</span>
                    <span>{r.utilizationRate}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        r.utilizationRate > 50
                          ? "bg-blue-600"
                          : "bg-emerald-500"
                      }`}
                      style={{ width: `${r.utilizationRate}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                  <span>
                    Occupied: <strong>{r.occupiedSlots} slots</strong>
                  </span>
                  <span>
                    Available: <strong>{r.freeSlots} slots</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. SCHEDULE BY TEACHER */}
      {activeReport === "by_teacher" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Individual Teacher Teaching Schedule
              </h2>
              <p className="text-xs text-slate-500 font-khmer">
                កាលវិភាគបង្រៀនផ្ទាល់ខ្លួនរបស់សាស្ត្រាចារ្យ
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-600">
                Select Teacher:
              </label>
              <select
                value={selectedTeacherId}
                onChange={(e) => setSelectedTeacherId(Number(e.target.value))}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-semibold"
              >
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.name_kh})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3"> ថ្ងៃ</th>
                  <th className="py-2.5 px-3"> ម៉ោង</th>
                  <th className="py-2.5 px-3"> មុខវិជ្ជា</th>
                  <th className="py-2.5 px-3"> ថ្នាក់</th>
                  <th className="py-2.5 px-3"> បន្ទប់</th>
                  <th className="py-2.5 px-3">ក្រេឌីត</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schedules
                  .filter((s) => s.teacher_id === selectedTeacherId)
                  .map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {s.day?.name} ({s.day?.name_kh})
                      </td>
                      <td className="py-2.5 px-3 font-mono text-blue-900">
                        {s.timeSlot?.label}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {s.subject?.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {s.academicClass?.name}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-800">
                        {s.classroom?.name}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-blue-700">
                        {s.subject?.credit} cr
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. DAILY DISTRIBUTION */}
      {activeReport === "daily_distribution" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-900">
              Weekly Classes Distribution
            </h2>
            <p className="text-xs text-slate-500 font-khmer">
              ការបែងចែកចំនួនម៉ោងបង្រៀនប្រចាំថ្ងៃ
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {dayDistributionData.map((d) => (
              <div
                key={d.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-center space-y-2"
              >
                <div className="font-bold text-sm text-slate-900">{d.name}</div>
                <div className="text-xs font-khmer text-slate-500">
                  {d.name_kh}
                </div>
                <div className="text-2xl font-extrabold text-blue-900">
                  {d.count}
                </div>
                <div className="text-[10px] text-slate-500">
                  {d.percentage}% of total schedule
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
