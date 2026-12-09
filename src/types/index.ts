export interface Department {
  id: number;
  name: string;
  name_kh: string;
  code: string;
  created_at?: string;
  updated_at?: string;
}

export interface Teacher {
  id: number;
  user_id?: number;
  teacher_code: string;
  name: string;
  name_kh: string;
  phone: string;
  email: string;
  department_id: number;
  qualification?: string;
  gender?: 'Male' | 'Female';
  created_at?: string;
  updated_at?: string;
}

export interface Subject {
  id: number;
  code: string;
  name: string;
  name_kh: string;
  credit: number;
  department_id: number;
  theory_hours?: number;
  practice_hours?: number;
  created_at?: string;
  updated_at?: string;
}

export interface AcademicClass {
  id: number;
  name: string;
  name_kh: string;
  department_id: number;
  year: number; // 1, 2, 3, 4
  group: string; // Group A, Group B, CS1, IT2, etc.
  total_students?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Classroom {
  id: number;
  name: string;
  building: string;
  capacity: number;
  room_type: 'Lecture Hall' | 'Computer Lab' | 'Hardware Lab' | 'Standard Room' | 'Workshop';
  equipment?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Day {
  id: number;
  name: string; // Monday, Tuesday, ...
  name_kh: string; // ថ្ងៃចន្ទ, ថ្ងៃអង្គារ, ...
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface TimeSlot {
  id: number;
  label: string; // e.g. 07:00 - 08:30
  start_time: string; // e.g. 07:00
  end_time: string; // e.g. 08:30
  period_type?: 'Morning' | 'Afternoon' | 'Evening';
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface AcademicYear {
  id: number;
  name: string; // e.g. 2025-2026
  is_current: boolean;
  start_date?: string;
  end_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Semester {
  id: number;
  name: string; // e.g. Semester I
  name_kh?: string; // ឆមាសទី ១
  code: string; // S1, S2
  created_at?: string;
  updated_at?: string;
}

export interface Schedule {
  id: number;
  subject_id: number;
  teacher_id: number;
  class_id: number;
  classroom_id: number;
  day_id: number;
  time_slot_id: number;
  academic_year_id: number;
  semester_id: number;
  color_code?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

// Populated Schedule with relations for easy display
export interface EnrichedSchedule extends Schedule {
  subject?: Subject;
  teacher?: Teacher;
  academicClass?: AcademicClass;
  classroom?: Classroom;
  day?: Day;
  timeSlot?: TimeSlot;
  academicYear?: AcademicYear;
  semester?: Semester;
  department?: Department;
}

export interface ScheduleConflict {
  type: 'teacher' | 'classroom' | 'class';
  title: string;
  description: string;
  description_kh: string;
  existingSchedule: EnrichedSchedule;
  conflictingField: string;
}

export interface UniversitySettings {
  university_name_en: string;
  university_name_kh: string;
  faculty_name_en: string;
  faculty_name_kh: string;
  dean_name_en: string;
  dean_name_kh: string;
  dean_title_kh: string;
  prepared_by_name: string;
  prepared_by_title: string;
  address: string;
  logo_url: string;
  prevent_conflicts_strictly: boolean;
}

export type ActiveTab =
  | 'dashboard'
  | 'schedules'
  | 'teachers'
  | 'subjects'
  | 'departments'
  | 'classes'
  | 'classrooms'
  | 'time_slots'
  | 'academic_years'
  | 'semesters'
  | 'reports'
  | 'laravel_code'
  | 'settings';
