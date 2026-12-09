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

export const initialDepartments: Department[] = [
  { id: 1, name: 'Faculty of Computer Science', name_kh: 'មហាវិទ្យាល័យវិទ្យាសាស្ត្រកុំព្យូទ័រ', code: 'FCS' },
  { id: 2, name: 'Information Technology', name_kh: 'ដេប៉ាតឺម៉ង់បច្ចេកវិទ្យាព័ត៌មានវិទ្យា', code: 'DIT' },
  { id: 3, name: 'Electronics & Telecommunications', name_kh: 'ដេប៉ាតឺម៉ង់អេឡិចត្រូនិច និងទូរគមនាគមន៍', code: 'DET' },
  { id: 4, name: 'Digital Media & Graphic Design', name_kh: 'ដេប៉ាតឺម៉ង់ប្រព័ន្ធផ្សព្វផ្សាយ និងរចនាក្រាហ្វិក', code: 'DMG' },
  { id: 5, name: 'Information Systems & Business', name_kh: 'ដេប៉ាតឺម៉ង់ប្រព័ន្ធព័ត៌មានវិទ្យាពាណិជ្ជកម្ម', code: 'ISB' },
];

export const initialTeachers: Teacher[] = [
  { id: 1, user_id: 1, teacher_code: 'TCH-001', name: 'Dr. Dara Chan', name_kh: 'លោកបណ្ឌិត ចាន់ ដារ៉ា', phone: '012 889 901', email: 'chan.dara@univ.edu.kh', department_id: 1, qualification: 'Ph.D. in Computer Science', gender: 'Male' },
  { id: 2, user_id: 2, teacher_code: 'TCH-002', name: 'Sophea Meng', name_kh: 'អ្នកគ្រូ ម៉េង សុភា', phone: '010 776 543', email: 'meng.sophea@univ.edu.kh', department_id: 1, qualification: 'M.Sc. in Software Engineering', gender: 'Female' },
  { id: 3, user_id: 3, teacher_code: 'TCH-003', name: 'Vireak Soun', name_kh: 'លោក សួន វីរៈ', phone: '098 456 123', email: 'soun.vireak@univ.edu.kh', department_id: 2, qualification: 'M.Sc. in Computer Networks', gender: 'Male' },
  { id: 4, user_id: 4, teacher_code: 'TCH-004', name: 'Bopha Pich', name_kh: 'អ្នកគ្រូ ពេជ្រ បុប្ផា', phone: '089 332 110', email: 'pich.bopha@univ.edu.kh', department_id: 4, qualification: 'M.A. in Visual Arts & UI/UX', gender: 'Female' },
  { id: 5, user_id: 5, teacher_code: 'TCH-005', name: 'Kosal Heng', name_kh: 'លោក ហេង កុសល', phone: '017 654 987', email: 'heng.kosal@univ.edu.kh', department_id: 3, qualification: 'M.Eng. in Electronics', gender: 'Male' },
  { id: 6, user_id: 6, teacher_code: 'TCH-006', name: 'Rithy Sok', name_kh: 'លោក សុខ រិទ្ធី', phone: '011 223 344', email: 'sok.rithy@univ.edu.kh', department_id: 1, qualification: 'M.Sc. in Data Engineering', gender: 'Male' },
  { id: 7, user_id: 7, teacher_code: 'TCH-007', name: 'Chanthy Mao', name_kh: 'អ្នកគ្រូ ម៉ៅ ចាន់ធី', phone: '092 114 556', email: 'mao.chanthy@univ.edu.kh', department_id: 1, qualification: 'M.Ed. in Technical English', gender: 'Female' },
  { id: 8, user_id: 8, teacher_code: 'TCH-008', name: 'Rathana Chea', name_kh: 'លោក ជា រតនា', phone: '085 778 990', email: 'chea.rathana@univ.edu.kh', department_id: 2, qualification: 'M.Sc. in Web Engineering', gender: 'Male' },
  { id: 9, user_id: 9, teacher_code: 'TCH-009', name: 'Visal Kim', name_kh: 'លោក គឹម វិសាល', phone: '070 334 455', email: 'kim.visal@univ.edu.kh', department_id: 3, qualification: 'B.Eng. in Hardware & Embedded Systems', gender: 'Male' },
  { id: 10, user_id: 10, teacher_code: 'TCH-010', name: 'Sreyneang Prak', name_kh: 'អ្នកគ្រូ ប្រាក់ ស្រីនាង', phone: '015 667 788', email: 'prak.sreyneang@univ.edu.kh', department_id: 5, qualification: 'M.Sc. in Applied Mathematics', gender: 'Female' },
  { id: 11, user_id: 11, teacher_code: 'TCH-011', name: 'Samnang Bun', name_kh: 'លោក ប៊ុន សំណាង', phone: '012 334 991', email: 'bun.samnang@univ.edu.kh', department_id: 1, qualification: 'M.Sc. in Cyber Security', gender: 'Male' },
  { id: 12, user_id: 12, teacher_code: 'TCH-012', name: 'Kolap Seng', name_kh: 'អ្នកគ្រូ សេង កូឡាប', phone: '088 998 776', email: 'seng.kolap@univ.edu.kh', department_id: 4, qualification: 'B.A. in Multimedia Arts', gender: 'Female' },
  { id: 13, user_id: 13, teacher_code: 'TCH-013', name: 'Piseth Ouk', name_kh: 'លោក អ៊ុក ពិសិដ្ឋ', phone: '097 554 433', email: 'ouk.piseth@univ.edu.kh', department_id: 2, qualification: 'M.Sc. in Cloud Infrastructure', gender: 'Male' },
  { id: 14, user_id: 14, teacher_code: 'TCH-014', name: 'Mony Lim', name_kh: 'លោក លីម មុនី', phone: '016 443 221', email: 'lim.mony@univ.edu.kh', department_id: 3, qualification: 'M.Eng. in Telecommunication', gender: 'Male' },
  { id: 15, user_id: 15, teacher_code: 'TCH-015', name: 'Leakhena Ros', name_kh: 'អ្នកគ្រូ រស់ លក្ខិណា', phone: '077 889 001', email: 'ros.leakhena@univ.edu.kh', department_id: 1, qualification: 'Ph.D. in Artificial Intelligence', gender: 'Female' },
  { id: 16, user_id: 16, teacher_code: 'TCH-016', name: 'Sovann Ty', name_kh: 'លោក ទី សុវណ្ណ', phone: '010 445 667', email: 'ty.sovann@univ.edu.kh', department_id: 2, qualification: 'B.Sc. in Mobile App Development', gender: 'Male' },
  { id: 17, user_id: 17, teacher_code: 'TCH-017', name: 'Nita Ly', name_kh: 'អ្នកគ្រូ លី នីតា', phone: '093 221 889', email: 'ly.nita@univ.edu.kh', department_id: 5, qualification: 'M.B.A. in Information Systems', gender: 'Female' },
  { id: 18, user_id: 18, teacher_code: 'TCH-018', name: 'Bunthoeun Ken', name_kh: 'លោក កែន ប៊ុនថឿន', phone: '012 778 899', email: 'ken.bunthoeun@univ.edu.kh', department_id: 1, qualification: 'M.Sc. in Distributed Systems', gender: 'Male' },
  { id: 19, user_id: 19, teacher_code: 'TCH-019', name: 'Kalyan Long', name_kh: 'អ្នកគ្រូ ឡុង កល្យាណ', phone: '086 554 112', email: 'long.kalyan@univ.edu.kh', department_id: 4, qualification: 'M.Sc. in Interaction Design', gender: 'Female' },
  { id: 20, user_id: 20, teacher_code: 'TCH-020', name: 'Vannak Nuon', name_kh: 'លោក នួន វណ្ណៈ', phone: '069 887 665', email: 'nuon.vannak@univ.edu.kh', department_id: 3, qualification: 'M.Sc. in Embedded IoT', gender: 'Male' },
];

