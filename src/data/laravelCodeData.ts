export interface LaravelCodeFile {
  category: 'Migration' | 'Model' | 'Controller' | 'Service' | 'Request' | 'View' | 'Route' | 'Config' | 'Guide';
  filename: string;
  path: string;
  description: string;
  code: string;
}

export const laravelProjectFiles: LaravelCodeFile[] = [
  {
    category: 'Guide',
    filename: 'INSTALLATION.md',
    path: 'README.md',
    description: 'Step-by-step setup guide for Laravel 12 & MySQL 8',
    code: `# University Schedule Management System (Laravel 12 + MySQL 8)
## 3rd-Year Internship Project

### 1. Prerequisites
- PHP >= 8.2 with extensions: \`bcmath\`, \`ctype\`, \`fileinfo\`, \`json\`, \`mbstring\`, \`openssl\`, \`pdo_mysql\`, \`tokenizer\`, \`xml\`, \`gd\`
- Composer >= 2.6
- MySQL Server >= 8.0
- Node.js >= 18.x & NPM

### 2. Installation Commands
\`\`\`bash
# 1. Clone repository
git clone https://github.com/your-university/schedule-management-system.git
cd schedule-management-system

# 2. Install PHP Dependencies
composer install

# 3. Install NPM Dependencies & Build Assets
npm install
npm run build

# 4. Configure Environment
cp .env.example .env
php artisan key:generate

# 5. Configure Database in .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=university_schedule_db
DB_USERNAME=root
DB_PASSWORD=your_password

# 6. Run Migrations with Realistic Seed Data (20 Teachers, 100 Students, 10 Subjects, Timetables)
php artisan migrate:fresh --seed

# 7. Start the Local Development Server
php artisan serve
\`\`\`

### 3. Composer Packages Required
\`\`\`bash
composer require barryvdh/laravel-dompdf
composer require blade-ui-kit/blade-icons
composer require protonemedia/laravel-splade # or Alpine.js with Tailwind CSS
\`\`\`

Default Login Credentials (Seeded):
- **Admin**: \`admin@univ.edu.kh\` / \`password123\`
- **Academic Officer**: \`academic@univ.edu.kh\` / \`password123\`
`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000001_create_departments_table.php',
    path: 'database/migrations/2026_01_01_000001_create_departments_table.php',
    description: 'Migration for university departments',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('departments', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('name_kh')->nullable();
            $table->string('code')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('departments');
    }
};`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000002_create_teachers_table.php',
    path: 'database/migrations/2026_01_01_000002_create_teachers_table.php',
    description: 'Migration for faculty teachers and lecturers',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('teachers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('teacher_code')->unique();
            $table->string('name');
            $table->string('name_kh')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->unique();
            $table->foreignId('department_id')->constrained('departments')->cascadeOnDelete();
            $table->string('qualification')->nullable();
            $table->enum('gender', ['Male', 'Female'])->default('Male');
            $table->timestamps();
            
            $table->index('department_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('teachers');
    }
};`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000003_create_subjects_table.php',
    path: 'database/migrations/2026_01_01_000003_create_subjects_table.php',
    description: 'Migration for academic subjects and credits',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('subjects', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('name');
            $table->string('name_kh')->nullable();
            $table->decimal('credit', 4, 1)->default(3.0);
            $table->foreignId('department_id')->constrained('departments')->cascadeOnDelete();
            $table->integer('theory_hours')->default(30);
            $table->integer('practice_hours')->default(30);
            $table->timestamps();
            
            $table->index('department_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subjects');
    }
};`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000004_create_classes_table.php',
    path: 'database/migrations/2026_01_01_000004_create_classes_table.php',
    description: 'Migration for student class cohorts / groups',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('classes', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('name_kh')->nullable();
            $table->foreignId('department_id')->constrained('departments')->cascadeOnDelete();
            $table->unsignedTinyInteger('year')->default(1); // 1, 2, 3, 4
            $table->string('group')->default('Group A');
            $table->unsignedInteger('total_students')->default(30);
            $table->timestamps();
            
            $table->index(['department_id', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('classes');
    }
};`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000005_create_classrooms_table.php',
    path: 'database/migrations/2026_01_01_000005_create_classrooms_table.php',
    description: 'Migration for physical rooms and labs',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('classrooms', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // e.g. Room 101, Lab A
            $table->string('building')->nullable();
            $table->unsignedInteger('capacity')->default(40);
            $table->string('room_type')->default('Lecture Hall'); // Lecture Hall, Computer Lab, Hardware Lab
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('classrooms');
    }
};`
  },

  {
    category: 'Migration',
    filename: '2026_01_01_000006_create_time_tables_and_schedules.php',
    path: 'database/migrations/2026_01_01_000006_create_time_tables_and_schedules.php',
    description: 'Migration for Days, TimeSlots, AcademicYears, Semesters and Schedules with foreign constraints',
    code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Days
        Schema::create('days', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Monday, Tuesday...
            $table->string('name_kh'); // ថ្ងៃចន្ទ...
            $table->unsignedTinyInteger('sort_order')->default(1);
            $table->timestamps();
        });

        // 2. Time Slots
        Schema::create('time_slots', function (Blueprint $table) {
            $table->id();
            $table->string('label'); // 07:00 - 08:30
            $table->time('start_time');
            $table->time('end_time');
            $table->unsignedTinyInteger('sort_order')->default(1);
            $table->timestamps();
        });

        // 3. Academic Years
        Schema::create('academic_years', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // 2025-2026
            $table->boolean('is_current')->default(false);
            $table->timestamps();
        });

        // 4. Semesters
        Schema::create('semesters', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Semester I
            $table->string('code'); // S1, S2
            $table->timestamps();
        });

        // 5. Schedules (Core Timetable Table)
        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subject_id')->constrained('subjects')->cascadeOnDelete();
            $table->foreignId('teacher_id')->constrained('teachers')->cascadeOnDelete();
            $table->foreignId('class_id')->constrained('classes')->cascadeOnDelete();
            $table->foreignId('classroom_id')->constrained('classrooms')->cascadeOnDelete();
            $table->foreignId('day_id')->constrained('days')->cascadeOnDelete();
            $table->foreignId('time_slot_id')->constrained('time_slots')->cascadeOnDelete();
            $table->foreignId('academic_year_id')->constrained('academic_years')->cascadeOnDelete();
            $table->foreignId('semester_id')->constrained('semesters')->cascadeOnDelete();
            $table->string('color_code')->default('blue');
            $table->text('notes')->nullable();
            $table->timestamps();

            // Indexes for lightning-fast schedule matrix rendering & conflict queries
            $table->index(['academic_year_id', 'semester_id', 'class_id']);
            $table->index(['academic_year_id', 'semester_id', 'teacher_id']);
            $table->index(['academic_year_id', 'semester_id', 'classroom_id']);
            $table->index(['day_id', 'time_slot_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schedules');
        Schema::dropIfExists('semesters');
        Schema::dropIfExists('academic_years');
        Schema::dropIfExists('time_slots');
        Schema::dropIfExists('days');
    }
};`
  },

  {
    category: 'Service',
    filename: 'ScheduleConflictService.php',
    path: 'app/Services/ScheduleConflictService.php',
    description: 'Core conflict detection service detecting teacher, classroom, and class overlaps',
    code: `<?php

namespace App\\Services;

use App\\Models\\Schedule;
use Illuminate\\Support\\Collection;

class ScheduleConflictService
{
    /**
     * Validate potential conflicts before storing or updating a schedule
     * 
     * @param array $data
     * @param int|null $excludeScheduleId
     * @return array Array of conflict error strings
     */
    public function detectConflicts(array $data, ?int $excludeScheduleId = null): array
    {
        $conflicts = [];

        // Base query for identical time block in same academic term
        $baseQuery = Schedule::with(['teacher', 'classroom', 'academicClass', 'subject', 'day', 'timeSlot'])
            ->where('academic_year_id', $data['academic_year_id'])
            ->where('semester_id', $data['semester_id'])
            ->where('day_id', $data['day_id'])
            ->where('time_slot_id', $data['time_slot_id'])
            ->when($excludeScheduleId, fn($q) => $q->where('id', '!=', $excludeScheduleId));

        $existingSchedules = $baseQuery->get();

        foreach ($existingSchedules as $existing) {
            // 1. Teacher double-booking check
            if ($existing->teacher_id == $data['teacher_id']) {
                $teacherName = $existing->teacher->name_kh ?? $existing->teacher->name;
                $conflicts[] = "Schedule conflict detected: Teacher {$teacherName} is already assigned to teach '{$existing->subject->name}' for {$existing->academicClass->name} in Room {$existing->classroom->name} during this time.";
            }

            // 2. Classroom occupancy check
            if ($existing->classroom_id == $data['classroom_id']) {
                $conflicts[] = "Schedule conflict detected: Classroom {$existing->classroom->name} is already occupied by {$existing->academicClass->name} ({$existing->subject->name}) during this time.";
            }

            // 3. Class / Group double-booking check
            if ($existing->class_id == $data['class_id']) {
                $conflicts[] = "Schedule conflict detected: Class {$existing->academicClass->name} is already scheduled for '{$existing->subject->name}' with {$existing->teacher->name} in Room {$existing->classroom->name} during this time.";
            }
        }

        return $conflicts;
    }
}`
  },

  {
    category: 'Controller',
    filename: 'ScheduleController.php',
    path: 'app/Http/Controllers/ScheduleController.php',
    description: 'Controller for timetable matrix, filtering, and schedule CRUD with conflict protection',
    code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Schedule;
use App\\Models\\Subject;
use App\\Models\\Teacher;
use App\\Models\\AcademicClass;
use App\\Models\\Classroom;
use App\\Models\\Day;
use App\\Models\\TimeSlot;
use App\\Models\\AcademicYear;
use App\\Models\\Semester;
use App\\Models\\Department;
use App\\Services\\ScheduleConflictService;
use App\\Http\\Requests\\StoreScheduleRequest;
use App\\Http\\Requests\\UpdateScheduleRequest;
use Illuminate\\Http\\Request;

class ScheduleController extends Controller
{
    protected ScheduleConflictService $conflictService;

    public function __construct(ScheduleConflictService $conflictService)
    {
        $this->conflictService = $conflictService;
    }

    public function index(Request $request)
    {
        $academicYears = AcademicYear::all();
        $semesters = Semester::all();
        $departments = Department::all();
        $classes = AcademicClass::with('department')->get();
        $days = Day::orderBy('sort_order')->get();
        $timeSlots = TimeSlot::orderBy('sort_order')->get();

        // Selected or default filter values
        $selectedYearId = $request->input('academic_year_id', AcademicYear::where('is_current', true)->value('id') ?? $academicYears->first()?->id);
        $selectedSemesterId = $request->input('semester_id', $semesters->first()?->id);
        $selectedClassId = $request->input('class_id', $classes->first()?->id);

        $schedules = Schedule::with(['subject', 'teacher', 'classroom', 'day', 'timeSlot'])
            ->where('academic_year_id', $selectedYearId)
            ->where('semester_id', $selectedSemesterId)
            ->when($selectedClassId, fn($q) => $q->where('class_id', $selectedClassId))
            ->get();

        // Format into day x timeslot matrix
        $timetableMatrix = [];
        foreach ($timeSlots as $slot) {
            foreach ($days as $day) {
                $timetableMatrix[$slot->id][$day->id] = $schedules->first(function ($s) use ($slot, $day) {
                    return $s->time_slot_id == $slot->id && $s->day_id == $day->id;
                });
            }
        }

        return view('schedules.index', compact(
            'academicYears',
            'semesters',
            'departments',
            'classes',
            'days',
            'timeSlots',
            'selectedYearId',
            'selectedSemesterId',
            'selectedClassId',
            'timetableMatrix',
            'schedules'
        ));
    }

    public function store(StoreScheduleRequest $request)
    {
        $validated = $request->validated();

        // Check for conflicts
        $conflicts = $this->conflictService->detectConflicts($validated);
        if (!empty($conflicts)) {
            return back()->withInput()->withErrors(['conflict' => $conflicts[0]]);
        }

        Schedule::create($validated);

        return redirect()->route('schedules.index', [
            'class_id' => $validated['class_id'],
            'academic_year_id' => $validated['academic_year_id'],
            'semester_id' => $validated['semester_id'],
        ])->with('success', 'Class schedule created successfully without any conflicts.');
    }

    public function destroy(Schedule $schedule)
    {
        $schedule->delete();
        return back()->with('success', 'Schedule deleted successfully.');
    }
}`
  },

  {
    category: 'Controller',
    filename: 'SchedulePdfController.php',
    path: 'app/Http/Controllers/SchedulePdfController.php',
    description: 'Controller generating official Cambodian University PDF schedule with Khmer fonts and signatures',
    code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Schedule;
use App\\Models\\AcademicClass;
use App\\Models\\AcademicYear;
use App\\Models\\Semester;
use App\\Models\\Day;
use App\\Models\\TimeSlot;
use Illuminate\\Http\\Request;
use Barryvdh\\DomPDF\\Facade\\Pdf;

class SchedulePdfController extends Controller
{
    public function generate(Request $request)
    {
        $classId = $request->query('class_id', 1);
        $semesterId = $request->query('semester_id', 1);
        $academicYearId = $request->query('academic_year_id', 1);
        $isDownload = $request->boolean('download', false);

        $academicClass = AcademicClass::with('department')->findOrFail($classId);
        $academicYear = AcademicYear::findOrFail($academicYearId);
        $semester = Semester::findOrFail($semesterId);
        $days = Day::orderBy('sort_order')->get();
        $timeSlots = TimeSlot::orderBy('sort_order')->get();

        $schedules = Schedule::with(['subject', 'teacher', 'classroom', 'day', 'timeSlot'])
            ->where('class_id', $classId)
            ->where('academic_year_id', $academicYearId)
            ->where('semester_id', $semesterId)
            ->get();

        $matrix = [];
        foreach ($timeSlots as $slot) {
            foreach ($days as $day) {
                $matrix[$slot->id][$day->id] = $schedules->first(
                    fn($s) => $s->time_slot_id == $slot->id && $s->day_id == $day->id
                );
            }
        }

        $pdf = Pdf::loadView('pdf.schedule', compact(
            'academicClass',
            'academicYear',
            'semester',
            'days',
            'timeSlots',
            'matrix'
        ))->setPaper('a4', 'landscape');

        $filename = "Timetable_{$academicClass->name}_{$academicYear->name}_{$semester->code}.pdf";

        if ($isDownload) {
            return $pdf->download($filename);
        }

        return $pdf->stream($filename);
    }
}`
  },

  {
    category: 'View',
    filename: 'schedule.blade.php',
    path: 'resources/views/pdf/schedule.blade.php',
    description: 'Official Cambodian University Timetable DomPDF Blade template with Khmer fonts',
    code: `<!DOCTYPE html>
<html lang="km">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Academic Schedule - {{ $academicClass->name }}</title>
    <style>
        @font-face {
            font-family: 'NotoSansKhmer';
            src: url('{{ public_path("fonts/NotoSansKhmer-Regular.ttf") }}') format('truetype');
            font-weight: normal;
        }
        @font-face {
            font-family: 'NotoSansKhmer';
            src: url('{{ public_path("fonts/NotoSansKhmer-Bold.ttf") }}') format('truetype');
            font-weight: bold;
        }
        body {
            font-family: 'NotoSansKhmer', sans-serif;
            font-size: 11px;
            color: #1e293b;
            margin: 0;
            padding: 0;
        }
        .header-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
        .center-text { text-align: center; }
        .bold { font-weight: bold; }
        .khmer-moul { font-size: 13px; font-weight: bold; }
        .timetable { width: 100%; border-collapse: collapse; margin-top: 6px; }
        .timetable th, .timetable td {
            border: 1px solid #334155;
            padding: 5px;
            text-align: center;
            vertical-align: middle;
        }
        .timetable th {
            background-color: #f1f5f9;
            font-weight: bold;
            font-size: 11px;
        }
        .cell-content { font-size: 10px; line-height: 1.3; }
        .subject-title { font-weight: bold; color: #0f172a; }
        .teacher-name { color: #2563eb; }
        .credit-tag { color: #64748b; font-size: 9px; }
        .room-tag { font-weight: bold; color: #059669; }
        .footer-note { font-size: 9px; font-style: italic; margin-top: 10px; }
        .signature-table { width: 100%; margin-top: 25px; }
    </style>
</head>
<body>
    <table class="header-table">
        <tr>
            <td style="width: 35%; text-align: left;">
                <div class="khmer-moul">វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា</div>
                <div style="font-size: 10px; font-weight: bold;">NATIONAL POLYTECHNIC INSTITUTE</div>
                <div style="font-size: 10px;">{{ $academicClass->department->name_kh ?? $academicClass->department->name }}</div>
            </td>
            <td style="width: 30%; text-align: center;">
                <img src="{{ public_path('images/university-logo.png') }}" style="height: 55px;" alt="Logo"/>
            </td>
            <td style="width: 35%; text-align: right;">
                <div class="khmer-moul">ព្រះរាជាណាចក្រកម្ពុជា</div>
                <div class="bold">ជាតិ សាសនា ព្រះមហាក្សត្រ</div>
                <div style="font-size: 9px;">KINGDOM OF CAMBODIA</div>
            </td>
        </tr>
    </table>

    <div class="center-text" style="margin: 4px 0 10px 0;">
        <div class="khmer-moul" style="font-size: 15px; color: #1e3a8a;">កាលវិភាគបង្រៀន និងរៀន / ACADEMIC SCHEDULE</div>
        <div style="font-size: 11px; font-weight: bold;">
            ឆ្នាំសិក្សា / Academic Year: {{ $academicYear->name }} | {{ $semester->name }} ({{ $semester->code }})
        </div>
        <div style="font-size: 10px; color: #334155;">
            ថ្នាក់ / Class: <b>{{ $academicClass->name }} ({{ $academicClass->name_kh }})</b> | ដេប៉ាតឺម៉ង់ / Dept: <b>{{ $academicClass->department->name }}</b> | ក្រុម: <b>{{ $academicClass->group }}</b>
        </div>
    </div>

    <table class="timetable">
        <thead>
            <tr>
                <th style="width: 14%;">ម៉ោង / Time</th>
                @foreach($days as $day)
                    <th>{{ $day->name_kh }}<br><span style="font-size: 9px; font-weight: normal;">{{ $day->name }}</span></th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            @foreach($timeSlots as $slot)
                <tr>
                    <td class="bold" style="background-color: #f8fafc; font-size: 10px;">
                        {{ $slot->label }}
                    </td>
                    @foreach($days as $day)
                        @php $item = $matrix[$slot->id][$day->id] ?? null; @endphp
                        <td>
                            @if($item)
                                <div class="cell-content">
                                    <div class="subject-title">{{ $item->subject->name }}</div>
                                    <div class="teacher-name">{{ $item->teacher->name_kh ?? $item->teacher->name }}</div>
                                    <div class="credit-tag">{{ $item->subject->credit }} ក្រេឌីត / Credits</div>
                                    <div class="room-tag">{{ $item->classroom->name }}</div>
                                </div>
                            @else
                                <span style="color: #cbd5e1;">-</span>
                            @endif
                        </td>
                    @endforeach
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="footer-note">
        * ចំណាំ៖ កាលវិភាគនេះអាចមានការផ្លាស់ប្តូរទៅតាមតម្រូវការជាក់ស្តែងរបស់សាកលវិទ្យាល័យ / Note: This schedule may be subject to adjustments.
    </div>

    <table class="signature-table">
        <tr>
            <td style="width: 50%; text-align: center;">
                <div>បានឃើញ និងឯកភាព / Approved by</div>
                <div class="bold" style="margin-top: 3px;">ព្រឹទ្ធបុរសមហាវិទ្យាល័យ / Dean of Faculty</div>
                <div style="height: 45px;"></div>
                <div class="bold">...................................................</div>
            </td>
            <td style="width: 50%; text-align: center;">
                <div>រាជធានីភ្នំពេញ, ថ្ងៃទី....... ខែ....... ឆ្នាំ២០២៦</div>
                <div class="bold" style="margin-top: 3px;">ប្រធានការិយាល័យសិក្សា / Academic Affairs</div>
                <div style="height: 45px;"></div>
                <div class="bold">...................................................</div>
            </td>
        </tr>
    </table>
</body>
</html>`
  },

  {
    category: 'Request',
    filename: 'StoreScheduleRequest.php',
    path: 'app/Http/Requests/StoreScheduleRequest.php',
    description: 'Form request validation for creating a schedule',
    code: `<?php

namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;

class StoreScheduleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'subject_id' => 'required|exists:subjects,id',
            'teacher_id' => 'required|exists:teachers,id',
            'class_id' => 'required|exists:classes,id',
            'classroom_id' => 'required|exists:classrooms,id',
            'day_id' => 'required|exists:days,id',
            'time_slot_id' => 'required|exists:time_slots,id',
            'academic_year_id' => 'required|exists:academic_years,id',
            'semester_id' => 'required|exists:semesters,id',
            'color_code' => 'nullable|string',
            'notes' => 'nullable|string|max:500',
        ];
    }
}`
  },

  {
    category: 'Route',
    filename: 'web.php',
    path: 'routes/web.php',
    description: 'Web routes for dashboard, timetable, CRUDs, reports, and PDF downloads',
    code: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\DashboardController;
use App\\Http\\Controllers\\ScheduleController;
use App\\Http\\Controllers\\TeacherController;
use App\\Http\\Controllers\\SubjectController;
use App\\Http\\Controllers\\DepartmentController;
use App\\Http\\Controllers\\ClassController;
use App\\Http\\Controllers\\ClassroomController;
use App\\Http\\Controllers\\TimeSlotController;
use App\\Http\\Controllers\\AcademicYearController;
use App\\Http\\Controllers\\SemesterController;
use App\\Http\\Controllers\\ReportController;
use App\\Http\\Controllers\\SchedulePdfController;

Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

// Schedules & Interactive Timetable
Route::resource('schedules', ScheduleController::class);

// PDF Generation & Direct Downloads
Route::get('/schedules/pdf', [SchedulePdfController::class, 'generate'])->name('schedules.pdf.view');
Route::get('/schedules/pdf/download', [SchedulePdfController::class, 'generate'])->name('schedules.pdf.download');

// CRUD Resources
Route::resource('teachers', TeacherController::class);
Route::resource('subjects', SubjectController::class);
Route::resource('departments', DepartmentController::class);
Route::resource('classes', ClassController::class);
Route::resource('classrooms', ClassroomController::class);
Route::resource('time-slots', TimeSlotController::class);
Route::resource('academic-years', AcademicYearController::class);
Route::resource('semesters', SemesterController::class);

// Analytics & Reports
Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
Route::get('/reports/teacher-workload', [ReportController::class, 'teacherWorkload'])->name('reports.teacher_workload');
Route::get('/reports/classroom-usage', [ReportController::class, 'classroomUsage'])->name('reports.classroom_usage');
`
  }
];
