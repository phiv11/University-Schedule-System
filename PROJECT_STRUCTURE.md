# Project Structure Guide

## 📁 University Schedule Management System - File Organization

### Root Level Files
```
├── index.html              # HTML entry point
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies and scripts
├── metadata.json          # Project metadata
└── README.md              # Project overview
```

---

## 📂 Project Directories

### `/src` - Main Application Source Code

#### `/src/App.tsx`
- **Main application component**
- Handles routing between different views/tabs
- Manages global state for academic entities
- Initializes storage service and conflict detection

#### `/src/components` - Reusable UI Components

**Dashboard Components**
```
/components/dashboard/
├── DashboardView.tsx      # Main dashboard with KPI cards, quick actions
└── └─ Shows overview of all entities, conflicts, and shortcuts
```

**CRUD Components**
```
/components/crud/
├── CrudListView.tsx       # Generic list view for all entities
└── └─ Handles teachers, subjects, departments, classes, classrooms,
       time slots, semesters, and academic years
```

**Schedule Components**
```
/components/schedules/
├── ScheduleTimetable.tsx  # Main timetable matrix display
├── ScheduleFormModal.tsx  # Modal for creating/editing schedules
└── OfficialPdfModal.tsx   # PDF generation and preview
```

**Layout Components**
```
/components/layout/
├── Navbar.tsx             # Top navigation bar
├── Sidebar.tsx            # Left sidebar navigation
└── └─ Contains main menu, filters, academic term selector
```

**Feature Components**
```
/components/
├── settings/
│   └── SettingsView.tsx   # System settings, PDF config, database operations
├── reports/
│   └── ReportsView.tsx    # Analytics and reporting dashboard
└── laravel/
    └── LaravelCodeExplorer.tsx  # Laravel backend code viewer
```

#### `/src/services` - Business Logic & API Handlers

```
/services/
├── storageService.ts           # LocalStorage management for all data
├── scheduleConflictService.ts  # Conflict detection logic
└── pdfService.ts               # PDF generation and download
```

**Key Services:**
- **StorageService**: Handles CRUD operations for all entities
- **ScheduleConflictService**: Detects double-bookings and conflicts
- **PdfService**: Generates official university timetables

#### `/src/types` - TypeScript Definitions

```
/types/
└── index.ts                # All interface and type definitions
```

**Core Types:**
- `Teacher`, `Subject`, `Department`
- `AcademicClass`, `Classroom`
- `Schedule`, `EnrichedSchedule`
- `TimeSlot`, `Day`, `Semester`, `AcademicYear`
- `ScheduleConflict`, `UniversitySettings`

#### `/src/data` - Initial Data & Mock Data

```
/data/
├── initialData.ts          # Sample teachers, subjects, classes
└── laravelCodeData.ts      # Laravel backend code examples
```

#### `/src/locales` - Internationalization (i18n)

```
/locales/
└── khmer.ts                # Complete Khmer language translations
```

**Translation Categories:**
- UI Actions (Save, Delete, Cancel, etc.)
- Form Labels (Name, Email, Code, etc.)
- Navigation Items
- Messages (Success, Error, Confirmation)
- Table Headers
- Validation Messages

---

## 🗂️ Directory Tree

```
University Schedule System/
│
├── 📄 Project Configuration Files
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── metadata.json
│
├── 📂 src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   │
│   ├── 📂 components/
│   │   ├── 📂 dashboard/
│   │   │   └── DashboardView.tsx
│   │   ├── 📂 crud/
│   │   │   └── CrudListView.tsx
│   │   ├── 📂 schedules/
│   │   │   ├── ScheduleTimetable.tsx
│   │   │   ├── ScheduleFormModal.tsx
│   │   │   └── OfficialPdfModal.tsx
│   │   ├── 📂 layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── 📂 settings/
│   │   │   └── SettingsView.tsx
│   │   ├── 📂 reports/
│   │   │   └── ReportsView.tsx
│   │   └── 📂 laravel/
│   │       └── LaravelCodeExplorer.tsx
│   │
│   ├── 📂 services/
│   │   ├── storageService.ts
│   │   ├── scheduleConflictService.ts
│   │   └── pdfService.ts
│   │
│   ├── 📂 types/
│   │   └── index.ts
│   │
│   ├── 📂 data/
│   │   ├── initialData.ts
│   │   └── laravelCodeData.ts
│   │
│   └── 📂 locales/
│       └── khmer.ts
│
├── 📂 assets/
│   └── [Images, icons, etc.]
│
└── 📄 Documentation
    ├── README.md
    ├── PROJECT_STRUCTURE.md (this file)
    ├── DEVELOPER_GUIDE.md
    ├── LOCALES_README.md
    ├── COMPONENT_README.md
    └── SERVICES_README.md
```

