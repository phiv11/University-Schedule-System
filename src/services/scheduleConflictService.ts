import {
  Schedule,
  EnrichedSchedule,
  ScheduleConflict,
  Teacher,
  Classroom,
  AcademicClass,
  Subject,
  Day,
  TimeSlot,
  Department
} from '../types';

export interface ValidationScheduleInput {
  id?: number;
  subject_id: number;
  teacher_id: number;
  class_id: number;
  classroom_id: number;
  day_id: number;
  time_slot_id: number;
  academic_year_id: number;
  semester_id: number;
}

export class ScheduleConflictService {
  /**
   * Enrich a list of schedules with relational entities
   */
  public static enrichSchedules(
    schedules: Schedule[],
    subjects: Subject[],
    teachers: Teacher[],
    classes: AcademicClass[],
    classrooms: Classroom[],
    days: Day[],
    timeSlots: TimeSlot[],
    departments: Department[]
  ): EnrichedSchedule[] {
    return schedules.map(s => {
      const subject = subjects.find(sub => sub.id === s.subject_id);
      const teacher = teachers.find(t => t.id === s.teacher_id);
      const academicClass = classes.find(c => c.id === s.class_id);
      const classroom = classrooms.find(r => r.id === s.classroom_id);
      const day = days.find(d => d.id === s.day_id);
      const timeSlot = timeSlots.find(ts => ts.id === s.time_slot_id);
      const department = academicClass ? departments.find(d => d.id === academicClass.department_id) : undefined;

      return {
        ...s,
        subject,
        teacher,
        academicClass,
        classroom,
        day,
        timeSlot,
        department
      };
    });
  }

  /**
   * Check for schedule conflicts
   * Returns array of conflicts found
   */
  public static checkConflicts(
    newSchedule: ValidationScheduleInput,
    allSchedules: EnrichedSchedule[],
    subjects: Subject[],
    teachers: Teacher[],
    classes: AcademicClass[],
    classrooms: Classroom[],
    days: Day[],
    timeSlots: TimeSlot[]
  ): ScheduleConflict[] {
    const conflicts: ScheduleConflict[] = [];

    // Filter to schedules in the same academic year and semester
    const candidateSchedules = allSchedules.filter(s =>
      s.academic_year_id === Number(newSchedule.academic_year_id) &&
      s.semester_id === Number(newSchedule.semester_id) &&
      s.day_id === Number(newSchedule.day_id) &&
      s.time_slot_id === Number(newSchedule.time_slot_id) &&
      (newSchedule.id ? s.id !== newSchedule.id : true)
    );

    const targetDay = days.find(d => d.id === Number(newSchedule.day_id))?.name || 'Selected Day';
    const targetSlot = timeSlots.find(ts => ts.id === Number(newSchedule.time_slot_id))?.label || 'Selected Time';

    for (const existing of candidateSchedules) {
      // 1. Teacher conflict check
      if (existing.teacher_id === Number(newSchedule.teacher_id)) {
        const teacherObj = teachers.find(t => t.id === Number(newSchedule.teacher_id));
        const teacherName = teacherObj?.name || 'Teacher';
        const teacherKh = teacherObj?.name_kh || '';
        const existingClass = existing.academicClass?.name || 'another class';
        const existingSubject = existing.subject?.name || 'a subject';
        const existingRoom = existing.classroom?.name || 'a classroom';

        conflicts.push({
          type: 'teacher',
          title: `Teacher Assignment Conflict: ${teacherName}`,
          description: `Teacher conflict detected. ${teacherName} (${teacherKh}) is already assigned to teach "${existingSubject}" for ${existingClass} in ${existingRoom} on ${targetDay} (${targetSlot}).`,
          description_kh: `មានការជាន់គ្នាកាលវិភាគគ្រូបង្រៀន៖ ${teacherKh} កំពុងបង្រៀនមុខវិជ្ជា "${existing.subject?.name_kh || existingSubject}" សម្រាប់ថ្នាក់ ${existing.academicClass?.name_kh || existingClass} នៅបន្ទប់ ${existingRoom} នៅពេលនេះរួចហើយ។`,
          existingSchedule: existing,
          conflictingField: 'teacher_id'
        });
      }

      // 2. Classroom conflict check
      if (existing.classroom_id === Number(newSchedule.classroom_id)) {
        const roomObj = classrooms.find(r => r.id === Number(newSchedule.classroom_id));
        const roomName = roomObj?.name || 'Classroom';
        const existingClass = existing.academicClass?.name || 'another class';
        const existingSubject = existing.subject?.name || 'a subject';
        const existingTeacher = existing.teacher?.name || 'another teacher';

        conflicts.push({
          type: 'classroom',
          title: `Classroom Occupancy Conflict: ${roomName}`,
          description: `Classroom conflict detected. ${roomName} is already occupied by ${existingClass} with ${existingTeacher} for "${existingSubject}" on ${targetDay} (${targetSlot}).`,
          description_kh: `មានការជាន់គ្នាបន្ទប់សិក្សា៖ បន្ទប់ ${roomName} កំពុងត្រូវបានប្រើប្រាស់ដោយថ្នាក់ ${existing.academicClass?.name_kh || existingClass} មុខវិជ្ជា "${existing.subject?.name_kh || existingSubject}" នៅពេលនេះរួចហើយ។`,
          existingSchedule: existing,
          conflictingField: 'classroom_id'
        });
      }

      // 3. Class / Group conflict check
      if (existing.class_id === Number(newSchedule.class_id)) {
        const classObj = classes.find(c => c.id === Number(newSchedule.class_id));
        const className = classObj?.name || 'Class';
        const classKh = classObj?.name_kh || '';
        const existingSubject = existing.subject?.name || 'a subject';
        const existingTeacher = existing.teacher?.name || 'another teacher';
        const existingRoom = existing.classroom?.name || 'a classroom';

        conflicts.push({
          type: 'class',
          title: `Class Schedule Conflict: ${className}`,
          description: `Class conflict detected. ${className} (${classKh}) already has a scheduled class "${existingSubject}" with ${existingTeacher} in ${existingRoom} on ${targetDay} (${targetSlot}).`,
          description_kh: `មានការជាន់គ្នាកាលវិភាគថ្នាក់រៀន៖ ថ្នាក់ ${classKh} មានកាលវិភាគរៀនមុខវិជ្ជា "${existing.subject?.name_kh || existingSubject}" ជាមួយ ${existingTeacher} នៅបន្ទប់ ${existingRoom} នៅពេលនេះរួចហើយ។`,
          existingSchedule: existing,
          conflictingField: 'class_id'
        });
      }
    }

    return conflicts;
  }