export const initialSubjects: Subject[] = [
  { id: 1, code: 'ELC-101', name: 'Basic Electronic', name_kh: 'អេឡិចត្រូនិកមូលដ្ឋាន', credit: 3.5, department_id: 3, theory_hours: 30, practice_hours: 30 },
  { id: 2, code: 'HWD-102', name: 'Computer Repair I', name_kh: 'ការជួសជុលកុំព្យូទ័រ កម្រិត ១', credit: 3.0, department_id: 3, theory_hours: 20, practice_hours: 40 },
  { id: 3, code: 'GDS-201', name: 'Graphic Design', name_kh: 'ការរចនាក្រាហ្វិកកុំព្យូទ័រ', credit: 3.0, department_id: 4, theory_hours: 20, practice_hours: 40 },
  { id: 4, code: 'ENG-101', name: 'English for Computer I', name_kh: 'ភាសាអង់គ្លេសសម្រាប់កុំព្យូទ័រ I', credit: 2.0, department_id: 1, theory_hours: 30, practice_hours: 0 },
  { id: 5, code: 'OFF-101', name: 'Office Application', name_kh: 'កម្មវិធីការិយាល័យកម្រិតខ្ពស់', credit: 3.0, department_id: 5, theory_hours: 20, practice_hours: 30 },
  { id: 6, code: 'DBS-202', name: 'Database Systems', name_kh: 'ប្រព័ន្ធគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ', credit: 3.5, department_id: 1, theory_hours: 30, practice_hours: 30 },
  { id: 7, code: 'WEB-301', name: 'Web Development', name_kh: 'ការអភិវឌ្ឍគេហទំព័រទំនើប', credit: 3.5, department_id: 2, theory_hours: 30, practice_hours: 30 },
  { id: 8, code: 'NET-201', name: 'Computer Networking', name_kh: 'បណ្តាញទំនាក់ទំនងកុំព្យូទ័រ', credit: 3.5, department_id: 2, theory_hours: 30, practice_hours: 30 },
  { id: 9, code: 'MTH-101', name: 'Mathematics for Computer', name_kh: 'គណិតវិទ្យាសម្រាប់កុំព្យូទ័រ', credit: 3.0, department_id: 5, theory_hours: 45, practice_hours: 0 },
  { id: 10, code: 'PRG-201', name: 'Java Programming', name_kh: 'ការសរសេរកម្មវិធីភាសា Java', credit: 4.0, department_id: 1, theory_hours: 30, practice_hours: 45 },
];

