import React from 'react';
import {
  Calendar,
  AlertTriangle,
  Plus,
  Search,
  School,
  CheckCircle2,
  Download,
  BookOpen
} from 'lucide-react';
import { AcademicYear, Semester, ScheduleConflict } from '../../types';
import { khmer } from '../../locales/khmer';

interface NavbarProps {
  currentAcademicYear?: AcademicYear;
  currentSemester?: Semester;
  conflicts: ScheduleConflict[];
  onOpenNewSchedule: () => void;
  onViewPdf: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (tab: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentAcademicYear,
  currentSemester,
  conflicts,
  onOpenNewSchedule,
  onViewPdf,
  searchQuery,
  onSearchChange,
  onNavigate,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          <div className="flex items-center gap-3 ">
            <div className="w-10 h-10">
               <img src="https://media.licdn.com/dms/image/v2/C560BAQHnlzJUJEe4kA/company-logo_200_200/company-logo_200_200/0/1630647323872?e=2147483647&v=beta&t=4lV4Bgs9Lxfi8LOmPEVhwV38FEXQzzHdgAS0z_0SLHw" alt="" />

            </div>
            {/* <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-sm ring-2 ring-blue-100">
              <School className="w-5 h-5" />
            </div> */}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight">
                  University Schedule System
                </span>
               
              </div>
              <p className="text-xs text-slate-500 font-khmer hidden sm:block">
               សាកលវិទ្យាល័យេជាតិបាត់ដំបង • National University of Battambang
              </p>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="flex-1 max-w-md hidden lg:block">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                id="global-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="ស្វាគមន់សាស្រ្តាចារ្យ, មុខវិជ្ជា, ថ្នាក់, បន្ទប់..."
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Right Controls & Actions */}
          <div className="flex items-center gap-2.5">
            
            {/* Academic Term Indicator */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-medium text-slate-700 border border-slate-200">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span>{currentAcademicYear?.name || '2025-2026'}</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-700">{currentSemester?.name || 'Semester I'}</span>
            </div>

            {/* Conflict Status Badge */}
            <button
              id="btn-conflict-indicator"
              onClick={() => onNavigate('dashboard')}
              title={conflicts.length > 0 ? `រកឃើញការទាស់ទែង ${conflicts.length}` : 'គ្មានការទាស់ទែង'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                conflicts.length > 0
                  ? 'bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 animate-pulse'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              {conflicts.length > 0 ? (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>{conflicts.length} ការទាស់ទែង</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden sm:inline">{khmer.dashboard.conflictFree}</span>
                </>
              )}
            </button>

            {/* Official PDF Preview / Print Button */}
            <button
              id="btn-navbar-pdf-preview"
              onClick={onViewPdf}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden md:inline">PDF ខ្មែរ</span>
            </button>

            {/* Quick Add Schedule Modal Trigger */}
            <button
              id="btn-navbar-add-schedule"
              onClick={onOpenNewSchedule}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="font-medium">{khmer.actions.addSchedule}</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
