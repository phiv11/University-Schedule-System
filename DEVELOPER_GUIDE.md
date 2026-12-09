# Developer Guide - University Schedule Management System

## 🎯 Quick Navigation

- **Want to edit a view?** → See [Components Guide](#components)
- **Need to modify business logic?** → See [Services Guide](#services)
- **Adding new language?** → See [Localization Guide](#localization)
- **Need to understand data flow?** → See [Architecture](#architecture)

---

## 🏗️ Architecture Overview

### Three-Layer Architecture

```
┌─────────────────────────────────────────┐
│        UI Layer (Components)            │
│  Navbar | Sidebar | DashboardView etc   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│      State & Logic Layer (Services)     │
│ Storage | Conflict Detection | PDF Svc  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       Data Layer (LocalStorage)         │
│   JSON database in browser memory       │
└─────────────────────────────────────────┘
```

### Data Flow

1. **User Action** → Component captures input
2. **Component Logic** → Validates and prepares data
3. **Service Call** → StorageService or ScheduleConflictService processes
4. **LocalStorage Update** → Data persisted to browser
5. **State Update** → Component re-renders with new data

---

## 📂 Components

### Dashboard (`components/dashboard/DashboardView.tsx`)

**Purpose:** Display system overview with KPI cards and quick actions

**Key Props:**
```typescript
- schedules: EnrichedSchedule[]
- teachers: Teacher[]
- subjects: Subject[]
- classes: AcademicClass[]
- conflicts: ScheduleConflict[]
```

**What It Does:**
- Shows total students, teachers, subjects, classes
- Displays conflict warning banner
- Provides quick action buttons (New Schedule, Print PDF)
- Links to different sections

**How to Modify:**
1. Edit KPI card values in `kpiCards` array
2. Change button actions via `onNavigate()` callback
3. Update conflict alert styling in conflict section

---

### CRUD List View (`components/crud/CrudListView.tsx`)

**Purpose:** Generic component for managing all entities

**Supported Entity Types:**
- `teachers` - Faculty members
- `subjects` - Courses
- `departments` - University departments
- `classes` - Student classes
- `classrooms` - Physical rooms
- `time_slots` - Class session times
- `academic_years` - Academic years
- `semesters` - Semesters

**Main Features:**
- Search/filter records
- Add new entity (modal form)
- Edit existing entity
- Delete entity (with confirmation)
- Success/error notifications

**How to Use:**
```tsx
<CrudListView
  entityType="teachers"
  departments={departments}
  teachers={teachers}
  onSaveItem={handleSaveItem}
  onDeleteItem={handleDeleteItem}
/>
```

**Form Validation:**
- Each entity has required fields marked with `*`
- Form submits to `onSaveItem()` callback
- Success message shows after 3.5 seconds

---

### Schedule Form Modal (`components/schedules/ScheduleFormModal.tsx`)

**Purpose:** Create/edit class schedules with conflict detection

**Key Features:**
- Real-time conflict detection
- Teacher workload checking
- Classroom availability verification
- Student class collision detection
- Live validation error display

**Form Fields:**
1. Academic Year (required)
2. Semester (required)
3. Class/Group (required)
4. Subject (required)
5. Teacher (required)
6. Classroom (required)
7. Day of Week (required)
8. Time Slot (required)
9. Notes (optional)

**Conflict States:**
- ✅ **Green** - No conflicts, safe to save
- ⚠️ **Amber** - Conflicts detected (still allows save with warning)
- ❌ **Red** - Validation errors (prevents save)

**How to Extend:**
To add new validation rules:
1. Edit `validationErrors` state
2. Add checks in `useEffect` hook
3. Update validation messages in Khmer translations

---

### Official PDF Modal (`components/schedules/OfficialPdfModal.tsx`)

**Purpose:** Generate professional PDF timetables

**Features:**
- A4 Landscape format
- Cambodian header with kingdom motto
- University branding
- Official signatures section
- Subject details with teacher info
- Time slot matrix

**Actions:**
- **Print (A4)** - Direct browser print dialog
- **Download PDF** - Saves as `.pdf` file

**Customization:**
Edit `settings.university_name_kh`, `settings.dean_name_kh` in Settings view

---

### Navbar (`components/layout/Navbar.tsx`)

**Purpose:** Top navigation and quick actions

**Components:**
- University logo/branding
- Global search bar
- Academic term selector
- Conflict status badge
- PDF download button
- Add Schedule button

**Search:**
Searches across:
- Teacher names (English & Khmer)
- Subject names and codes
- Class names
- Classroom names

---

### Sidebar (`components/layout/Sidebar.tsx`)

**Purpose:** Main navigation menu

**Menu Sections:**
1. **Academic Management** - Core operations (Dashboard, Schedules, Teachers, etc.)
2. **Configuration** - Settings and maintenance

**Badge Counts:**
Shows count of each entity (auto-updated)

---

## 🔧 Services

### StorageService (`services/storageService.ts`)

**Purpose:** Manage all data persistence and retrieval

**Main Methods:**

```typescript
// Get data
getDepartments(): Department[]
getTeachers(): Teacher[]
getSubjects(): Subject[]
getClasses(): AcademicClass[]
getClassrooms(): Classroom[]
getSchedules(): Schedule[]
getTimeSlots(): TimeSlot[]
getAcademicYears(): AcademicYear[]
getSemesters(): Semester[]
getSettings(): UniversitySettings

// Save data
saveDepartments(departments: Department[]): void
saveTeachers(teachers: Teacher[]): void
saveSubjects(subjects: Subject[]): void
// ... etc

// Utility
exportAllData(): string  // JSON export
importAllData(json: string): boolean  // JSON import
resetToFactory(): void  // Reset to sample data
```

**Data Structure:**
```json
{
  "departments": [...],
  "teachers": [...],
  "subjects": [...],
  "classes": [...],
  "classrooms": [...],
  "schedules": [...],
  "timeSlots": [...],
  "academicYears": [...],
  "semesters": [...],
  "settings": {...}
}
```

**How to Use:**
```typescript
const teachers = StorageService.getTeachers();
const updated = [...teachers, newTeacher];
StorageService.saveTeachers(updated);
```

---

### ScheduleConflictService (`services/scheduleConflictService.ts`)

**Purpose:** Detect scheduling conflicts

**Main Methods:**

```typescript
// Scan all conflicts in schedules
scanAllConflicts(schedules: EnrichedSchedule[]): ScheduleConflict[]

// Check specific conflicts
checkTeacherConflicts(teacher_id, slot_id, day_id): ScheduleConflict[]
checkClassroomConflicts(classroom_id, slot_id, day_id): ScheduleConflict[]
checkClassConflicts(class_id, slot_id, day_id): ScheduleConflict[]

// Enrich schedule data with related entities
enrichSchedules(schedules, subjects, teachers, classes, classrooms, days, timeSlots, departments): EnrichedSchedule[]
```

**Conflict Types:**
- **Teacher Conflict** - Teacher assigned to multiple classes same time
- **Classroom Conflict** - Room booked for multiple classes same time
- **Class Conflict** - Student class in multiple places same time

**Conflict Structure:**
```typescript
{
  id: string
  type: 'teacher' | 'classroom' | 'class'
  description: string  // English description
  description_kh: string  // Khmer description
  scheduleIds: number[]  // Involved schedule IDs
  severity: 'low' | 'medium' | 'high'
}
```

---

### PDFService (`services/pdfService.ts`)

**Purpose:** Generate and download PDF documents

**Main Methods:**

```typescript
printSchedule(elementId: string): void
  // Opens print dialog for element

downloadPdf(elementId: string, filename: string): Promise<void>
  // Converts HTML to PDF and downloads
  // Uses html2pdf library
```

**Usage:**
```typescript
<div id="my-document">
  {/* Content to print/download */}
</div>

<button onClick={() => PDFService.printSchedule('my-document')}>
  Print
</button>
```

---

## 🌐 Localization

### Adding Khmer Language Support

All UI strings are centralized in `src/locales/khmer.ts`

**Structure:**
```typescript
export const khmer = {
  actions: { add: 'បន្ថែម', ... },
  dashboard: { title: '...', ... },
  labels: { name: '...', ... },
  // ... more categories
}
```

### Using Translations

**In Components:**
```typescript
import { khmer } from '../../locales/khmer';

<button>{khmer.actions.save}</button>
<label>{khmer.labels.email}</label>
```

### Adding New Translations

1. **Add to `khmer.ts`:**
```typescript
myNewFeature: {
  title: 'ចម្ងាយ',
  description: 'ពិពណ៌នា',
}
```

2. **Use in Component:**
```typescript
<h1>{khmer.myNewFeature.title}</h1>
```

### Creating English Translations File

To support English language selection:

1. Create `src/locales/english.ts`
2. Copy structure from `khmer.ts`
3. Replace all Khmer text with English
4. Create language selector in Settings component
5. Pass selected language to components

---

## 📊 Types & Interfaces

All types defined in `src/types/index.ts`

### Core Entities

```typescript
// Academic
interface Teacher {
  id: number
  teacher_code: string
  name: string
  name_kh: string
  email: string
  phone?: string
  department_id: number
  qualification?: string
  gender: 'Male' | 'Female'
}

interface Subject {
  id: number
  code: string
  name: string
  name_kh: string
  credit: number
  department_id: number
  theory_hours: number
  practice_hours: number
}

interface AcademicClass {
  id: number
  name: string
  name_kh: string
  year: number
  group: string
  department_id: number
  total_students: number
}

interface Classroom {
  id: number
  name: string
  building: string
  capacity: number
  room_type: string
}

interface TimeSlot {
  id: number
  label: string
  start_time: string
  end_time: string
  period_type: string
  sort_order: number
}
```

### Schedule

```typescript
interface Schedule {
  id: number
  subject_id: number
  teacher_id: number
  class_id: number
  classroom_id: number
  day_id: number
  time_slot_id: number
  academic_year_id: number
  semester_id: number
  color_code: string
  notes?: string
}

interface EnrichedSchedule extends Schedule {
  // Contains related objects
  subject: Subject
  teacher: Teacher
  classroom: Classroom
  class: AcademicClass
  day: Day
  timeSlot: TimeSlot
  academicYear: AcademicYear
  semester: Semester
}
```

---

## 🐛 Common Tasks

### Add a New Menu Item

1. **In `Sidebar.tsx`:**
```typescript
const mainNavItems = [
  { id: 'my-feature', labelKh: 'លក្ខណៈ', icon: MyIcon },
  // ...
]
```

2. **In `App.tsx`:**
```typescript
case 'my-feature':
  return <MyFeatureView {...props} />
```

### Add a New Filter

1. Edit component's `useState` for filter
2. Update `filteredData` useMemo calculation
3. Add UI control (dropdown, checkbox, etc.)

### Modify Form Fields

1. Edit entity's form in `CrudListView.tsx`
2. Add corresponding fields to type in `types/index.ts`
3. Update StorageService if needed

### Change PDF Layout

1. Edit HTML structure in `OfficialPdfModal.tsx`
2. Adjust CSS classes (Tailwind)
3. Update settings for dynamic fields

---

## 🚀 Development Workflow

### Setting Up
```bash
npm install
npm run dev
```

### Making Changes
1. Edit component file
2. Save → Hot reload (Vite)
3. Test in browser
4. Check console for errors

### Adding New Component
1. Create file in `components/[feature]/ComponentName.tsx`
2. Import in `App.tsx`
3. Add route case for new component
4. Add navigation menu item in Sidebar
5. Test navigation

### Testing
- Use browser DevTools to inspect HTML
- Check Console for errors
- Test in multiple browsers
- Verify PDF generation

---

## 📝 Code Style

### Naming Conventions
- **Components**: PascalCase (`DashboardView.tsx`)
- **Hooks**: camelCase with `use` prefix (`useScheduleConflicts`)
- **Functions**: camelCase (`handleSaveItem`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_CAPACITY`)
- **Types/Interfaces**: PascalCase (`Teacher`)

### Component Structure
```typescript
import React, { useState } from 'react';
import { Icon } from 'lucide-react';
import { khmer } from '../../locales/khmer';

interface MyComponentProps {
  data: any[];
  onAction: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ data, onAction }) => {
  const [state, setState] = useState();

  const handleClick = () => {
    onAction();
  };

  return (
    <div className="space-y-4">
      {/* JSX */}
    </div>
  );
};
```

---

## 🔗 Useful Resources

- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com
- Lucide Icons: https://lucide.dev
- Vite: https://vitejs.dev

---

## ❓ FAQ

**Q: How do I add a new entity type?**
A: 1) Add type to `types/index.ts`, 2) Add to StorageService, 3) Use CrudListView with `entityType="myentity"`

**Q: How do I export data?**
A: Click Settings → "Export Database JSON" button

**Q: How do I fix a conflict?**
A: Go to Schedules view, find conflicting schedule, edit and reassign to different time/room

**Q: Can I translate to another language?**
A: Yes! Create `locales/[language].ts` file following khmer.ts structure

---

## 📞 Support

For issues or questions:
- Check PROJECT_STRUCTURE.md for file locations
- Search codebase for similar patterns
- Review component props and state carefully
- Check browser console for error messages

