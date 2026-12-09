# Localization Guide (ការបង្រៀនខ្មែរ)

## 🌐 About This Folder

The `locales` folder contains all user interface text and translations for different languages.

**Current Languages Supported:**
- ✅ **Khmer (ខ្មែរ)** - `khmer.ts`
- 📝 **English** - In-progress (can be created)

---

## 📁 File Structure

```
locales/
├── khmer.ts          # Complete Khmer translations
├── LOCALES_README.md (this file)
└── [english.ts]      # (To be created)
```

---

## 🇰🇭 Khmer Language File (`khmer.ts`)

### File Format

```typescript
export const khmer = {
  // Category name
  categoryName: {
    // String key : Khmer translation
    key: 'ពាក្យខ្មែរ',
  }
}
```

### Translation Categories

#### 1. **Actions** - Buttons and Action Words
```typescript
actions: {
  add: 'បន្ថែម',           // Add
  addNew: 'បន្ថែមថ្មី',      // Add New
  edit: 'កែប្រែ',           // Edit
  delete: 'លុប',            // Delete
  cancel: 'ដោះលែង',        // Cancel
  save: 'រក្សាទុក',          // Save
  print: 'បោះពុម្ព',         // Print
  download: 'ទាញយក',        // Download
  // ... more
}
```

#### 2. **Dashboard** - Dashboard View
```typescript
dashboard: {
  title: 'ផ្ទាំងគ្រប់គ្រង',    // Control Panel
  newSchedule: 'កាលវិភាគថ្មី', // New Schedule
  conflictFree: 'គ្មានទាស់ទែង',  // Conflict-Free
  // ... more
}
```

#### 3. **Navigation** - Menu Items
```typescript
nav: {
  dashboard: 'ផ្ទាំងគ្រប់គ្រង',
  schedules: 'កាលវិភាគ',
  teachers: 'សាស្រ្តាចារ្យ',
  subjects: 'មុខវិជ្ជា',
  // ... more
}
```

#### 4. **CRUD** - Entity Names
```typescript
crud: {
  teachers: 'សាស្រ្តាចារ្យ',
  subjects: 'មុខវិជ្ជា',
  departments: 'ដេប៉ាតឺម៉ង់',
  classes: 'ថ្នាក់',
  // ... more
}
```

#### 5. **Labels** - Form Field Labels
```typescript
labels: {
  id: 'លេខសម្គាល់',         // ID
  name: 'ឈ្មោះ',            // Name
  email: 'អ៊ីមែល',          // Email
  phone: 'លេខទូរស័ព្ទ',      // Phone
  // ... more
}
```

#### 6. **Messages** - Alerts and Notifications
```typescript
messages: {
  successfulSaved: 'រក្សាទុកបានដោយជោគជ័យ',  // Successfully saved
  itemDeleted: 'លិខិតលុបបានដោយជោគជ័យ',      // Item deleted
  confirmDelete: 'តើអ្នកប្រាកដថាអ្នកចង់លុប',  // Are you sure?
  // ... more
}
```

#### 7. **Validation** - Error Messages
```typescript
validation: {
  required: 'ត្រូវការ',        // Required
  invalidEmail: 'អ៊ីមែលមិនត្រឹមត្រូវ',  // Invalid email
  // ... more
}
```

---

## 🔧 How to Use Translations in Components

### Step 1: Import Khmer

```typescript
import { khmer } from '../../locales/khmer';
```

### Step 2: Use in Component

```typescript
// Button with translated text
<button>
  {khmer.actions.save}
</button>

// Form label
<label>
  {khmer.labels.email}
</label>

// Display message
<p>{khmer.messages.successfulSaved}</p>
```

### Example Component

```typescript
import { khmer } from '../../locales/khmer';

export const MyComponent = () => {
  return (
    <div className="space-y-4">
      <h1>{khmer.dashboard.title}</h1>
      
      <input 
        placeholder={khmer.messages.searchRecords}
      />
      
      <button>
        <Plus className="w-4 h-4" />
        <span>{khmer.actions.addNew}</span>
      </button>
      
      <div className="flex gap-2">
        <button className="bg-gray-200">
          {khmer.actions.cancel}
        </button>
        <button className="bg-blue-600 text-white">
          {khmer.actions.save}
        </button>
      </div>
    </div>
  );
};
```

---

## ➕ Adding New Translations

### When to Add
- Adding a new UI string
- Creating a new component
- Adding new messages or dialogs

### Steps

1. **Open `src/locales/khmer.ts`**

2. **Find the relevant category** (or create new one)

```typescript
export const khmer = {
  // ... existing categories ...
  
  myNewFeature: {        // ← New category
    title: 'ចម្ងាយថ្មី',  // ← New translation
    description: 'ពិពណ៌នា',
  }
}
```

3. **Use in component**

```typescript
<h1>{khmer.myNewFeature.title}</h1>
```

4. **Test** - Make sure it displays correctly

---

## 🇬🇧 Creating English Translations

### Step 1: Create File

Create `src/locales/english.ts`:

