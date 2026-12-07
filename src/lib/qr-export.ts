import type { BloodGroup } from '@/lib/supabase/types';

export interface QrExportParams {
  svgElement: SVGSVGElement;
  patientCode: string;
  patientName: string;
  bloodGroup: BloodGroup;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  emergencyUrl?: string;
}

/**
 * Serializes an SVGSVGElement into a high-resolution Image object
 */
async function loadSvgImage(
  svgElement: SVGSVGElement,
  size: number = 1000
): Promise<{ img: HTMLImageElement; cleanup: () => void }> {
  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('width', String(size));
  clonedSvg.setAttribute('height', String(size));
  if (!clonedSvg.getAttribute('xmlns')) {
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }

  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = svgUrl;
  });

  return { img, cleanup: () => URL.revokeObjectURL(svgUrl) };
}

export const CR80_WIDTH_MM = 85.6;
export const CR80_HEIGHT_MM = 54.0;
export const CR80_ASPECT_RATIO = CR80_WIDTH_MM / CR80_HEIGHT_MM;

export const PNG_CANVAS_SIZE = 1080;
export const PNG_QR_SIZE = 700;

export const CR80_LAYOUT = {
  headerHeightMm: 8,
  qrSizeMm: 32,
  qrXMm: 49.6,
  qrYMm: 11,
  leftColumnMaxWidthMm: 44,
  bloodBox: { x: 4, y: 24, w: 26, h: 12, r: 1.5 },
  backHeaderStripeMm: 6,
  backContentMaxWidthMm: 77.6,
} as const;

export function getNameFontSize(patientName: string): number {
  return (patientName || '').length > 20 ? 9 : 11;
}

export function calculateCr80PixelDimensions(dpi: number = 300): { widthPx: number; heightPx: number } {
  const mmToInches = 1 / 25.4;
  return {
    widthPx: Math.round(CR80_WIDTH_MM * mmToInches * dpi),
    heightPx: Math.round(CR80_HEIGHT_MM * mmToInches * dpi),
  };
}

export function getQrCenterOffset(canvasSize: number = PNG_CANVAS_SIZE, qrSize: number = PNG_QR_SIZE): number {
  return (canvasSize - qrSize) / 2;
}

/**
 * Exports a high-resolution 1080x1080 PNG image for lock-screen / wallet (skill umbrella-qr-card)
 */
