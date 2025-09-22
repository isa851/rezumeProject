import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Resume } from '../types';

export class PDFGenerator {
  static async generateFromElement(elementId: string, fileName: string = 'resume.pdf') {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    try {
      const canvas = await html2canvas(element, {
        scale: 2, 
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; 
      const pageHeight = 297; 
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      if (imgHeight > pageHeight) {
        let heightLeft = imgHeight - pageHeight;
        let position = -pageHeight;

        while (heightLeft > 0) {
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          position -= pageHeight;
        }
      }

      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw new Error('Failed to generate PDF');
    }
  }

  static generateFromData(resume: Resume, fileName: string = 'resume.pdf') {
    const pdf = new jsPDF();
    const margin = 20;
    let yPos = margin;

    pdf.setFontSize(20);
    pdf.setFont(undefined, 'bold');
    pdf.text(resume.personal_info.fullName, margin, yPos);
    yPos += 10;

    pdf.setFontSize(10);
    pdf.setFont(undefined, 'normal');
    pdf.text(`Email: ${resume.personal_info.email}`, margin, yPos);
    yPos += 5;
    pdf.text(`Phone: ${resume.personal_info.phone}`, margin, yPos);
    yPos += 5;
    pdf.text(`Address: ${resume.personal_info.address}`, margin, yPos);
    yPos += 15;

    if (resume.work_experience.length > 0) {
      pdf.setFontSize(14);
      pdf.setFont(undefined, 'bold');
      pdf.text('Work Experience', margin, yPos);
      yPos += 8;

      pdf.setFontSize(10);
      pdf.setFont(undefined, 'normal');
      
      resume.work_experience.forEach(exp => {
        pdf.setFont(undefined, 'bold');
        pdf.text(`${exp.position} at ${exp.company}`, margin, yPos);
        yPos += 5;
        
        pdf.setFont(undefined, 'normal');
        pdf.text(`${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`, margin, yPos);
        yPos += 5;
        
        if (exp.description) {
          const splitDescription = pdf.splitTextToSize(exp.description, 170);
          pdf.text(splitDescription, margin, yPos);
          yPos += splitDescription.length * 4;
        }
        yPos += 5;
      });
    }

    pdf.save(fileName);
  }
}