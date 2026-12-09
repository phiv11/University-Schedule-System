import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export class PdfService {
  /**
   * Print schedule by triggering standard browser print dialog on formatted printable element
   */
  public static printSchedule(elementId: string): void {
    const printElement = document.getElementById(elementId);
    if (!printElement) {
      console.error(`Print element with ID '${elementId}' not found.`);
      return;
    }

    // Trigger window print
    window.print();
  }

  /**
   * Export A4 Landscape PDF from the rendered schedule DOM element
   */
  public static async downloadPdf(elementId: string, filename: string = 'academic-schedule.pdf'): Promise<void> {
    const printElement = document.getElementById(elementId);
    if (!printElement) {
      console.error(`Element #${elementId} not found for PDF download`);
      return;
    }

    try {
      // Create high-res canvas for crisp font rendering
      const canvas = await html2canvas(printElement, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1400,
      });

      const imgData = canvas.toDataURL('image/png');
      
      // A4 Landscape is 297mm x 210mm
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = 297;
      const pdfHeight = 210;
      
      const imgProps = pdf.getImageProperties(imgData);
      const ratio = imgProps.width / imgProps.height;
      
      let renderWidth = pdfWidth - 10; // 5mm margin
      let renderHeight = renderWidth / ratio;
      
      if (renderHeight > pdfHeight - 10) {
        renderHeight = pdfHeight - 10;
        renderWidth = renderHeight * ratio;
      }
      
      const xOffset = (pdfWidth - renderWidth) / 2;
      const yOffset = (pdfHeight - renderHeight) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, renderWidth, renderHeight);
      pdf.save(filename);
    } catch (error) {
      console.error('Error generating PDF download:', error);
      // Fallback to print dialog
      window.print();
    }
  }
}
