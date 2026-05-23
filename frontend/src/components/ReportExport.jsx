import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function ReportExport() {

  const exportPDF = async () => {

    const input =
      document.getElementById("dashboard-report");

    if (!input) {
      alert("Dashboard report not found");
      return;
    }

    // SAVE ORIGINAL STYLES
    const originalBackground =
      input.style.background;

    const originalPadding =
      input.style.padding;

    // FORCE DARK THEME FOR PDF
    input.style.background = "#020617";
    input.style.padding = "30px";

    // HIGH QUALITY SCREENSHOT
    const canvas = await html2canvas(input, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#020617",
      scrollY: -window.scrollY,
      windowWidth: document.body.scrollWidth,
      windowHeight: document.body.scrollHeight
    });

    // RESTORE ORIGINAL
    input.style.background =
      originalBackground;

    input.style.padding =
      originalPadding;

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "p",
      "mm",
      "a4"
    );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;

    const imgHeight =
      (canvas.height * imgWidth) /
      canvas.width;

    let heightLeft = imgHeight;

    let position = 0;

    // FIRST PAGE
    pdf.addImage(
      imgData,
      "PNG",
      0,
      position,
      imgWidth,
      imgHeight
    );

    heightLeft -= pdfHeight;

    // MULTIPLE PAGES
    while (heightLeft > 0) {

      position = heightLeft - imgHeight;

      pdf.addPage();

      pdf.addImage(
        imgData,
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pdfHeight;
    }

    pdf.save("AI_Data_Analytics_Report.pdf");
  };

  return (

    <div className="mt-10 flex justify-end">

      <button
        onClick={exportPDF}
        className="
          px-6
          py-3
          bg-cyan-500
          hover:bg-cyan-400
          rounded-2xl
          font-semibold
          transition-all
          shadow-lg
        "
      >
        Export Full PDF Report
      </button>

    </div>
  );
}

export default ReportExport;