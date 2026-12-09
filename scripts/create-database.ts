import initSqlJs from 'sql.js';
import type { Database } from 'sql.js';
import fs from 'node:fs';
import path from 'node:path';
import {
  initialAcademicYears,
  initialClasses,
  initialClassrooms,
  initialDays,
  initialDepartments,
  initialSchedules,
  initialSemesters,
  initialSubjects,
  initialTeachers,
  initialTimeSlots,
  initialUniversitySettings,
} from '../src/data/initialData';

const dataDirectory = path.resolve('data');
const databasePath = path.join(dataDirectory, 'university.sqlite');
fs.mkdirSync(dataDirectory, { recursive: true });

const SQL = await initSqlJs({
  locateFile: (file) => path.resolve('node_modules/sql.js/dist', file),
});
const database: Database = new SQL.Database();
database.run('PRAGMA foreign_keys = ON');
database.exec(`
  DROP TABLE IF EXISTS schedules;
  DROP TABLE IF EXISTS settings;
  DROP TABLE IF EXISTS semesters;
  DROP TABLE IF EXISTS academic_years;
  DROP TABLE IF EXISTS time_slots;
  DROP TABLE IF EXISTS days;
  DROP TABLE IF EXISTS classrooms;
  DROP TABLE IF EXISTS classes;
  DROP TABLE IF EXISTS subjects;
  DROP TABLE IF EXISTS teachers;
  DROP TABLE IF EXISTS departments;

  CREATE TABLE departments (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    name_kh TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE
  );
  CREATE TABLE teachers (
    id INTEGER PRIMARY KEY,
    user_id INTEGER,
    teacher_code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    name_kh TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    qualification TEXT,
    gender TEXT
  );
  CREATE TABLE subjects (
    id INTEGER PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    name_kh TEXT NOT NULL,
    credit REAL NOT NULL,
    department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    theory_hours INTEGER,
    practice_hours INTEGER
  );
  CREATE TABLE classes (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    name_kh TEXT NOT NULL,
    department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    year INTEGER NOT NULL,
    group_name TEXT NOT NULL,
    total_students INTEGER
  );
  CREATE TABLE classrooms (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    building TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    room_type TEXT NOT NULL,
    equipment TEXT
  );
  CREATE TABLE days (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    name_kh TEXT NOT NULL,
    sort_order INTEGER NOT NULL
  );
  CREATE TABLE time_slots (
    id INTEGER PRIMARY KEY,
    label TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    period_type TEXT,
    sort_order INTEGER NOT NULL
  );
  CREATE TABLE academic_years (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    is_current INTEGER NOT NULL DEFAULT 0,
    start_date TEXT,
    end_date TEXT
  );
  CREATE TABLE semesters (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    name_kh TEXT,
    code TEXT NOT NULL UNIQUE
  );
  CREATE TABLE schedules (
    id INTEGER PRIMARY KEY,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    classroom_id INTEGER NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
    day_id INTEGER NOT NULL REFERENCES days(id) ON DELETE CASCADE,
    time_slot_id INTEGER NOT NULL REFERENCES time_slots(id) ON DELETE CASCADE,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    semester_id INTEGER NOT NULL REFERENCES semesters(id) ON DELETE CASCADE,
    color_code TEXT,
    notes TEXT
  );
  CREATE TABLE settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL
  );
  CREATE INDEX schedules_year_semester_class ON schedules(academic_year_id, semester_id, class_id);
  CREATE INDEX schedules_year_semester_teacher ON schedules(academic_year_id, semester_id, teacher_id);
  CREATE INDEX schedules_year_semester_classroom ON schedules(academic_year_id, semester_id, classroom_id);
  CREATE INDEX schedules_day_time ON schedules(day_id, time_slot_id);
`);

type SqlValue = string | number | Uint8Array | null;

const insertRows = (sql: string, columns: string[], rows: object[]) => {
  const statement = database.prepare(sql);
  rows.forEach((row) => {
    const values = columns.map((column) => (row as Record<string, unknown>)[column] ?? null) as SqlValue[];
    statement.bind(values);
    statement.step();
    statement.reset();
  });
  statement.free();
};

insertRows('INSERT INTO departments (id, name, name_kh, code) VALUES (?, ?, ?, ?)', ['id', 'name', 'name_kh', 'code'], initialDepartments);
insertRows('INSERT INTO teachers (id, user_id, teacher_code, name, name_kh, phone, email, department_id, qualification, gender) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', ['id', 'user_id', 'teacher_code', 'name', 'name_kh', 'phone', 'email', 'department_id', 'qualification', 'gender'], initialTeachers);
insertRows('INSERT INTO subjects (id, code, name, name_kh, credit, department_id, theory_hours, practice_hours) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', ['id', 'code', 'name', 'name_kh', 'credit', 'department_id', 'theory_hours', 'practice_hours'], initialSubjects);
insertRows('INSERT INTO classes (id, name, name_kh, department_id, year, group_name, total_students) VALUES (?, ?, ?, ?, ?, ?, ?)', ['id', 'name', 'name_kh', 'department_id', 'year', 'group', 'total_students'], initialClasses);
insertRows('INSERT INTO classrooms (id, name, building, capacity, room_type, equipment) VALUES (?, ?, ?, ?, ?, ?)', ['id', 'name', 'building', 'capacity', 'room_type', 'equipment'], initialClassrooms.map((row) => ({ ...row, equipment: JSON.stringify(row.equipment ?? []) })));
insertRows('INSERT INTO days (id, name, name_kh, sort_order) VALUES (?, ?, ?, ?)', ['id', 'name', 'name_kh', 'sort_order'], initialDays);
insertRows('INSERT INTO time_slots (id, label, start_time, end_time, period_type, sort_order) VALUES (?, ?, ?, ?, ?, ?)', ['id', 'label', 'start_time', 'end_time', 'period_type', 'sort_order'], initialTimeSlots);
insertRows('INSERT INTO academic_years (id, name, is_current, start_date, end_date) VALUES (?, ?, ?, ?, ?)', ['id', 'name', 'is_current', 'start_date', 'end_date'], initialAcademicYears.map((row) => ({ ...row, is_current: row.is_current ? 1 : 0 })));
insertRows('INSERT INTO semesters (id, name, name_kh, code) VALUES (?, ?, ?, ?)', ['id', 'name', 'name_kh', 'code'], initialSemesters);
insertRows('INSERT INTO schedules (id, subject_id, teacher_id, class_id, classroom_id, day_id, time_slot_id, academic_year_id, semester_id, color_code, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', ['id', 'subject_id', 'teacher_id', 'class_id', 'classroom_id', 'day_id', 'time_slot_id', 'academic_year_id', 'semester_id', 'color_code', 'notes'], initialSchedules);
database.run('INSERT INTO settings (id, data) VALUES (1, ?)', [JSON.stringify(initialUniversitySettings)]);
fs.writeFileSync(databasePath, Buffer.from(database.export()));
database.close();
console.log(`SQLite database created at ${databasePath}`);
