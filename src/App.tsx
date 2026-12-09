import React, { useState, useEffect, useMemo } from 'react';
import {
  Department,
  Teacher,
  Subject,
  AcademicClass,
  Classroom,
  Day,
  TimeSlot,
  AcademicYear,
  Semester,
  Schedule,
  EnrichedSchedule,
  UniversitySettings,
  ActiveTab,
  ScheduleConflict
} from './types';
import { StorageService } from './services/storageService';
import { ScheduleConflictService } from './services/scheduleConflictService';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/dashboard/DashboardView';
import { ScheduleTimetable } from './components/schedules/ScheduleTimetable';
import { ScheduleFormModal } from './components/schedules/ScheduleFormModal';
import { OfficialPdfModal } from './components/schedules/OfficialPdfModal';
import { CrudListView } from './components/crud/CrudListView';
import { ReportsView } from './components/reports/ReportsView';
import { LaravelCodeExplorer } from './components/laravel/LaravelCodeExplorer';
import { SettingsView } from './components/settings/SettingsView';
import { PdfService } from './services/pdfService';

export default function App() {
  // 1. Primary Academic State
  const [departments, setDepartments] = useState<Department[]>(() => StorageService.getDepartments());
  const [teachers, setTeachers] = useState<Teacher[]>(() => StorageService.getTeachers());
  const [subjects, setSubjects] = useState<Subject[]>(() => StorageService.getSubjects());
  const [classes, setClasses] = useState<AcademicClass[]>(() => StorageService.getClasses());
  const [classrooms, setClassrooms] = useState<Classroom[]>(() => StorageService.getClassrooms());
  const [days, setDays] = useState<Day[]>(() => StorageService.getDays());
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(() => StorageService.getTimeSlots());
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(() => StorageService.getAcademicYears());
  const [semesters, setSemesters] = useState<Semester[]>(() => StorageService.getSemesters());
  const [schedules, setSchedules] = useState<Schedule[]>(() => StorageService.getSchedules());
  const [settings, setSettings] = useState<UniversitySettings>(() => StorageService.getSettings());

  // 2. Navigation and Filter State
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [globalSearch, setGlobalSearch] = useState<string>('');

  const [selectedYearId, setSelectedYearId] = useState<number>(() => {
    const current = academicYears.find((y) => y.is_current);
    return current?.id || academicYears[0]?.id || 1;
  });
  const [selectedSemesterId, setSelectedSemesterId] = useState<number>(() => semesters[0]?.id || 1);
  const [selectedDeptId, setSelectedDeptId] = useState<number | 'all'>('all');
  const [selectedClassId, setSelectedClassId] = useState<number | 'all'>('all');

  // 3. Modals State
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<EnrichedSchedule | null>(null);
  const [defaultSlotDay, setDefaultSlotDay] = useState<number | undefined>();
  const [defaultSlotTime, setDefaultSlotTime] = useState<number | undefined>();
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // 4. Enrich schedules with relational entities
  const enrichedSchedules: EnrichedSchedule[] = useMemo(() => {
    return ScheduleConflictService.enrichSchedules(
      schedules,
      subjects,
      teachers,
      classes,
      classrooms,
      days,
      timeSlots,
      departments
    );
  }, [schedules, subjects, teachers, classes, classrooms, days, timeSlots, departments]);

  // 5. Detect all conflicts in currently loaded schedules
  const allDetectedConflicts: ScheduleConflict[] = useMemo(() => {
    return ScheduleConflictService.scanAllConflicts(enrichedSchedules);
  }, [enrichedSchedules]);

  // Sync to Storage whenever collections change
  useEffect(() => {
    StorageService.saveDepartments(departments);
  }, [departments]);
  useEffect(() => {
    StorageService.saveTeachers(teachers);
  }, [teachers]);
  useEffect(() => {
    StorageService.saveSubjects(subjects);
  }, [subjects]);
  useEffect(() => {
    StorageService.saveClasses(classes);
  }, [classes]);
  useEffect(() => {
    StorageService.saveClassrooms(classrooms);
  }, [classrooms]);
  useEffect(() => {
    StorageService.saveDays(days);
  }, [days]);
  useEffect(() => {
    StorageService.saveTimeSlots(timeSlots);
  }, [timeSlots]);
  useEffect(() => {
    StorageService.saveAcademicYears(academicYears);
  }, [academicYears]);
  useEffect(() => {
    StorageService.saveSemesters(semesters);
  }, [semesters]);
  useEffect(() => {
    StorageService.saveSchedules(schedules);
  }, [schedules]);
  useEffect(() => {
    StorageService.saveSettings(settings);
  }, [settings]);

  // Handle Save (Create or Update) Schedule
  const handleSaveSchedule = (scheduleData: Partial<Schedule>) => {
    if (scheduleData.id) {
      // Update existing
      setSchedules((prev) =>
        prev.map((s) => (s.id === scheduleData.id ? ({ ...s, ...scheduleData, updated_at: new Date().toISOString() } as Schedule) : s))
      );
    } else {
      // Create new
      const newId = schedules.length > 0 ? Math.max(...schedules.map((s) => s.id)) + 1 : 1;
      const newRecord: Schedule = {
        id: newId,
        subject_id: Number(scheduleData.subject_id),
        teacher_id: Number(scheduleData.teacher_id),
        class_id: Number(scheduleData.class_id),
        classroom_id: Number(scheduleData.classroom_id),
        day_id: Number(scheduleData.day_id),
        time_slot_id: Number(scheduleData.time_slot_id),
        academic_year_id: Number(scheduleData.academic_year_id),
        semester_id: Number(scheduleData.semester_id),
        color_code: scheduleData.color_code || 'blue',
        notes: scheduleData.notes || '',
        created_at: new Date().toISOString(),
      };
      setSchedules((prev) => [...prev, newRecord]);
    }
  };

  const handleDeleteSchedule = (id: number) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  };

  // Generic Save for CRUD items
  const handleSaveCrudItem = (type: ActiveTab, item: any) => {
    if (type === 'teachers') {
      if (item.id) {
        setTeachers((prev) => prev.map((t) => (t.id === item.id ? { ...t, ...item } : t)));
      } else {
        const newId = teachers.length > 0 ? Math.max(...teachers.map((t) => t.id)) + 1 : 1;
        setTeachers((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'subjects') {
      if (item.id) {
        setSubjects((prev) => prev.map((s) => (s.id === item.id ? { ...s, ...item } : s)));
      } else {
        const newId = subjects.length > 0 ? Math.max(...subjects.map((s) => s.id)) + 1 : 1;
        setSubjects((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'departments') {
      if (item.id) {
        setDepartments((prev) => prev.map((d) => (d.id === item.id ? { ...d, ...item } : d)));
      } else {
        const newId = departments.length > 0 ? Math.max(...departments.map((d) => d.id)) + 1 : 1;
        setDepartments((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'classes') {
      if (item.id) {
        setClasses((prev) => prev.map((c) => (c.id === item.id ? { ...c, ...item } : c)));
      } else {
        const newId = classes.length > 0 ? Math.max(...classes.map((c) => c.id)) + 1 : 1;
        setClasses((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'classrooms') {
      if (item.id) {
        setClassrooms((prev) => prev.map((r) => (r.id === item.id ? { ...r, ...item } : r)));
      } else {
        const newId = classrooms.length > 0 ? Math.max(...classrooms.map((r) => r.id)) + 1 : 1;
        setClassrooms((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'time_slots') {
      if (item.id) {
        setTimeSlots((prev) => prev.map((ts) => (ts.id === item.id ? { ...ts, ...item } : ts)));
      } else {
        const newId = timeSlots.length > 0 ? Math.max(...timeSlots.map((ts) => ts.id)) + 1 : 1;
        setTimeSlots((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'academic_years') {
      if (item.id) {
        setAcademicYears((prev) => prev.map((ay) => (ay.id === item.id ? { ...ay, ...item } : ay)));
      } else {
        const newId = academicYears.length > 0 ? Math.max(...academicYears.map((ay) => ay.id)) + 1 : 1;
        setAcademicYears((prev) => [...prev, { ...item, id: newId }]);
      }
    } else if (type === 'semesters') {
      if (item.id) {
        setSemesters((prev) => prev.map((sem) => (sem.id === item.id ? { ...sem, ...item } : sem)));
      } else {
        const newId = semesters.length > 0 ? Math.max(...semesters.map((sem) => sem.id)) + 1 : 1;
        setSemesters((prev) => [...prev, { ...item, id: newId }]);
      }
    }
  };

  // Generic Delete for CRUD items
  const handleDeleteCrudItem = (type: ActiveTab, id: number) => {
    if (type === 'teachers') setTeachers((prev) => prev.filter((t) => t.id !== id));
    else if (type === 'subjects') setSubjects((prev) => prev.filter((s) => s.id !== id));
    else if (type === 'departments') setDepartments((prev) => prev.filter((d) => d.id !== id));
    else if (type === 'classes') setClasses((prev) => prev.filter((c) => c.id !== id));
    else if (type === 'classrooms') setClassrooms((prev) => prev.filter((r) => r.id !== id));
    else if (type === 'time_slots') setTimeSlots((prev) => prev.filter((ts) => ts.id !== id));
    else if (type === 'academic_years') setAcademicYears((prev) => prev.filter((ay) => ay.id !== id));
    else if (type === 'semesters') setSemesters((prev) => prev.filter((sem) => sem.id !== id));
  };

  // Reset to initial seeds
  const handleResetSeeds = () => {
    StorageService.resetToFactoryDefaults();
    setDepartments(StorageService.getDepartments());
    setTeachers(StorageService.getTeachers());
    setSubjects(StorageService.getSubjects());
    setClasses(StorageService.getClasses());
    setClassrooms(StorageService.getClassrooms());
    setDays(StorageService.getDays());
    setTimeSlots(StorageService.getTimeSlots());
    setAcademicYears(StorageService.getAcademicYears());
    setSemesters(StorageService.getSemesters());
    setSchedules(StorageService.getSchedules());
    setSettings(StorageService.getSettings());
    alert('Database successfully restored to default 20 teachers, 10 subjects, and timetable seeds.');
  };

  const handleOpenCreateModal = (dayId?: number, slotId?: number) => {
    setEditingSchedule(null);
    setDefaultSlotDay(dayId);
    setDefaultSlotTime(slotId);
    setIsScheduleModalOpen(true);
  };

  const handleOpenEditModal = (schedule: EnrichedSchedule) => {
    setEditingSchedule(schedule);
    setIsScheduleModalOpen(true);
  };

  const selectedAcademicYear = academicYears.find((y) => y.id === selectedYearId) || academicYears[0];
  const selectedSemester = semesters.find((s) => s.id === selectedSemesterId) || semesters[0];
  const selectedClass = classes.find((c) => c.id === selectedClassId);
  const selectedDept = departments.find((d) => d.id === selectedDeptId);

  // Schedules formatted for PDF preview
  const pdfFilteredSchedules = useMemo(() => {
    return enrichedSchedules.filter((s) => {
      if (s.academic_year_id !== selectedYearId) return false;
      if (s.semester_id !== selectedSemesterId) return false;
      if (selectedClassId !== 'all' && s.class_id !== selectedClassId) return false;
      return true;
    });
  }, [enrichedSchedules, selectedYearId, selectedSemesterId, selectedClassId]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      
      {/* Top Navigation Bar */}
      <Navbar
        currentAcademicYear={selectedAcademicYear}
        currentSemester={selectedSemester}
        conflicts={allDetectedConflicts}
        onOpenNewSchedule={() => handleOpenCreateModal()}
        onViewPdf={() => setIsPdfModalOpen(true)}
        searchQuery={globalSearch}
        onSearchChange={setGlobalSearch}
        onNavigate={setActiveTab}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          counts={{
            teachers: teachers.length,
            subjects: subjects.length,
            departments: departments.length,
            classes: classes.length,
            classrooms: classrooms.length,
            schedules: schedules.length,
          }}
          onResetSeed={handleResetSeeds}
        />

        {/* Dynamic Main Content Canvas */}
        <main className="flex-1 overflow-y-auto bg-slate-50/60 pb-16">
          
          {activeTab === 'dashboard' && (
            <DashboardView
              schedules={enrichedSchedules}
              teachers={teachers}
              subjects={subjects}
              classes={classes}
              classrooms={classrooms}
              departments={departments}
              days={days}
              timeSlots={timeSlots}
              conflicts={allDetectedConflicts}
              onNavigate={setActiveTab}
              onOpenNewSchedule={() => handleOpenCreateModal()}
              onOpenPdfModal={() => setIsPdfModalOpen(true)}
            />
          )}

          {activeTab === 'schedules' && (
            <ScheduleTimetable
              schedules={enrichedSchedules}
              academicYears={academicYears}
              semesters={semesters}
              departments={departments}
              classes={classes}
              days={days}
              timeSlots={timeSlots}
              subjects={subjects}
              teachers={teachers}
              classrooms={classrooms}
              selectedYearId={selectedYearId}
              selectedSemesterId={selectedSemesterId}
              selectedDeptId={selectedDeptId}
              selectedClassId={selectedClassId}
              onYearChange={setSelectedYearId}
              onSemesterChange={setSelectedSemesterId}
              onDeptChange={setSelectedDeptId}
              onClassChange={setSelectedClassId}
              onOpenCreateModal={handleOpenCreateModal}
              onOpenEditModal={handleOpenEditModal}
              onDeleteSchedule={handleDeleteSchedule}
              onOpenPdfModal={() => setIsPdfModalOpen(true)}
              onDirectDownloadPdf={() => setIsPdfModalOpen(true)}
            />
          )}

          {(activeTab === 'teachers' ||
            activeTab === 'subjects' ||
            activeTab === 'departments' ||
            activeTab === 'classes' ||
            activeTab === 'classrooms' ||
            activeTab === 'time_slots' ||
            activeTab === 'academic_years' ||
            activeTab === 'semesters') && (
            <CrudListView
              entityType={activeTab}
              departments={departments}
              teachers={teachers}
              subjects={subjects}
              classes={classes}
              classrooms={classrooms}
              timeSlots={timeSlots}
              academicYears={academicYears}
              semesters={semesters}
              onSaveItem={handleSaveCrudItem}
              onDeleteItem={handleDeleteCrudItem}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              schedules={enrichedSchedules}
              teachers={teachers}
              subjects={subjects}
              classes={classes}
              classrooms={classrooms}
              departments={departments}
              days={days}
              timeSlots={timeSlots}
            />
          )}

          {activeTab === 'laravel_code' && <LaravelCodeExplorer />}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={setSettings}
              onResetFactoryData={handleResetSeeds}
              onDataImported={() => {
                setDepartments(StorageService.getDepartments());
                setTeachers(StorageService.getTeachers());
                setSubjects(StorageService.getSubjects());
                setClasses(StorageService.getClasses());
                setClassrooms(StorageService.getClassrooms());
                setDays(StorageService.getDays());
                setTimeSlots(StorageService.getTimeSlots());
                setAcademicYears(StorageService.getAcademicYears());
                setSemesters(StorageService.getSemesters());
                setSchedules(StorageService.getSchedules());
                setSettings(StorageService.getSettings());
              }}
            />
          )}

        </main>

      </div>

      {/* Schedule Create / Edit Modal with Live Conflict Guard */}
      <ScheduleFormModal
        isOpen={isScheduleModalOpen}
        onClose={() => {
          setIsScheduleModalOpen(false);
          setEditingSchedule(null);
        }}
        onSave={handleSaveSchedule}
        initialData={editingSchedule}
        allSchedules={enrichedSchedules}
        subjects={subjects}
        teachers={teachers}
        classes={classes}
        classrooms={classrooms}
        days={days}
        timeSlots={timeSlots}
        academicYears={academicYears}
        semesters={semesters}
        defaultDayId={defaultSlotDay}
        defaultSlotId={defaultSlotTime}
        defaultYearId={selectedYearId}
        defaultSemesterId={selectedSemesterId}
        defaultClassId={selectedClassId}
      />

      {/* Official Cambodian Timetable PDF Modal */}
      <OfficialPdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        schedules={pdfFilteredSchedules}
        academicClass={selectedClass || classes[0]}
        academicYear={selectedAcademicYear}
        semester={selectedSemester}
        department={selectedDept || departments[0]}
        days={days}
        timeSlots={timeSlots}
        settings={settings}
      />

    </div>
  );
}