export const initialClasses: AcademicClass[] = [
  { id: 1, name: 'Year 1 - Group A', name_kh: 'ឆ្នាំទី ១ - ក្រុម A (CS)', department_id: 1, year: 1, group: 'Group A', total_students: 35 },
  { id: 2, name: 'Year 2 - Group B', name_kh: 'ឆ្នាំទី ២ - ក្រុម B (IT)', department_id: 2, year: 2, group: 'Group B', total_students: 32 },
  { id: 3, name: 'Year 3 - Group CS', name_kh: 'ឆ្នាំទី ៣ - ក្រុម CS (Software)', department_id: 1, year: 3, group: 'Group CS', total_students: 28 },
  { id: 4, name: 'Year 3 - Group IT', name_kh: 'ឆ្នាំទី ៣ - ក្រុម IT (Network)', department_id: 2, year: 3, group: 'Group IT', total_students: 30 },
  { id: 5, name: 'Year 4 - Group SWE', name_kh: 'ឆ្នាំទី ៤ - ក្រុម SWE (Senior)', department_id: 1, year: 4, group: 'Group SWE', total_students: 25 },
];

export const initialClassrooms: Classroom[] = [
  { id: 1, name: 'Room 101', building: 'Building A (Main)', capacity: 45, room_type: 'Lecture Hall', equipment: ['Smart Projector', 'Audio System', 'AC'] },
  { id: 2, name: 'Lab A - Software', building: 'Building B (Tech Wing)', capacity: 36, room_type: 'Computer Lab', equipment: ['36x Core i7 PCs', 'Gigabit LAN', 'Interactive Display'] },
  { id: 3, name: 'Lab B - Network', building: 'Building B (Tech Wing)', capacity: 32, room_type: 'Computer Lab', equipment: ['Cisco Routers', 'Server Racks', 'Managed Switches'] },
  { id: 4, name: 'Lecture Hall 201', building: 'Building A (Main)', capacity: 60, room_type: 'Lecture Hall', equipment: ['Dual Projectors', 'Wireless Mic', 'Tiered Seating'] },
  { id: 5, name: 'Hardware & IoT Lab', building: 'Building C (Engineering)', capacity: 30, room_type: 'Hardware Lab', equipment: ['Oscilloscopes', 'Soldering Stations', 'Arduino/Raspberry Pi Kits'] },
];

