import React, { useState } from 'react';
import {
  Code2,
  Copy,
  Check,
  FileCode,
  Download,
  FolderTree,
  Sparkles,
  Terminal,
  Database,
  Layers,
  FileText
} from 'lucide-react';
import { laravelProjectFiles, LaravelCodeFile } from '../../data/laravelCodeData';

export const LaravelCodeExplorer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<LaravelCodeFile>(laravelProjectFiles[0]);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Guide', 'Migration', 'Service', 'Controller', 'View', 'Request', 'Route'];

  const filteredFiles = activeCategory === 'All'
    ? laravelProjectFiles
    : laravelProjectFiles.filter((f) => f.category === activeCategory);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([selectedFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedFile.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3rd-Year Internship Deliverables</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Laravel 12 + MySQL 8 Project Codebase
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Complete production-ready Laravel 12 architecture: Migrations, Conflict Detection Service, Controllers, DomPDF Blade Templates, and Form Requests.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadFile}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Selected File</span>
          </button>
        </div>
      </div>

      {/* Code Browser Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left File Tree Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2 font-bold text-xs text-slate-900">
              <FolderTree className="w-4 h-4 text-blue-600" />
              <span>Project Structure</span>
            </div>
            <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
              {laravelProjectFiles.length} Source Files
            </span>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-lg transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* File List */}
          <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1">
            {filteredFiles.map((file) => {
              const isSelected = selectedFile.filename === file.filename;
              return (
                <button
                  key={file.filename}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl text-left transition-all ${
                    isSelected
                      ? 'bg-blue-50 border border-blue-200 shadow-2xs'
                      : 'hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <FileCode className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                  <div className="overflow-hidden">
                    <div className={`text-xs font-semibold truncate ${isSelected ? 'text-blue-950 font-bold' : 'text-slate-800'}`}>
                      {file.filename}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">{file.path}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Code Viewer */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-lg overflow-hidden flex flex-col">
          
          {/* File Topbar */}
          <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800 text-slate-300">
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-900/60 text-blue-300 border border-blue-700/50">
                {selectedFile.category}
              </span>
              <div>
                <h3 className="text-xs font-bold text-white font-mono truncate">{selectedFile.path}</h3>
                <p className="text-[11px] text-slate-400 truncate">{selectedFile.description}</p>
              </div>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium transition-colors flex-shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Code Textarea / Viewer */}
          <pre className="p-4 text-xs font-mono text-emerald-300 bg-slate-950 overflow-x-auto max-h-[600px] leading-relaxed selection:bg-blue-600 selection:text-white">
            <code>{selectedFile.code}</code>
          </pre>

          {/* Quick Terminal Guide */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-slate-400" />
              <span>php artisan migrate:fresh --seed</span>
            </div>
            <span className="text-slate-500">PHP 8.2+ • Laravel 12 • DomPDF</span>
          </div>

        </div>

      </div>

    </div>
  );
};