  /**
   * Scan entire database for all existing conflict pairs
   */
  public static scanAllConflicts(enrichedSchedules: EnrichedSchedule[]): ScheduleConflict[] {
    const allDetectedConflicts: ScheduleConflict[] = [];

    for (let i = 0; i < enrichedSchedules.length; i++) {
      for (let j = i + 1; j < enrichedSchedules.length; j++) {
        const a = enrichedSchedules[i];
        const b = enrichedSchedules[j];

        if (
          a.academic_year_id === b.academic_year_id &&
          a.semester_id === b.semester_id &&
          a.day_id === b.day_id &&
          a.time_slot_id === b.time_slot_id
        ) {
          const dayName = a.day?.name || 'Day';
          const timeSlot = a.timeSlot?.label || 'Time';

          if (a.teacher_id === b.teacher_id) {
            allDetectedConflicts.push({
              type: 'teacher',
              title: `Teacher double-booking: ${a.teacher?.name}`,
              description: `${a.teacher?.name} is booked simultaneously in ${a.academicClass?.name} (${a.classroom?.name}) and ${b.academicClass?.name} (${b.classroom?.name}) on ${dayName} ${timeSlot}`,
              description_kh: `${a.teacher?.name_kh} ត្រូវបានកំណត់ម៉ោងជាន់គ្នានៅ ${a.academicClass?.name_kh} និង ${b.academicClass?.name_kh} (${dayName} ${timeSlot})`,
              existingSchedule: b,
              conflictingField: 'teacher_id'
            });
          }

          if (a.classroom_id === b.classroom_id) {
            allDetectedConflicts.push({
              type: 'classroom',
              title: `Room double-booking: ${a.classroom?.name}`,
              description: `Room ${a.classroom?.name} is assigned to both ${a.academicClass?.name} and ${b.academicClass?.name} on ${dayName} ${timeSlot}`,
              description_kh: `បន្ទប់ ${a.classroom?.name} ត្រូវប្រើដោយថ្នាក់ ${a.academicClass?.name_kh} និង ${b.academicClass?.name_kh} ក្នុងពេលតែមួយ`,
              existingSchedule: b,
              conflictingField: 'classroom_id'
            });
          }

          if (a.class_id === b.class_id) {
            allDetectedConflicts.push({
              type: 'class',
              title: `Class double-booking: ${a.academicClass?.name}`,
              description: `${a.academicClass?.name} has multiple subjects (${a.subject?.name} & ${b.subject?.name}) scheduled on ${dayName} ${timeSlot}`,
              description_kh: `ថ្នាក់ ${a.academicClass?.name_kh} មានមុខវិជ្ជាពីរជាន់គ្នានៅពេលតែមួយ (${dayName} ${timeSlot})`,
              existingSchedule: b,
              conflictingField: 'class_id'
            });
          }
        }
      }
    }

    return allDetectedConflicts;
  }
}