export const initialDays: Day[] = [
  { id: 1,name:'', name_kh: 'ថ្ងៃចន្ទ', sort_order: 1 },
  { id: 2,name:'', name_kh: 'ថ្ងៃអង្គារ', sort_order: 2 },
  { id: 3, name:'', name_kh: 'ថ្ងៃពុធ', sort_order: 3 },
  { id: 4, name:'', name_kh: 'ថ្ងៃព្រហស្បតិ៍', sort_order: 4 },
  { id: 5, name:'', name_kh: 'ថ្ងៃសុក្រ', sort_order: 5 },
];

export const initialTimeSlots: TimeSlot[] = [
  { id: 1, label: '07:00 - 08:30', start_time: '07:00', end_time: '08:30',  sort_order: 1 },
  { id: 2, label: '08:50 - 10:20', start_time: '08:50', end_time: '10:20',  sort_order: 2 },
  { id: 3, label: '10:30 - 12:00', start_time: '10:30', end_time: '12:00',  sort_order: 3 },
  { id: 4, label: '13:00 - 14:30', start_time: '13:00', end_time: '14:30', period_type: 'Afternoon', sort_order: 4 },
];

export const initialAcademicYears: AcademicYear[] = [
  { id: 1, name: '2025-2026', is_current: true, start_date: '2025-10-01', end_date: '2026-07-31' },
  { id: 2, name: '2026-2027', is_current: false, start_date: '2026-10-01', end_date: '2027-07-31' },
];

export const initialSemesters: Semester[] = [
  { id: 1, name: 'ឆ្នាំទី១', code: 'S1' },
  { id: 2, name: 'ឆ្នាំទី២', code: 'S2' },
  { id: 3, name: 'ឆ្នាំទី៣', code: 'S3' },
  { id: 4, name: 'ឆ្នាំទី៤', code: 'S4' },
];

