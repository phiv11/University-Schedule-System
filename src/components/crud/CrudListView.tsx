import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  AlertCircle,
  CheckCircle2,
  X,
  Building2,
  Users,
  BookOpen,
  GraduationCap,
  DoorOpen,
  Clock,
  CalendarRange,
  Layers,
  Filter
} from 'lucide-react';
import {
  Teacher,
  Subject,
  Department,
  AcademicClass,
  Classroom,
  TimeSlot,
  AcademicYear,
  Semester,
  ActiveTab
} from '../../types';
import { khmer } from '../../locales/khmer';

interface CrudListViewProps {
  entityType: ActiveTab;
  departments: Department[];
  teachers: Teacher[];
  subjects: Subject[];
  classes: AcademicClass[];
  classrooms: Classroom[];
  timeSlots: TimeSlot[];
  academicYears: AcademicYear[];
  semesters: Semester[];
  onSaveItem: (type: ActiveTab, item: any) => void;
  onDeleteItem: (type: ActiveTab, id: number) => void;
}

export const CrudListView: React.FC<CrudListViewProps> = ({
  entityType,
  departments,
  teachers,
  subjects,
  classes,
  classrooms,
  timeSlots,
  academicYears,
  semesters,
  onSaveItem,
  onDeleteItem,
}) => {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Configure Entity Meta
  const entityMeta = useMemo(() => {
    switch (entityType) {
      case 'teachers':
        return {
          titleKh: 'បញ្ជីសាស្រ្តាចារ្យ និងគ្រូបង្រៀន',
          icon: Users,
          data: teachers,
          newItem: { teacher_code: `TCH-${String(teachers.length + 1).padStart(3, '0')}`, name: '', name_kh: '', phone: '', email: '', department_id: departments[0]?.id || 1, qualification: 'M.Sc. in Computer Science', gender: 'Male' },
        };
      case 'subjects':
        return {
          titleKh: 'បញ្ជីមុខវិជ្ជា និងក្រេឌីត',
          icon: BookOpen,
          data: subjects,
          newItem: { code: '', name: '', name_kh: '', credit: 3.0, department_id: departments[0]?.id || 1, theory_hours: 30, practice_hours: 30 },
        };
      case 'departments':
        return {
          titleKh: 'បញ្ជីដេប៉ាតឺម៉ង់ និងមហាវិទ្យាល័យ',
          icon: Building2,
          data: departments,
          newItem: { code: '', name: '', name_kh: '' },
        };
      case 'classes':
        return {
          titleKh: 'ថ្នាក់រៀន',
          icon: GraduationCap,
          data: classes,
          newItem: { name: '', name_kh: '', year: 1, group: 'Group A', department_id: departments[0]?.id || 1, total_students: 30 },
        };
      case 'classrooms':
        return {
          titleKh: 'បន្ទប់សិក្សា',
          icon: DoorOpen,
          data: classrooms,
          newItem: { name: '', building: 'Building A', capacity: 40, room_type: 'Lecture Hall' },
        };
      case 'time_slots':
        return {
          titleKh: 'ម៉ោងសិក្សា',
          icon: Clock,
          data: timeSlots,
          newItem: { label: '07:00 - 08:30', start_time: '07:00', end_time: '08:30', period_type: 'Morning', sort_order: timeSlots.length + 1 },
        };
      case 'academic_years':
        return {
          titleKh: 'ឆ្នាំសិក្សា',
          icon: CalendarRange,
          data: academicYears,
          newItem: { name: '2027-2028', is_current: false },
        };
      case 'semesters':
        return {
          titleKh: 'ឆមាសសិក្សា',
          icon: Layers,
          data: semesters,
          newItem: { name: 'Semester III', code: 'S3', name_kh: 'ឆមាសទី ៣' },
        };
      default:
        return { title: 'Manage Entity', titleKh: '', icon: Layers, data: [], newItem: {} };
    }
  }, [entityType, teachers, subjects, departments, classes, classrooms, timeSlots, academicYears, semesters]);

  const filteredData = useMemo(() => {
    if (!search.trim()) return entityMeta.data;
    const q = search.toLowerCase();
    return entityMeta.data.filter((item: any) => {
      const name = item.name?.toLowerCase() || '';
      const nameKh = item.name_kh?.toLowerCase() || '';
      const code = item.code?.toLowerCase() || item.teacher_code?.toLowerCase() || '';
      const email = item.email?.toLowerCase() || '';
      return name.includes(q) || nameKh.includes(q) || code.includes(q) || email.includes(q);
    });
  }, [entityMeta.data, search]);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({ ...entityMeta.newItem });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      onSaveItem(entityType, formData);
      setIsModalOpen(false);
      setSuccessMsg(`${khmer.messages.successfulSaved} ${formData.name || 'ធាតុ'}.`);
      setTimeout(() => setSuccessMsg(null), 3500);
    } catch (err: any) {
      setErrorMsg(err.message || khmer.messages.failedToSave);
    }
  };

  const handleDelete = (item: any) => {
    if (confirm(`${khmer.messages.confirmDelete} ${item.name || 'ធាតុនេះ'}?`)) {
      onDeleteItem(entityType, item.id);
      setSuccessMsg(khmer.messages.itemDeleted);
      setTimeout(() => setSuccessMsg(null), 3000);
    }
  };

  const Icon = entityMeta.icon;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              {entityMeta.title}
            </h1>
            <p className="text-xs text-slate-500 font-khmer">{entityMeta.titleKh}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={khmer.messages.searchRecords}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{khmer.actions.addNew}</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4"># ID</th>

                {/* Teachers Table Columns */}
                {entityType === 'teachers' && (
                  <>
                    <th className="py-3 px-4"> ឈ្មោះគ្រូ</th>
                     <th className="py-3 px-4">កូដ</th>
                    <th className="py-3 px-4">តេប៉ាតឺម៉ង់</th>
                    <th className="py-3 px-4">លេខទូរសព្ទ</th>
                    <th className="py-3 px-4">អ៊ីមែល</th>
                    <th className="py-3 px-4">Qualification</th>
                  </>
                )}

                {/* Subjects Table Columns */}
                {entityType === 'subjects' && (
                  <>
                    <th className="py-3 px-4">កូដ</th>
                    <th className="py-3 px-4"> មុខវិជ្ជា</th>
                    <th className="py-3 px-4">ក្រេឌីត</th>
                    <th className="py-3 px-4">ម៉ោង</th>
                    <th className="py-3 px-4">តេប៉ាតឺម៉ង់</th>
                  </>
                )}

                {/* Departments Table Columns */}
                {entityType === 'departments' && (
                  <>
                    <th className="py-3 px-4">កូដ</th>
                    <th className="py-3 px-4">ឈ្មោះតេប៉ាតឺម៉ង់</th>
                    <th className="py-3 px-4">ឈ្មោះខ្មែរ</th>
                  </>
                )}

                {/* Classes Table Columns */}
                {entityType === 'classes' && (
                  <>
                    <th className="py-3 px-4">បន្ទប់</th>
                    <th className="py-3 px-4">ឈ្មោះខ្មែរ</th>
                    <th className="py-3 px-4">Year & Group</th>
                    <th className="py-3 px-4">តេប៉ាតឺម៉ង់</th>
                    {/* <th className="py-3 px-4">Enrolled Students</th> */}
                  </>
                )}

                {/* Classrooms Table Columns */}
                {entityType === 'classrooms' && (
                  <>
                    <th className="py-3 px-4">បន្ទប់</th>
                    <th className="py-3 px-4">អាគារ</th>
                    <th className="py-3 px-4">ប្រភេទបន្ទប់</th>
                    <th className="py-3 px-4">ឧស្ម័ន</th>
                  </>
                )}

                {/* Time Slots Table Columns */}
                {entityType === 'time_slots' && (
                  <>
                    <th className="py-3 px-4">ម៉ោងលេខ</th>
                    <th className="py-3 px-4">ម៉ោងចាប់ផ្តើម</th>
                    <th className="py-3 px-4">ម៉ោងបញ្ចប់</th>
                    <th className="py-3 px-4">រយៈពេល</th>
                  </>
                )}

                {/* Academic Years Table Columns */}
                {entityType === 'academic_years' && (
                  <>
                    <th className="py-3 px-4">ឆ្នាំសិក្សា</th>
                    <th className="py-3 px-4">ស្ថានភាព</th>
                  </>
                )}

                {/* Semesters Table Columns */}
                {entityType === 'semesters' && (
                  <>
                    <th className="py-3 px-4">ឈ្មោះឆមាស</th>
                    <th className="py-3 px-4">ឈ្មោះខ្មែរ</th>
                    <th className="py-3 px-4">កូដ</th>
                  </>
                )}

                <th className="py-3 px-4 text-right">{khmer.labels.actions}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? (
                filteredData.map((item: any) => {
                  const dept = departments.find((d) => d.id === item.department_id);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 font-mono text-slate-400 font-medium">#{item.id}</td>

                      {/* Teachers Rows */}
                      {entityType === 'teachers' && (
                        <>
                          <td className="py-3 px-4 font-mono font-bold text-blue-800">{item.teacher_code}</td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{item.name}</div>
                            <div className="font-khmer text-blue-900 font-medium text-[11px]">{item.name_kh}</div>
                          </td>
                          <td className="py-3 px-4 text-slate-600">{dept?.name || 'Department'}</td>
                          <td className="py-3 px-4 font-mono text-slate-600">{item.phone || '-'}</td>
                          <td className="py-3 px-4 text-slate-600">{item.email}</td>
                          <td className="py-3 px-4 text-slate-500">{item.qualification || 'Lecturer'}</td>
                        </>
                      )}

                      {/* Subjects Rows */}
                      {entityType === 'subjects' && (
                        <>
                          <td className="py-3 px-4 font-mono font-bold text-blue-800">{item.code}</td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{item.name}</div>
                            <div className="font-khmer text-slate-600 text-[11px]">{item.name_kh}</div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                              {item.credit} Credits
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-600 font-mono">
                            {item.theory_hours || 30}h Theory / {item.practice_hours || 30}h Lab
                          </td>
                          <td className="py-3 px-4 text-slate-600">{dept?.name || 'Department'}</td>
                        </>
                      )}

                      {/* Departments Rows */}
                      {entityType === 'departments' && (
                        <>
                          <td className="py-3 px-4 font-mono font-bold text-blue-800">{item.code}</td>
                          <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                          <td className="py-3 px-4 font-khmer text-slate-700 font-medium">{item.name_kh}</td>
                        </>
                      )}

                      {/* Classes Rows */}
                      {entityType === 'classes' && (
                        <>
                          <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                          <td className="py-3 px-4 font-khmer text-slate-700">{item.name_kh}</td>
                          <td className="py-3 px-4 text-slate-600 font-mono">Year {item.year} ({item.group})</td>
                          <td className="py-3 px-4 text-slate-600">{dept?.name || 'Department'}</td>
                          <td className="py-3 px-4 font-bold text-blue-900">{item.total_students || 30} Students</td>
                        </>
                      )}

                      {/* Classrooms Rows */}
                      {entityType === 'classrooms' && (
                        <>
                          <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                          <td className="py-3 px-4 text-slate-600">{item.building}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {item.room_type}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-800">{item.capacity} Seats</td>
                        </>
                      )}

                      {/* Time Slots Rows */}
                      {entityType === 'time_slots' && (
                        <>
                          <td className="py-3 px-4 font-bold font-mono text-blue-900">{item.label}</td>
                          <td className="py-3 px-4 font-mono text-slate-600">{item.start_time}</td>
                          <td className="py-3 px-4 font-mono text-slate-600">{item.end_time}</td>
                          <td className="py-3 px-4 text-slate-600">{item.period_type || 'Morning'}</td>
                        </>
                      )}

                      {/* Academic Years Rows */}
                      {entityType === 'academic_years' && (
                        <>
                          <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                          <td className="py-3 px-4">
                            {item.is_current ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                              ឆ្នាំសកម្ម
                            </span>
                            ) : (
                              <span className="text-slate-400">បង្ហាក់</span>
                            )}
                          </td>
                        </>
                      )}

                      {/* Semesters Rows */}
                      {entityType === 'semesters' && (
                        <>
                          <td className="py-3 px-4 font-bold text-slate-900">{item.name}</td>
                          <td className="py-3 px-4 font-khmer text-blue-900 font-semibold">{item.name_kh || 'ឆមាស'}</td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-700">{item.code}</td>
                        </>
                      )}

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(item)}
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400 text-xs">
                    មិនមានលិខិតដែលត្រូវគ្នាត្រូវបានរកឃើញ។
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
          <span>បង្ហាញ {filteredData.length} លិខិត</span>
          <span className="font-mono text-[11px]">ឯកសារ: MySQL 8 / Eloquent ORM</span>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-2xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingItem ? `${khmer.actions.edit} ${entityMeta.title}` : `${khmer.actions.addNew} ${entityMeta.title}`}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5 text-xs">
              
              {/* Dynamic form inputs based on entity */}
              {entityType === 'teachers' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Teacher Code *</label>
                      <input
                        type="text"
                        required
                        value={formData.teacher_code || ''}
                        onChange={(e) => setFormData({ ...formData, teacher_code: e.target.value })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Department *</label>
                      <select
                        value={formData.department_id}
                        onChange={(e) => setFormData({ ...formData, department_id: Number(e.target.value) })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        {departments.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name (English) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Dara Chan"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name (Khmer) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name_kh || ''}
                      onChange={(e) => setFormData({ ...formData, name_kh: e.target.value })}
                      placeholder="e.g. លោកបណ្ឌិត ចាន់ ដារ៉ា"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email || ''}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="012 345 678"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                </>
              )}

              {entityType === 'subjects' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Course Code *</label>
                      <input
                        type="text"
                        required
                        value={formData.code || ''}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                        placeholder="e.g. PRG-201"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Credits (ក្រេឌីត) *</label>
                      <input
                        type="number"
                        step="0.5"
                        min="1"
                        max="6"
                        required
                        value={formData.credit || 3.0}
                        onChange={(e) => setFormData({ ...formData, credit: Number(e.target.value) })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">ឈ្មោះមុខវិជ្ជា​ *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Java Programming"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">ឈ្មោះមុខវិជ្ជា *</label>
                    <input
                      type="text"
                      required
                      value={formData.name_kh || ''}
                      onChange={(e) => setFormData({ ...formData, name_kh: e.target.value })}
                      placeholder="e.g. ការសរសេរកម្មវិធីភាសា Java"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">តេប៉ាតឺម៉ង់ *</label>
                    <select
                      value={formData.department_id}
                      onChange={(e) => setFormData({ ...formData, department_id: Number(e.target.value) })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {entityType === 'departments' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Department Code *</label>
                    <input
                      type="text"
                      required
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="e.g. FCS"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Department Name (English) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Department Name (Khmer) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name_kh || ''}
                      onChange={(e) => setFormData({ ...formData, name_kh: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
                    />
                  </div>
                </>
              )}

              {entityType === 'classes' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Class Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Year 3 - Group CS"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Khmer Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name_kh || ''}
                      onChange={(e) => setFormData({ ...formData, name_kh: e.target.value })}
                      placeholder="e.g. ឆ្នាំទី ៣ - ក្រុម CS"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Academic Year</label>
                      <select
                        value={formData.year || 1}
                        onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        <option value={1}>Year 1</option>
                        <option value={2}>Year 2</option>
                        <option value={3}>Year 3</option>
                        <option value={4}>Year 4</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Group Code</label>
                      <input
                        type="text"
                        value={formData.group || ''}
                        onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                        placeholder="Group A"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Students</label>
                      <input
                        type="number"
                        value={formData.total_students || 30}
                        onChange={(e) => setFormData({ ...formData, total_students: Number(e.target.value) })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                </>
              )}

              {entityType === 'classrooms' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Room / Lab Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Room 101 or Lab A"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Building</label>
                      <input
                        type="text"
                        value={formData.building || ''}
                        onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                        placeholder="Building A"
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Seating Capacity</label>
                      <input
                        type="number"
                        value={formData.capacity || 40}
                        onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Room Type</label>
                    <select
                      value={formData.room_type || 'Lecture Hall'}
                      onChange={(e) => setFormData({ ...formData, room_type: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <option value="Lecture Hall">Lecture Hall</option>
                      <option value="Computer Lab">Computer Lab</option>
                      <option value="Hardware Lab">Hardware Lab</option>
                      <option value="Standard Room">Standard Room</option>
                      <option value="Workshop">Workshop</option>
                    </select>
                  </div>
                </>
              )}

              {entityType === 'time_slots' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Label (e.g. 07:00 - 08:30) *</label>
                    <input
                      type="text"
                      required
                      value={formData.label || ''}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Start Time</label>
                      <input
                        type="time"
                        value={formData.start_time || ''}
                        onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">End Time</label>
                      <input
                        type="time"
                        value={formData.end_time || ''}
                        onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                </>
              )}

              {entityType === 'academic_years' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Year Label (e.g. 2025-2026) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="is_current_cb"
                      checked={!!formData.is_current}
                      onChange={(e) => setFormData({ ...formData, is_current: e.target.checked })}
                      className="rounded text-blue-600"
                    />
                    <label htmlFor="is_current_cb" className="font-semibold text-slate-800">
                      Set as current active academic year
                    </label>
                  </div>
                </>
              )}

              {entityType === 'semesters' && (
                <>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Semester Name (English) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Semester I"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Semester Name (Khmer) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name_kh || ''}
                      onChange={(e) => setFormData({ ...formData, name_kh: e.target.value })}
                      placeholder="ឆមាសទី ១"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Code *</label>
                    <input
                      type="text"
                      required
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="S1"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                </>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors"
                >
                  {khmer.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-2xs transition-colors"
                >
                  {editingItem ? khmer.actions.saveChanges : khmer.actions.createRecord}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
