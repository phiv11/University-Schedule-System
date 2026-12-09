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
  UniversitySettings
} from '../types';
import {
  initialDepartments,
  initialTeachers,
  initialSubjects,
  initialClasses,
  initialClassrooms,
  initialDays,
  initialTimeSlots,
  initialAcademicYears,
  initialSemesters,
  initialSchedules,
  initialUniversitySettings
} from '../data/initialData';

const STORAGE_KEYS = {
  DEPARTMENTS: 'univ_sched_departments_v1',
  TEACHERS: 'univ_sched_teachers_v1',
  SUBJECTS: 'univ_sched_subjects_v1',
  CLASSES: 'univ_sched_classes_v1',
  CLASSROOMS: 'univ_sched_classrooms_v1',
  DAYS: 'univ_sched_days_v1',
  TIME_SLOTS: 'univ_sched_time_slots_v1',
  ACADEMIC_YEARS: 'univ_sched_academic_years_v1',
  SEMESTERS: 'univ_sched_semesters_v1',
  SCHEDULES: 'univ_sched_schedules_v1',
  SETTINGS: 'univ_sched_settings_v1',
};

export class StorageService {
  private static getItem<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.error(`Error reading ${key} from storage:`, e);
      return defaultValue;
    }
  }

  private static setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error writing ${key} to storage:`, e);
    }
  }

  public static getDepartments(): Department[] {
    return this.getItem(STORAGE_KEYS.DEPARTMENTS, initialDepartments);
  }
  public static saveDepartments(data: Department[]): void {
    this.setItem(STORAGE_KEYS.DEPARTMENTS, data);
  }

  public static getTeachers(): Teacher[] {
    return this.getItem(STORAGE_KEYS.TEACHERS, initialTeachers);
  }
  public static saveTeachers(data: Teacher[]): void {
    this.setItem(STORAGE_KEYS.TEACHERS, data);
  }

  public static getSubjects(): Subject[] {
    return this.getItem(STORAGE_KEYS.SUBJECTS, initialSubjects);
  }
  public static saveSubjects(data: Subject[]): void {
    this.setItem(STORAGE_KEYS.SUBJECTS, data);
  }

  public static getClasses(): AcademicClass[] {
    return this.getItem(STORAGE_KEYS.CLASSES, initialClasses);
  }
  public static saveClasses(data: AcademicClass[]): void {
    this.setItem(STORAGE_KEYS.CLASSES, data);
  }

  public static getClassrooms(): Classroom[] {
    return this.getItem(STORAGE_KEYS.CLASSROOMS, initialClassrooms);
  }
  public static saveClassrooms(data: Classroom[]): void {
    this.setItem(STORAGE_KEYS.CLASSROOMS, data);
  }

  public static getDays(): Day[] {
    return this.getItem(STORAGE_KEYS.DAYS, initialDays);
  }
  public static saveDays(data: Day[]): void {
    this.setItem(STORAGE_KEYS.DAYS, data);
  }

  public static getTimeSlots(): TimeSlot[] {
    return this.getItem(STORAGE_KEYS.TIME_SLOTS, initialTimeSlots);
  }
  public static saveTimeSlots(data: TimeSlot[]): void {
    this.setItem(STORAGE_KEYS.TIME_SLOTS, data);
  }

  public static getAcademicYears(): AcademicYear[] {
    return this.getItem(STORAGE_KEYS.ACADEMIC_YEARS, initialAcademicYears);
  }
  public static saveAcademicYears(data: AcademicYear[]): void {
    this.setItem(STORAGE_KEYS.ACADEMIC_YEARS, data);
  }

  public static getSemesters(): Semester[] {
    return this.getItem(STORAGE_KEYS.SEMESTERS, initialSemesters);
  }
  public static saveSemesters(data: Semester[]): void {
    this.setItem(STORAGE_KEYS.SEMESTERS, data);
  }

  public static getSchedules(): Schedule[] {
    return this.getItem(STORAGE_KEYS.SCHEDULES, initialSchedules);
  }
  public static saveSchedules(data: Schedule[]): void {
    this.setItem(STORAGE_KEYS.SCHEDULES, data);
  }

  public static getSettings(): UniversitySettings {
    return this.getItem(STORAGE_KEYS.SETTINGS, initialUniversitySettings);
  }
  public static saveSettings(data: UniversitySettings): void {
    this.setItem(STORAGE_KEYS.SETTINGS, data);
  }

  public static resetToFactoryDefaults(): void {
    localStorage.clear();
    this.saveDepartments(initialDepartments);
    this.saveTeachers(initialTeachers);
    this.saveSubjects(initialSubjects);
    this.saveClasses(initialClasses);
    this.saveClassrooms(initialClassrooms);
    this.saveDays(initialDays);
    this.saveTimeSlots(initialTimeSlots);
    this.saveAcademicYears(initialAcademicYears);
    this.saveSemesters(initialSemesters);
    this.saveSchedules(initialSchedules);
    this.saveSettings(initialUniversitySettings);
  }

  public static exportAllData(): string {
    const fullBackup = {
      version: '1.0.0',
      exported_at: new Date().toISOString(),
      departments: this.getDepartments(),
      teachers: this.getTeachers(),
      subjects: this.getSubjects(),
      classes: this.getClasses(),
      classrooms: this.getClassrooms(),
      days: this.getDays(),
      time_slots: this.getTimeSlots(),
      academic_years: this.getAcademicYears(),
      semesters: this.getSemesters(),
      schedules: this.getSchedules(),
      settings: this.getSettings(),
    };
    return JSON.stringify(fullBackup, null, 2);
  }

  public static importAllData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.departments) this.saveDepartments(data.departments);
      if (data.teachers) this.saveTeachers(data.teachers);
      if (data.subjects) this.saveSubjects(data.subjects);
      if (data.classes) this.saveClasses(data.classes);
      if (data.classrooms) this.saveClassrooms(data.classrooms);
      if (data.days) this.saveDays(data.days);
      if (data.time_slots) this.saveTimeSlots(data.time_slots);
      if (data.academic_years) this.saveAcademicYears(data.academic_years);
      if (data.semesters) this.saveSemesters(data.semesters);
      if (data.schedules) this.saveSchedules(data.schedules);
      if (data.settings) this.saveSettings(data.settings);
      return true;
    } catch (e) {
      console.error('Failed to import backup json:', e);
      return false;
    }
  }
}