// Initial pre-configured schedules (conflict-free and realistic)
export const initialSchedules: Schedule[] = [
  // Class 1 (Year 1 - Group A) Semester 1, Academic Year 1
  { id: 1, subject_id: 1, teacher_id: 5, class_id: 1, classroom_id: 5, day_id: 1, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'emerald' }, // Mon 07:00 Basic Electronic - Kosal Heng (HW Lab)
  { id: 2, subject_id: 4, teacher_id: 7, class_id: 1, classroom_id: 1, day_id: 1, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'amber' }, // Mon 08:50 English for Computer I - Chanthy Mao (Room 101)
  { id: 3, subject_id: 9, teacher_id: 10, class_id: 1, classroom_id: 1, day_id: 2, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'indigo' }, // Tue 07:00 Math for Computer - Sreyneang Prak (Room 101)
  { id: 4, subject_id: 5, teacher_id: 17, class_id: 1, classroom_id: 2, day_id: 2, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'cyan' }, // Tue 08:50 Office Application - Nita Ly (Lab A)
  { id: 5, subject_id: 2, teacher_id: 9, class_id: 1, classroom_id: 5, day_id: 3, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'rose' }, // Wed 07:00 Computer Repair I - Visal Kim (HW Lab)
  { id: 6, subject_id: 10, teacher_id: 1, class_id: 1, classroom_id: 2, day_id: 4, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'blue' }, // Thu 07:00 Java Programming - Dr. Dara Chan (Lab A)
  { id: 7, subject_id: 10, teacher_id: 1, class_id: 1, classroom_id: 2, day_id: 4, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'blue' }, // Thu 08:50 Java Lab - Dr. Dara Chan (Lab A)
  { id: 8, subject_id: 3, teacher_id: 4, class_id: 1, classroom_id: 2, day_id: 5, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'purple' }, // Fri 07:00 Graphic Design - Bopha Pich (Lab A)

  // Class 2 (Year 2 - Group B)
  { id: 9, subject_id: 6, teacher_id: 6, class_id: 2, classroom_id: 2, day_id: 1, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'indigo' }, // Mon 10:30 Database Systems - Rithy Sok (Lab A)
  { id: 10, subject_id: 8, teacher_id: 3, class_id: 2, classroom_id: 3, day_id: 2, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'teal' }, // Tue 10:30 Computer Networking - Vireak Soun (Lab B)
  { id: 11, subject_id: 7, teacher_id: 8, class_id: 2, classroom_id: 2, day_id: 3, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'amber' }, // Wed 08:50 Web Development - Rathana Chea (Lab A)
  { id: 12, subject_id: 10, teacher_id: 2, class_id: 2, classroom_id: 4, day_id: 4, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'blue' }, // Thu 10:30 Java Programming - Sophea Meng (Room 201)

  // Class 3 (Year 3 - Group CS)
  { id: 13, subject_id: 7, teacher_id: 8, class_id: 3, classroom_id: 2, day_id: 1, time_slot_id: 1, academic_year_id: 1, semester_id: 1, color_code: 'amber' }, // Mon 07:00 Web Dev - Rathana Chea (Lab A)
  { id: 14, subject_id: 6, teacher_id: 6, class_id: 3, classroom_id: 4, day_id: 2, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'indigo' }, // Tue 08:50 Advanced Database - Rithy Sok (Room 201)
  { id: 15, subject_id: 8, teacher_id: 13, class_id: 3, classroom_id: 3, day_id: 3, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'teal' }, // Wed 10:30 Cloud Infrastructure - Piseth Ouk (Lab B)
  { id: 16, subject_id: 10, teacher_id: 2, class_id: 3, classroom_id: 2, day_id: 5, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'blue' }, // Fri 08:50 Java Advanced - Sophea Meng (Lab A)

  // Class 4 (Year 3 - Group IT)
  { id: 17, subject_id: 8, teacher_id: 3, class_id: 4, classroom_id: 3, day_id: 1, time_slot_id: 2, academic_year_id: 1, semester_id: 1, color_code: 'teal' }, // Mon 08:50 Enterprise Networking - Vireak Soun (Lab B)
  { id: 18, subject_id: 2, teacher_id: 9, class_id: 4, classroom_id: 5, day_id: 2, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'rose' }, // Tue 10:30 System Diagnostics - Visal Kim (HW Lab)
  { id: 19, subject_id: 7, teacher_id: 16, class_id: 4, classroom_id: 2, day_id: 4, time_slot_id: 4, academic_year_id: 1, semester_id: 1, color_code: 'amber' }, // Thu 13:00 Web API Integration - Sovann Ty (Lab A)

  // Class 5 (Year 4 - Group SWE)
  { id: 20, subject_id: 6, teacher_id: 15, class_id: 5, classroom_id: 4, day_id: 1, time_slot_id: 4, academic_year_id: 1, semester_id: 1, color_code: 'indigo' }, // Mon 13:00 AI Systems - Leakhena Ros (Room 201)
  { id: 21, subject_id: 7, teacher_id: 18, class_id: 5, classroom_id: 2, day_id: 3, time_slot_id: 4, academic_year_id: 1, semester_id: 1, color_code: 'amber' }, // Wed 13:00 Distributed Web - Bunthoeun Ken (Lab A)
  { id: 22, subject_id: 3, teacher_id: 19, class_id: 5, classroom_id: 4, day_id: 5, time_slot_id: 3, academic_year_id: 1, semester_id: 1, color_code: 'purple' }, // Fri 10:30 UI/UX Architecture - Kalyan Long (Room 201)
];

export const initialUniversitySettings: UniversitySettings = {
  university_name_en: 'NATIONAL POLYTECHNIC INSTITUTE OF CAMBODIA',
  university_name_kh: 'វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា',
  faculty_name_en: 'Faculty of Computer Science & Information Technology',
  faculty_name_kh: 'មហាវិទ្យាល័យវិទ្យាសាស្ត្រកុំព្យូទ័រ និងបច្ចេកវិទ្យាព័ត៌មានវិទ្យា',
  dean_name_en: 'Dr. Seng Sarun',
  dean_name_kh: 'លោកបណ្ឌិត សេង សារុន',
  dean_title_kh: 'ព្រឹទ្ធបុរសមហាវិទ្យាល័យ / Dean of Faculty',
  prepared_by_name: 'Mr. Chea Rithy',
  prepared_by_title: 'ប្រធានការិយាល័យសិក្សា / Head of Academic Affairs',
  address: 'Phnom Penh, Kingdom of Cambodia',
  logo_url: '/images/university-logo.png',
  prevent_conflicts_strictly: true,
};
