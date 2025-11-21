// Example JS – show welcome message on home page
document.addEventListener('DOMContentLoaded', () => {
    console.log("Website Loaded Successfully!");
});

// Generate and download a PDF of a specific element by id.
async function downloadPDF(elementId, filename = 'document.pdf') {
    const el = document.getElementById(elementId);
    if (!el) {
        console.error('Element not found:', elementId);
        return;
    }

    // Use html2canvas to render the element to a canvas
    try {
        const canvas = await html2canvas(el, { scale: 2 });

        const imgData = canvas.toDataURL('image/png');

        // Obtain jsPDF from the UMD bundle
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'pt', 'a4');

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        // Calculate image dimensions to fit the PDF width
        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let position = 0;
        // Add the first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);

        // If the content is taller than one page, add more pages.
        let heightLeft = imgHeight - pdfHeight;
        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;
        }

        pdf.save(filename);
    } catch (err) {
        console.error('Failed to generate PDF:', err);
    }
}