export async function exportQrPng({
  svgElement,
  patientCode,
  patientName,
  bloodGroup,
}: QrExportParams): Promise<void> {
  const { img, cleanup } = await loadSvgImage(svgElement, 1000);

  try {
    const canvas = document.createElement('canvas');
    canvas.width = PNG_CANVAS_SIZE;
    canvas.height = PNG_CANVAS_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');

    // 1. Pearl-Ice background
    ctx.fillStyle = '#F8FBFF';
    ctx.fillRect(0, 0, PNG_CANVAS_SIZE, PNG_CANVAS_SIZE);

    // 2. Navy Header Text
    ctx.fillStyle = '#101E3C';
    ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MEDIQR  •  EMERGENCY MEDICAL PASS', 540, 90);

    // 3. White QR Card Backing + QR in center (700px)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(175, 125, 730, 730);
    ctx.drawImage(img, getQrCenterOffset(), 140, PNG_QR_SIZE, PNG_QR_SIZE);

    // 4. Patient Name
    ctx.fillStyle = '#101E3C';
    ctx.font = 'bold 44px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillText(patientName, 540, 900);

    // 5. Patient Code and Blood Group
    ctx.fillStyle = '#1D4ED8';
    ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace';
    ctx.fillText(`ID: ${patientCode}  •  Blood Group: ${bloodGroup}`, 540, 960);

    // 6. Scan caption
    ctx.fillStyle = '#3B4D70';
    ctx.font = '24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillText('Scan for vital clinical triage data • No login required', 540, 1020);

    await new Promise<void>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return resolve();
        const downloadUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = `mediqr-emergency-id-${patientCode}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
        resolve();
      }, 'image/png');
    });
  } finally {
    cleanup();
  }
}

/**
 * Exports a 2-page 300 DPI CR80 wallet card PDF matching the Midnight-Navy Front
 * & Brushed Pearl-Silver QR Back MediQR physical pass design.
 */
export async function exportCr80Pdf({
  svgElement,
  patientCode,
  patientName,
  bloodGroup,
  emergencyContactName = '',
  emergencyContactPhone = '',
  emergencyContactRelation = '',
  emergencyUrl = '',
}: QrExportParams): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [CR80_WIDTH_MM, CR80_HEIGHT_MM],
  });

  const { img, cleanup } = await loadSvgImage(svgElement, 600);

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get canvas context');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 600, 600);
    ctx.drawImage(img, 0, 0, 600, 600);
    const qrDataUrl = canvas.toDataURL('image/png');

    // --- PAGE 1: MIDNIGHT NAVY FRONT ---
    doc.setFillColor(16, 30, 60);
    doc.rect(0, 0, CR80_WIDTH_MM, CR80_HEIGHT_MM, 'F');

    // Subtle cobalt inner bevel border
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(0.5);
    doc.roundedRect(1, 1, CR80_WIDTH_MM - 2, CR80_HEIGHT_MM - 2, 2.5, 2.5);

    // Top-left wordmark
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('MediQR', 5.5, 9);

    // Top-right metallic cross emblem mark
    doc.setFillColor(188, 217, 245);
    doc.roundedRect(75.5, 4.5, 3, 9, 0.5, 0.5, 'F');
    doc.roundedRect(72.5, 7.5, 9, 3, 0.5, 0.5, 'F');
    doc.setFillColor(29, 78, 216);
    doc.rect(76.2, 5.2, 1.6, 7.6, 'F');
    doc.rect(73.2, 8.2, 7.6, 1.6, 'F');

    // Center-left caption & cardholder name
    doc.setTextColor(188, 217, 245);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.text('EMERGENCY MEDICAL PASS', 5.5, 21);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(getNameFontSize(patientName) + 4);
    doc.setFont('helvetica', 'bold');
    doc.text(patientName || 'Medical ID Holder', 5.5, 28, { maxWidth: 62 });

    // Horizontal hairline divider
    doc.setDrawColor(188, 217, 245);
    doc.setLineWidth(0.25);
    doc.line(5.5, 39, CR80_WIDTH_MM - 5.5, 39);

    // Bottom-left Pass ID
    doc.setTextColor(188, 217, 245);
    doc.setFontSize(5.5);
    doc.setFont('helvetica', 'normal');
    doc.text('PASS ID', 5.5, 43.5);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9.5);
    doc.setFont('courier', 'bold');
    doc.text(patientCode, 5.5, 48.2);

    // Bottom-right Blood Group
    doc.setTextColor(188, 217, 245);
    doc.setFontSize(5.5);
    doc.setFont('helvetica', 'normal');
    doc.text('BLOOD GROUP', CR80_WIDTH_MM - 5.5, 43.5, { align: 'right' });
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(bloodGroup, CR80_WIDTH_MM - 5.5, 48.5, { align: 'right' });

    // --- PAGE 2: PEARL-SILVER QR BACK ---
    doc.addPage([CR80_WIDTH_MM, CR80_HEIGHT_MM], 'landscape');
    doc.setFillColor(238, 246, 253);
    doc.rect(0, 0, CR80_WIDTH_MM, CR80_HEIGHT_MM, 'F');

    // Vertical cobalt accent rule near right edge
    doc.setDrawColor(29, 78, 216);
    doc.setLineWidth(0.45);
    doc.line(CR80_WIDTH_MM - 3.2, 4, CR80_WIDTH_MM - 3.2, CR80_HEIGHT_MM - 4);

    // Upper-left Navy Wordmark
    doc.setTextColor(16, 30, 60);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('MediQR', 5, 8.5);

    // Left Column: White QR plate + Pass ID below
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(5, 11.5, 31, 31, 1.5, 1.5, 'F');
    doc.addImage(qrDataUrl, 'PNG', 6.5, 13, 28, 28);

    doc.setTextColor(16, 30, 60);
    doc.setFontSize(7.5);
    doc.setFont('courier', 'bold');
    doc.text(patientCode, 20.5, 47.2, { align: 'center' });

    // Right Column: Emergency details + Contact
    doc.setTextColor(16, 30, 60);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Emergency\ndetails', 40.5, 17);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(59, 77, 112);
    doc.text('Scan to view', 40.5, 26.8);

    doc.setDrawColor(16, 30, 60);
    doc.setLineWidth(0.25);
    doc.line(40.5, 30, 79, 30);

    doc.setFontSize(5.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(59, 77, 112);
    doc.text('EMERGENCY CONTACT', 40.5, 34.5);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(16, 30, 60);
    const relationLabel = emergencyContactRelation ? ` · ${emergencyContactRelation}` : '';
    doc.text(`${emergencyContactName || 'Not set'}${relationLabel}`, 40.5, 39.2, { maxWidth: 38.5 });

    doc.setFontSize(8);
    doc.setFont('courier', 'bold');
    doc.text(emergencyContactPhone || '', 40.5, 43.8, { maxWidth: 38.5 });

    if (emergencyUrl) {
      doc.setFontSize(4.5);
      doc.setFont('courier', 'normal');
      doc.setTextColor(100, 120, 156);
      doc.text(emergencyUrl, 40.5, 49.5, { maxWidth: 38.5 });
    }

    doc.save(`mediqr-emergency-card-${patientCode}.pdf`);
  } finally {
    cleanup();
  }
}
