import React, { useState } from 'react';
import {
  Settings,
  Building2,
  ShieldCheck,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  School,
  FileCheck
} from 'lucide-react';
import { UniversitySettings } from '../../types';
import { StorageService } from '../../services/storageService';

interface SettingsViewProps {
  settings: UniversitySettings;
  onSaveSettings: (newSettings: UniversitySettings) => void;
  onResetFactoryData: () => void;
  onDataImported: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onSaveSettings,
  onResetFactoryData,
  onDataImported,
}) => {
  const [formData, setFormData] = useState<UniversitySettings>({ ...settings });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportBackup = () => {
    const jsonStr = StorageService.exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `University_Schedule_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const success = StorageService.importAllData(content);
        if (success) {
          setImportStatus('Backup successfully imported! Reloading data...');
          setTimeout(() => {
            onDataImported();
            setImportStatus(null);
          }, 1000);
        } else {
          setImportStatus('Error: Invalid backup file JSON structure.');
        }
      } catch (err) {
        setImportStatus('Error reading file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              University System & PDF Settings
            </h1>
            <p className="text-xs text-slate-500 font-khmer">
              ការកំណត់ស្ថាប័ន ព័ត៌មានក្បាលលិខិតផ្លូវការ និងហត្ថលេខា
            </p>
          </div>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>University configurations saved successfully!</span>
        </div>
      )}

      {importStatus && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-blue-600" />
          <span>{importStatus}</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
        
        {/* Section 1: University Identity */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <School className="w-4 h-4 text-blue-600" />
            <span>Official University Identity (Khmer & English)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                 ឈ្មោះសាកលវិទ្យាល័យ
              </label>
              <input
                type="text"
                value={formData.university_name_kh}
                onChange={(e) => setFormData({ ...formData, university_name_kh: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                University Name (English)
              </label>
              <input
                type="text"
                value={formData.university_name_en}
                onChange={(e) => setFormData({ ...formData, university_name_en: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg uppercase"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                 មហាវិទ្យាល័យ
              </label>
              <input
                type="text"
                value={formData.faculty_name_kh}
                onChange={(e) => setFormData({ ...formData, faculty_name_kh: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Faculty Name (English)
              </label>
              <input
                type="text"
                value={formData.faculty_name_en}
                onChange={(e) => setFormData({ ...formData, faculty_name_en: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Signatures for Official Timetable */}
        <div className="space-y-4 pt-2">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>Signatures & Academic Approvals for PDF</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Dean Title (Khmer)</label>
              <input
                type="text"
                value={formData.dean_title_kh}
                onChange={(e) => setFormData({ ...formData, dean_title_kh: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Dean Name (Khmer)</label>
              <input
                type="text"
                value={formData.dean_name_kh}
                onChange={(e) => setFormData({ ...formData, dean_name_kh: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Academic Officer Title (Khmer)</label>
              <input
                type="text"
                value={formData.prepared_by_title}
                onChange={(e) => setFormData({ ...formData, prepared_by_title: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Prepared By Name (Khmer)</label>
              <input
                type="text"
                value={formData.prepared_by_name}
                onChange={(e) => setFormData({ ...formData, prepared_by_name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-khmer"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Conflict Prevention Engine */}
        <div className="space-y-3 pt-2">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Schedule Conflict Engine Configuration</span>
          </h2>

          <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={formData.prevent_conflicts_strictly}
              onChange={(e) => setFormData({ ...formData, prevent_conflicts_strictly: e.target.checked })}
              className="rounded text-blue-600 w-4 h-4"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-900">Strict Conflict Guard</span>
              <p className="text-slate-500">
                Instantly check and prevent double-booking for teachers, classrooms, and student classes.
              </p>
            </div>
          </label>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
          >
            Save System Configurations
          </button>
        </div>

      </form>

      {/* Database Maintenance & Backup */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
          Database Backup & Factory Reset
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <button
            onClick={handleExportBackup}
            className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-semibold text-slate-800 transition-colors"
          >
            <Download className="w-4 h-4 text-blue-600" />
            <span>Export Database JSON</span>
          </button>

          <label className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-semibold text-slate-800 cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-emerald-600" />
            <span>Import Database JSON</span>
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (confirm('Reset all entities to the 20 sample teachers, 10 subjects, 5 classes and clean schedule?')) {
                onResetFactoryData();
              }
            }}
            className="flex items-center justify-center gap-2 p-3 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl font-semibold text-rose-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-rose-600" />
            <span>Reset to Factory Seeds</span>
          </button>
        </div>
      </div>

    </div>
  );
};
