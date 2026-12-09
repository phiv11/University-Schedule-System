import React, { useRef, useState } from "react";
import {
  Printer,
  Download,
  X,
  CheckCircle,
  FileText,
  School,
  Sparkles,
  Layers,
  Calendar,
} from "lucide-react";
import {
  EnrichedSchedule,
  AcademicClass,
  AcademicYear,
  Semester,
  Department,
  Day,
  TimeSlot,
  UniversitySettings,
} from "../../types";
import { PdfService } from "../../services/pdfService";
import { khmer } from "../../locales/khmer";

interface OfficialPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  schedules: EnrichedSchedule[];
  academicClass?: AcademicClass;
  academicYear?: AcademicYear;
  semester?: Semester;
  department?: Department;
  days: Day[];
  timeSlots: TimeSlot[];
  settings: UniversitySettings;
}

export const OfficialPdfModal: React.FC<OfficialPdfModalProps> = ({
  isOpen,
  onClose,
  schedules,
  academicClass,
  academicYear,
  semester,
  department,
  days,
  timeSlots,
  settings,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const printableAreaId = "official-khmer-pdf-timetable";

  if (!isOpen) return null;

  // Build matrix for this specific class/schedules
  const matrix: {
    [slotId: number]: { [dayId: number]: EnrichedSchedule | undefined };
  } = {};
  timeSlots.forEach((slot) => {
    matrix[slot.id] = {};
    days.forEach((day) => {
      matrix[slot.id][day.id] = schedules.find(
        (s) => s.time_slot_id === slot.id && s.day_id === day.id,
      );
    });
  });

  const handlePrint = () => {
    PdfService.printSchedule(printableAreaId);
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    const classNameClean =
      academicClass?.name.replace(/\s+/g, "_") || "Schedule";
    const filename = `Timetable_${classNameClean}_${academicYear?.name}_${semester?.code || "S1"}.pdf`;
    try {
      await PdfService.downloadPdf(printableAreaId, filename);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-100 rounded-2xl max-w-5xl w-full p-4 sm:p-6 shadow-2xl border border-slate-300 space-y-4 my-auto max-h-[95vh] flex flex-col">
        {/* Modal Controls Top Bar */}
        <div className="no-print flex items-center justify-between bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                {khmer.pdf.officialTimetable} ({khmer.pdf.a4Landscape})
              </h3>
              <p className="text-xs text-slate-500 font-khmer">
                ទម្រង់កាលវិភាគបង្រៀន និងរៀនផ្លូវការ (មានត្រា និមិត្តសញ្ញា
                និងហត្ថលេខា)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-modal-print-pdf-direct"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{khmer.actions.print} (A4)</span>
            </button>

            <button
              id="btn-modal-download-pdf-direct"
              onClick={handleDownload}
              disabled={isGenerating}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {isGenerating
                  ? khmer.messages.loadingData
                  : khmer.actions.download + " PDF"}
              </span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Printable Document Container (A4 Landscape aspect) */}
        <div className="flex-1 overflow-y-auto bg-white p-6 sm:p-8 rounded-xl border border-slate-300 shadow-inner font-khmer text-slate-900">
          <div
            id={printableAreaId}
            className="bg-white p-4 max-w-[1100px] mx-auto text-slate-900 space-y-4"
          >
            {/* Cambodian Kingdom Header */}
            <div className="text-right space-y-2">
                <div className="font-moul text-xs text-slate-900 font-bold">
                  ព្រះរាជាណាចក្រកម្ពុជា
                </div>
                <div className="font-moul text-[11px] text-slate-800">
                  ជាតិ សាសនា ព្រះមហាក្សត្រ
                </div>
              </div>
            <div className="grid grid-cols-3 items-start border-slate-300 pb-3">
              {/* Left: University & Faculty in Khmer Moul */}
              <div className="text-left space-y-0.5">
                <div className="font-moul text-xs text-slate-900 font-bold tracking-wide">
                  សាលកវិទ្យាល័យជាតិបាត់ដំបង
                </div>
                <div className="text-[11px] tracking-tight text-slate-700 uppercase">
                  មហាវិទ្យាល័យវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាព័ត៌មានវិទ្យា
                </div>
              </div>
              
            </div>
            <div className="text-center space-y-1 py-1">
              <p className="font-moul  text-[11px] ">
                កាលវិភាគថ្នាក់បរិញ្ញាបត្ររង និងជំនាញ បច្ចេកវិទ្យាព័ត៌មាន
                ជំនាន់ទី.......ឆ្នាំទី.......ឆមាសទី.....ឆ្នាំសិក្សា............
              </p>
              <p className="font-moul  text-[11px] ">
                ចូលរៀនថ្ងៃទី......ខែ...........ឆ្នាំ.........
              </p>
              <div className="text-xs text-slate-800 text-right">
                ពេលសិក្សា៖ ច័ន្ទ-សុក្រ​ <br />
                បន្ទប់៖......................
              </div>
            </div>
            {/* Timetable Table Grid */}
            <div className="overflow-x-auto border-2 border-slate-900 rounded-xs">
              <table className="w-full text-xs text-center border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 font-bold border-b-2 border-slate-900">
                    <th className="py-2.5 px-2 border-r-2 border-slate-900 w-28 text-center text-xs">
                      ម៉ោង / TIME
                    </th>
                    {days.map((day) => (
                      <th
                        key={day.id}
                        className="py-2 px-2 border-r border-slate-900 last:border-r-0"
                      >
                        <div className="font-moul text-xs">{day.name_kh}</div>
                        <div className="text-[10px] font-sans font-semibold text-slate-600">
                          {day.name}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-400">
                  {timeSlots.map((slot) => (
                    <tr key={slot.id} className="min-h-[70px]">
                      {/* Slot Column */}
                      <td className="py-3 px-2 border-r-2 border-slate-900 bg-slate-50/80 font-mono text-[11px] font-bold text-slate-800 align-middle">
                        <div>{slot.label}</div>
                        <div className="text-[9px] font-sans text-slate-500 font-normal">
                          {slot.period_type || "Morning"}
                        </div>
                      </td>

                      {/* Day Cells */}
                      {days.map((day) => {
                        const item = matrix[slot.id]?.[day.id];
                        return (
                          <td
                            key={day.id}
                            className="p-2 border-r border-slate-400 last:border-r-0 align-middle h-20 text-center"
                          >
                            {item ? (
                              <div className="space-y-0.5 leading-tight">
                                <div className="font-bold text-xs text-slate-950 font-sans">
                                  {item.subject?.name}
                                </div>
                                <div className="text-[10px] text-blue-900 font-semibold font-khmer">
                                  {item.teacher?.name_kh || item.teacher?.name}
                                </div>
                                <div className="text-[9px] text-slate-600 font-khmer">
                                  {item.subject?.credit} ក្រេឌីត
                                </div>
                                <div className="inline-block mt-0.5 text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-100 text-emerald-900 border border-slate-300">
                                  បន្ទប់ {item.classroom?.name}
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-300 font-mono">
                                -
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6 pb-4 text-xs">
              <div className="text-center space-y-1">
                <div className=" text-xs ">
                 សំគាល់៖ សាលកវិទ្យាល័យជាតិបាត់ដំបងសូមរក្សាសិទ្ធិក្នុងការកែប្រែកម្មវិធីក្នុងករណីចាំបាច់
                </div>
              </div>
              <div className="text-center space-y-1">
                <div className=" text-xs ">
                  ថ្ងៃ...............ខែ.........ឆ្នាំ.........សប្តស័ក ព.ស......... 
                  <br/>
                    បាត់ដំបង ថ្ងៃទី.........ខែ.........ឆ្នាំ.........
                </div>
              </div>
            </div>  
            <div className="grid grid-cols-2 gap-8 pt-6 pb-4 text-xs">
              <div className="text-center space-y-1">
                <div className="font-moul text-xs font-bold ">
                  បានឃើញ និងឯកភាព <br />​<br />
                  សាលកវិទ្យាធិការ
                </div>
              </div>
              <div className="text-center">
                <div className="font-moul text-xs font-bold">
                  ព្រឹទ្ធបុរស
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
