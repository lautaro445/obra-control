import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/**
 * Generate PDF report for projects
 */
export const generateProjectsPDF = async (proyectos) => {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("ObraControl - Reporte de Proyectos", 14, 22);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Fecha: ${new Date().toLocaleDateString("es-AR")}`, 14, 30);
  
  // Table data
  const tableData = proyectos.map((p) => [
    p.nombre,
    p.tipo === "vivienda_nueva" ? "Vivienda Nueva" : "Mejoramiento",
    `${p.superficie} m²`,
    `$${(p.presupuesto || 0).toLocaleString("es-AR")}`,
    p.estado || "planificación",
  ]);
  
  autoTable(doc, {
    startY: 35,
    head: [["Proyecto", "Tipo", "Superficie", "Presupuesto", "Estado"]],
    body: tableData,
    theme: "striped",
    headStyles: { fillColor: [245, 158, 11] }, // amber
  });
  
  return doc.output("blob");
};

/**
 * Generate stock inventory report
 */
export const generateStockPDF = async (stock, materiales) => {
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("ObraControl - Stock de Materiales", 14, 22);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Fecha: ${new Date().toLocaleDateString("es-AR")}`, 14, 30);
  
  const tableData = (materiales || stock).map((m) => [
    m.nombre,
    m.unidad,
    m.stockInicial ?? m.stock ?? 0,
    m.stockActual ?? m.stock ?? 0,
    m.stockMin ?? 0,
  ]);
  
  autoTable(doc, {
    startY: 35,
    head: [["Material", "Unidad", "Stock Inicial", "Stock Actual", "Stock Mín."]],
    body: tableData,
    theme: "striped",
    headStyles: { fillColor: [245, 158, 11] },
  });
  
  return doc.output("blob");
};

/**
 * Generate material computation report
 */
export const generateComputoPDF = async (proyecto, computo) => {
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("ObraControl - Cómputo de Materiales", 14, 22);
  
  doc.setFontSize(12);
  doc.text(proyecto?.nombre || "Proyecto", 14, 32);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Superficie: ${proyecto?.superficie} m² | Tipo: ${proyecto?.tipo}`, 14, 40);
  doc.text(`Fecha: ${new Date().toLocaleDateString("es-AR")}`, 14, 46);
  
  if (!computo || computo.length === 0) {
    doc.text("No hay materiales en el cómputo.", 14, 55);
    return doc.output("blob");
  }
  
  // Group by rubro
  const porRubro = {};
  computo.forEach((item) => {
    if (!porRubro[item.rubroNombre]) {
      porRubro[item.rubroNombre] = [];
    }
    porRubro[item.rubroNombre].push(item);
  });
  
  let yPos = 55;
  
  Object.entries(porRubro).forEach(([rubroNombre, items]) => {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(rubroNombre, 14, yPos + 5);
    
    const tableData = items.map((item) => [
      item.materialNombre,
      item.unidad,
      item.requeridoTotal,
      item.consumido,
      item.pendiente,
      item.stockActual,
    ]);
    
    autoTable(doc, {
      startY: yPos + 8,
      head: [["Material", "Unidad", "Requerido", "Usado", "Pendiente", "Stock"]],
      body: tableData,
      theme: "striped",
      headStyles: { fillColor: [100, 100, 100] },
      margin: { left: 14, right: 14 },
    });
    
    yPos = doc.lastAutoTable.finalY + 10;
  });
  
  return doc.output("blob");
};

/**
 * Download blob as PDF file
 */
export const downloadPDF = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};