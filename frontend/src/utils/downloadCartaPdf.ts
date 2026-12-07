import type { Product } from '../store/useStore'

const PAGE_W = 210
const PAGE_H = 297
const MARGIN_X = 20
const CONTENT_W = PAGE_W - MARGIN_X * 2

function drawPageFrame(doc: import('jspdf').jsPDF) {
  doc.setFillColor(246, 242, 234)
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F')

  doc.setDrawColor(216, 204, 188)
  doc.setLineWidth(0.3)
  doc.rect(10, 10, PAGE_W - 20, PAGE_H - 20)

  doc.setDrawColor(200, 154, 86)
  doc.setLineWidth(0.2)
  doc.rect(12, 12, PAGE_W - 24, PAGE_H - 24)
}

function drawMinimalEmblem(doc: import('jspdf').jsPDF, cx: number, cy: number) {
  doc.setDrawColor(154, 102, 41)
  doc.setLineWidth(0.35)
  doc.circle(cx, cy, 8, 'S')

  doc.setLineWidth(0.45)
  doc.ellipse(cx, cy, 3.3, 5.4, 'S')

  doc.setLineWidth(0.25)
  doc.line(cx, cy - 5, cx, cy + 5)
}

function drawFooter(doc: import('jspdf').jsPDF, pageNum: number, totalPages: number) {
  doc.setDrawColor(216, 204, 188)
  doc.setLineWidth(0.25)
  doc.line(MARGIN_X, 276, PAGE_W - MARGIN_X, 276)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.5)
  doc.setTextColor(110, 84, 67)
  doc.text(
    'ATELIER CACAO · SIN LECITINAS NI ADITIVOS · ENVÍO REFRIGERADO 24–48 H',
    MARGIN_X,
    281.5
  )
  doc.text(`Pág. ${pageNum} / ${totalPages}`, PAGE_W - MARGIN_X, 281.5, {
    align: 'right',
  })
}

export async function downloadCartaPdf(products: Product[]): Promise<void> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })

  drawPageFrame(doc)
  drawMinimalEmblem(doc, PAGE_W / 2, 26)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.5)
  doc.setTextColor(154, 102, 41)
  doc.text('ALTA CHOCOLATERÍA DE AUTOR · MAISON BEAN-TO-BAR', PAGE_W / 2, 39.5, {
    align: 'center',
  })

  doc.setFont('times', 'bold')
  doc.setFontSize(24)
  doc.setTextColor(24, 16, 12)
  doc.text('ATELIER CACAO', PAGE_W / 2, 49, { align: 'center' })

  doc.setFont('times', 'italic')
  doc.setFontSize(11.5)
  doc.setTextColor(154, 102, 41)
  doc.text('Carta de Cosechas y Cata · Colección Permanente', PAGE_W / 2, 55.5, {
    align: 'center',
  })

  doc.setDrawColor(200, 154, 86)
  doc.setLineWidth(0.35)
  doc.line(PAGE_W / 2 - 14, 60, PAGE_W / 2 + 14, 60)

  doc.setFont('times', 'italic')
  doc.setFontSize(9.5)
  doc.setTextColor(69, 50, 39)
  const manifesto = doc.splitTextToSize(
    '«Diez tabletas honestas de finca única: tostado lento por origen, conchado de 48 horas en molino de piedra y templado manual sobre mármol.»',
    CONTENT_W - 14
  )
  doc.text(manifesto, PAGE_W / 2, 66.5, { align: 'center' })

  let y = 79
  doc.setDrawColor(200, 154, 86)
  doc.setLineWidth(0.3)
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y)
  y += 6

  for (const product of products) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    const descLines = doc.splitTextToSize(product.description, CONTENT_W - 4) as string[]
    const notesText = product.notes.length > 0 ? `Notas: ${product.notes.join(' · ')}` : ''
    const itemHeight = 14 + (notesText ? 4.5 : 0) + descLines.length * 3.9

    if (y + itemHeight > 268) {
      doc.addPage()
      drawPageFrame(doc)
      y = 22
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7.5)
      doc.setTextColor(154, 102, 41)
      doc.text('ATELIER CACAO · CARTA DE COSECHAS (CONTINUACIÓN)', MARGIN_X, y)
      y += 4
      doc.setDrawColor(200, 154, 86)
      doc.setLineWidth(0.25)
      doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y)
      y += 7
    }

    doc.setFont('times', 'bold')
    doc.setFontSize(11.5)
    doc.setTextColor(24, 16, 12)
    doc.text(product.name, MARGIN_X, y)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.text(`${product.price.toFixed(2)} €`, PAGE_W - MARGIN_X, y, { align: 'right' })

    y += 4.5
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.2)
    doc.setTextColor(154, 102, 41)
    const meta = `${product.origin.toUpperCase()} · ${product.cacao}% CACAO · ${product.category.toUpperCase()} · ${product.weight}`
    doc.text(meta, MARGIN_X, y)

    if (notesText) {
      y += 4.5
      doc.setFont('times', 'italic')
      doc.setFontSize(9)
      doc.setTextColor(90, 67, 54)
      doc.text(notesText, MARGIN_X, y)
    }

    y += 4.3
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(63, 46, 36)
    doc.text(descLines, MARGIN_X, y)
    y += descLines.length * 3.9 + 3

    doc.setDrawColor(226, 215, 199)
    doc.setLineWidth(0.2)
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y)
    y += 5.5
  }

  // Bloque final de El Oficio y Maridajes
  if (y + 30 > 268) {
    doc.addPage()
    drawPageFrame(doc)
    y = 24
  }

  y += 2
  doc.setFillColor(238, 231, 220)
  doc.rect(MARGIN_X, y, CONTENT_W, 25, 'F')
  doc.setDrawColor(200, 154, 86)
  doc.setLineWidth(0.25)
  doc.rect(MARGIN_X, y, CONTENT_W, 25)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7.5)
  doc.setTextColor(154, 102, 41)
  doc.text('NOTAS DE OBRADOR & SERVICIO', MARGIN_X + 5, y + 6)

  doc.setFont('times', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(24, 16, 12)
  const serviceLines = doc.splitTextToSize(
    'Conservación recomendada entre 16 °C y 19 °C en ambiente seco. Degustar dejando fundir la onza unos segundos antes de morder para liberar los aromas de fermentación. Envío refrigerado gratuito en pedidos desde 35.00 €.',
    CONTENT_W - 10
  )
  doc.text(serviceLines, MARGIN_X + 5, y + 11.5)

  const totalPages = doc.getNumberOfPages()
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p)
    drawFooter(doc, p, totalPages)
  }

  doc.save('Atelier-Cacao-Carta.pdf')
}
