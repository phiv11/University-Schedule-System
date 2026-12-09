import React from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  DoorOpen,
  Clock,
  CalendarRange,
  Layers,
  BarChart3,
  Code2,
  Settings,
  LogOut,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { ActiveTab } from '../../types';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  counts: {
    teachers: number;
    subjects: number;
    departments: number;
    classes: number;
    classrooms: number;
    schedules: number;
  };
  onResetSeed: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  counts,
  onResetSeed,
}) => {
  const mainNavItems = [
    { id: 'dashboard', labelKh: 'ផ្ទាំងគ្រប់គ្រង', icon: LayoutDashboard },
    { id: 'schedules', labelKh: 'កាលវិភាគសិក្សា', icon: CalendarDays, badge: counts.schedules },
    { id: 'teachers', labelKh: 'សាស្រ្តាចារ្យ/គ្រូ', icon: Users, badge: counts.teachers },
    { id: 'subjects', labelKh: 'មុខវិជ្ជា', icon: BookOpen, badge: counts.subjects },
    { id: 'departments', labelKh: 'ដេប៉ាតឺម៉ង់', icon: Building2, badge: counts.departments },
    { id: 'classes', labelKh: 'ថ្នាក់/ក្រុម', icon: GraduationCap, badge: counts.classes },
    { id: 'classrooms', labelKh: 'បន្ទប់សិក្សា', icon: DoorOpen, badge: counts.classrooms },
  ];

  const configNavItems = [
    { id: 'time_slots', labelKh: 'ម៉ោងសិក្សា', icon: Clock },
    { id: 'academic_years', labelKh: 'ឆ្នាំសិក្សា', icon: CalendarRange },
    { id: 'semesters', labelKh: 'ឆមាស', icon: Layers },
    { id: 'reports', labelKh: 'របាយការណ៍', icon: BarChart3 },
    { id: 'laravel_code', labelKh: 'កូដ Laravel 12', icon: Code2, highlight: true },
    { id: 'settings', labelKh: 'ការកំណត់', icon: Settings },
  ];

  return (
    <aside className="no-print w-64 bg-gray-700 text-slate-300 flex flex-col flex-shrink-0 min-h-screen border-r border-slate-800">
      
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-12 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-bold text-sm shadow-inner">
          NUBB
        </div>
        <div className="overflow-hidden">
          <h2 className="text-sm font-semibold text-white truncate">ប្រព័ន្ធគ្រប់គ្រងកាលវិភាគ</h2>
          {/* <p className="text-[11px] text-slate-400 font-khmer truncate"></p> */}
        </div>
      </div>

      {/* Main Navigation Scroll Area */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        
        {/* Academic Management Group */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Academic Management
          </div>
          <nav className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onSelectTab(item.id as ActiveTab)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <div className="text-left">
                      {/* <div>{item.label}</div> */}
                      <div className={`text-[10px] font-khmer ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                        {item.labelKh}
                      </div>
                    </div>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded-md font-mono ${
                        isActive ? 'bg-blue-700 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Configuration & Reports Group */}
        {/* <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Configuration & Analytics
          </div>
          <nav className="space-y-1">
            {configNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onSelectTab(item.id as ActiveTab)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm font-semibold'
                      : item.highlight
                      ? 'text-emerald-400 hover:bg-slate-800'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <div className="text-left">
                      <div>{item.label}</div>
                      <div className={`text-[10px] font-khmer ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                        {item.labelKh}
                      </div>
                    </div>
                  </div>
                  {item.highlight && (
                    <span className="flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      <Sparkles className="w-2.5 h-2.5" /> Project
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div> */}

      </div>

      {/* Footer Info & Reset Data */}
      {/* <div className="p-3 border-t border-slate-800 bg-slate-950/50 space-y-2">
        <div className="flex items-center justify-between text-xs px-2 text-slate-400">
          <span className="font-mono text-[11px]">3rd-Year Internship</span>
          <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">v1.2</span>
        </div>
        <button
          id="btn-sidebar-reset-seeds"
          onClick={onResetSeed}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-[11px] font-medium text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors border border-dashed border-slate-800"
          title="Reset database to initial 20 teachers, 10 subjects, 5 classes and clean schedule"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Sample Data</span>
        </button>
      </div> */}

    </aside>
  );
};