```typescript
export const english = {
  actions: {
    add: 'Add',
    addNew: 'Add New',
    edit: 'Edit',
    delete: 'Delete',
    // ... copy all from khmer.ts but with English values
  }
  // ... all other categories
}
```

### Step 2: Create Language Selector

Add to `components/settings/SettingsView.tsx`:

```typescript
const [language, setLanguage] = useState('khmer');

<select value={language} onChange={(e) => setLanguage(e.target.value)}>
  <option value="khmer">ខ្មែរ</option>
  <option value="english">English</option>
</select>
```

### Step 3: Use Dynamic Language

```typescript
const translations = language === 'khmer' ? khmer : english;

<button>{translations.actions.save}</button>
```

---

## 📋 Complete Translation Categories

### All Available Categories in `khmer.ts`

1. **actions** - Buttons, operations
2. **dashboard** - Dashboard strings
3. **nav** - Navigation menu
4. **crud** - Entity names
5. **labels** - Form labels
6. **messages** - Alerts, notifications
7. **settings** - Settings page
8. **schedule** - Schedule-related strings
9. **pdf** - PDF generation strings
10. **reports** - Reports page
11. **laravel** - Laravel code viewer
12. **sidebar** - Sidebar menu
13. **tableHeaders** - Table column headers
14. **validation** - Validation errors
15. **database** - Database operations
16. **time** - Time and date related
17. **gender** - Gender options

---

## 🎯 Translation Keys by Component

### CrudListView
- `actions.addNew`, `actions.edit`, `actions.delete`, `actions.cancel`, `actions.save`, `actions.saveChanges`, `actions.createRecord`
- `labels.*` (all form labels)
- `messages.searchRecords`, `messages.confirmDelete`, `messages.itemDeleted`, `messages.successfulSaved`
- `tableHeaders.*` (all column names)

### ScheduleFormModal
- `schedule.selectParameters`, `schedule.conflictEngine`, `schedule.newSchedule`, `schedule.editSchedule`
- `validation.required`, `validation.conflictDetected`
- `actions.cancel`, `actions.updateSchedule`
- `labels.*` (form fields)

### Navbar
- `actions.addSchedule`, `dashboard.conflictFree`

### Dashboard
- `dashboard.newSchedule`, `dashboard.printTimetable`
- `labels.credits`

### OfficialPdfModal
- `pdf.officialTimetable`, `pdf.a4Landscape`
- `actions.print`, `actions.download`, `messages.loadingData`

### SettingsView
- `settings.*` (all settings labels)
- `actions.*` (button labels)
- `database.*` (backup/restore messages)

---

## ⚠️ Important Notes

### Special Characters
Some Khmer characters may require UTF-8 encoding:
- File should be saved as **UTF-8**
- Include `// -*- coding: utf-8 -*-` at top if needed

### Formatting
- Use single quotes for strings
- Keep structure consistent
- Indent 2 spaces per level
- No trailing commas in last items (before closing brace)

### Testing
```typescript
// Print to console to verify
console.log(khmer.actions.save); // Should show: រក្សាទុក
```

### Pluralization
For plural forms, create separate keys:
```typescript
messages: {
  oneConflict: 'មានការទាស់ទែង ១',
  multipleConflicts: 'មានការទាស់ទែង %count%',
}
```

---

## 📚 Related Files

- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Project overview
- [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) - Development guide
- `src/locales/khmer.ts` - Main translations file
- Components using translations:
  - `src/components/crud/CrudListView.tsx`
  - `src/components/schedules/ScheduleFormModal.tsx`
  - `src/components/layout/Navbar.tsx`
  - And many more...

---

## 🔍 Finding Translation Keys

### Search in VS Code

```
Ctrl+Shift+F (Cmd+Shift+F on Mac)
Search for: khmer.
```

This shows all places where translations are used.

---

## ✨ Best Practices

1. **Group related strings** - Keep similar translations together
2. **Use consistent terminology** - Same concept = same translation
3. **Keep it short** - UI translations should be concise
4. **Test UI layout** - Long translations may break layout
5. **Comment complex keys** - Add notes for context
6. **Update docs** - When adding new category, update this README

---

## 💡 Common Khmer Translations

| English | Khmer | Usage |
|---------|-------|-------|
| Save | រក្សាទុក | Buttons |
| Cancel | ដោះលែង | Buttons |
| Delete | លុប | Actions |
| Add | បន្ថែម | Actions |
| Edit | កែប្រែ | Actions |
| Download | ទាញយក | Actions |
| Print | បោះពុម្ព | Actions |
| Name | ឈ្មោះ | Labels |
| Email | អ៊ីមែល | Labels |
| Phone | លេខទូរស័ព្ទ | Labels |
| Teacher | សាស្រ្តាចារ្យ | Entities |
| Subject | មុខវិជ្ជា | Entities |
| Class | ថ្នាក់ | Entities |
| Required | ត្រូវការ | Validation |

---

## 📞 Support

- Check existing translations first before adding new
- Keep file well-organized with comments
- Test in actual UI before committing
- Ask for Khmer language review if unsure