---

## 🎯 Navigation Flow

### Main Views (Tabs)
1. **Dashboard** - Overview of system status
2. **Schedules** - Timetable matrix and schedule management
3. **Teachers** - Faculty management
4. **Subjects** - Course management
5. **Departments** - Department management
6. **Classes** - Student class management
7. **Classrooms** - Room management
8. **Time Slots** - Session time management
9. **Academic Years** - Academic year configuration
10. **Semesters** - Semester configuration
11. **Reports** - Analytics and reporting
12. **Settings** - System configuration

### Modal Dialogs
- **Add/Edit Entity Modal** - CRUD operations via CrudListView
- **Schedule Form Modal** - Create/edit schedules with conflict checking
- **PDF Preview Modal** - Generate and download official timetables

---

## 💾 Data Storage

All data is stored in **Browser LocalStorage**:
- Key: `university_db`
- Format: JSON
- Includes: Teachers, Subjects, Departments, Classes, Classrooms, Schedules, Settings

**Backup/Import:**
- Export all data as JSON file
- Import JSON file to restore

---

## 🌐 Language Support

**Current Languages:**
- English (Default UI text)
- Khmer (ខ្មែរ) - Complete translations in `locales/khmer.ts`

**How to Add a New Language:**
1. Create `locales/[language].ts` file
2. Copy structure from `khmer.ts`
3. Translate all key-value pairs
4. Import and use in components

---

## 🔍 Finding Components by Feature

### Schedule Management
- `components/schedules/ScheduleTimetable.tsx` - View timetable
- `components/schedules/ScheduleFormModal.tsx` - Create/edit schedule
- `components/schedules/OfficialPdfModal.tsx` - Generate PDF
- `services/scheduleConflictService.ts` - Detect conflicts

### Data Management
- `components/crud/CrudListView.tsx` - List/edit/delete any entity
- `services/storageService.ts` - Read/write to storage
- `data/initialData.ts` - Sample data

### System Settings
- `components/settings/SettingsView.tsx` - Configure system
- `types/index.ts` - UniversitySettings type

### Reporting
- `components/reports/ReportsView.tsx` - Generate reports
- `components/dashboard/DashboardView.tsx` - Quick stats

---

## 📝 File Naming Conventions

- **Components**: PascalCase (e.g., `DashboardView.tsx`)
- **Services**: camelCase + Service (e.g., `storageService.ts`)
- **Types**: PascalCase for types (e.g., `Teacher`)
- **Locales**: lowercase + language (e.g., `khmer.ts`)

---

## 🚀 Quick Start Guide

### View a Specific Entity
→ Navigate to component in `/components/crud/CrudListView.tsx`

### Add a New Schedule
→ Click "Add Schedule" → `components/schedules/ScheduleFormModal.tsx`

### Generate PDF Report
→ Click "Khmer PDF" → `components/schedules/OfficialPdfModal.tsx`

### Change Settings
→ Navigate to Settings tab → `components/settings/SettingsView.tsx`

### Find Conflicts
→ Dashboard shows conflict badge → `services/scheduleConflictService.ts`

---

## 📚 Related Documentation

- See [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) for development tips
- See [COMPONENT_README.md](./COMPONENT_README.md) for component details
- See [SERVICES_README.md](./SERVICES_README.md) for service details
- See [LOCALES_README.md](./LOCALES_README.md) for translation info

