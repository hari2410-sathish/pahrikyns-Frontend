// src/components/profile/DownloadResumeButton.jsx
import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function DownloadResumeButton() {
  const handleDownload = async () => {
    const node = document.getElementById("profile-print-root");
    if (!node) return;

    const canvas = await html2canvas(node, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgHeight = (canvas.height * pageWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
    heightLeft -= pdf.internal.pageSize.getHeight();

    while (heightLeft > 0) {
      position -= pdf.internal.pageSize.getHeight();
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();
    }

    pdf.save("pahrikyns-profile.pdf");
  };

  return (
    <button className="btn-primary" onClick={handleDownload}>
      ⬇ Export as PDF
    </button>
  );
}
