// Builds the free CAM reconciliation template in public/downloads/:
//   node scripts/build-cam-template.mjs
//
// The generated files are committed, so this only needs to run when the template changes.
// The .xlsx is written by hand (it is a zip of XML parts), so no spreadsheet package is needed.
// Every formula also carries its calculated value, so viewers that do not recalculate still show numbers.
import fs from "node:fs"
import path from "node:path"
import zlib from "node:zlib"
import { fileURLToPath } from "node:url"
import { PDFDocument, StandardFonts, rgb } from "pdf-lib"

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "downloads")
fs.mkdirSync(OUT, { recursive: true })
const NAME = "cam-reconciliation-template"
const FOOTER = "Free template from LeaseGuard (leaseguard.io). General information, not legal or accounting advice."

const EXPENSES = [
  "Landscaping and grounds", "Parking lot maintenance", "Snow and ice removal", "Janitorial (common areas)", "Trash removal",
  "Security", "Common area utilities", "Repairs and maintenance", "Insurance", "Property taxes", "", "", "",
]
// Fictional. Same property as /resources/cam-reconciliation-template and the statement example.
const EXAMPLE = {
  property: "Sample Retail Center (fictional)", tenant: "Suite 104", period: "January 1 to December 31",
  tenantSqFt: 3000, buildingSqFt: 60000, feePct: 0.04, monthly: 1450, months: 12, statementBalance: 737.6,
  totals: [42000, 28500, 15200, 36800, 18400, 24000, 31600, 22300, 38000, 92000],
  excluded: { 7: 6000 },
  statement: [2100, 1425, 760, 1840, 920, 1200, 1580, 1115, 1900, 4600],
  statementFee: 697.6,
}

// ───────────── tiny zip writer ─────────────
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
function zip(files) {
  const parts = [], central = []
  let offset = 0
  for (const [name, text] of files) {
    const raw = Buffer.from(text, "utf8"), data = zlib.deflateRawSync(raw), n = Buffer.from(name)
    const h = Buffer.alloc(26)
    h.writeUInt16LE(20, 0); h.writeUInt16LE(8, 4); h.writeUInt16LE(0x21, 8) // fixed date, so rebuilds are identical
    h.writeUInt32LE(crc32(raw), 10); h.writeUInt32LE(data.length, 14); h.writeUInt32LE(raw.length, 18); h.writeUInt16LE(n.length, 22)
    const local = Buffer.concat([Buffer.from("PK\x03\x04", "latin1"), h, n, data])
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10)
    central.push(Buffer.concat([Buffer.from("PK\x01\x02\x14\x00", "latin1"), h, tail, n]))
    parts.push(local); offset += local.length
  }
  const dir = Buffer.concat(central), end = Buffer.alloc(22)
  end.write("PK\x05\x06", 0, "latin1"); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16)
  return Buffer.concat([...parts, dir, end])
}

// ───────────── worksheet ─────────────
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const S = { title: 1, note: 2, label: 3, input: 4, inputMoney: 5, inputPct: 6, money: 7, pct: 8, head: 9, text: 10, boldMoney: 11, boldLabel: 12, inputNum: 13, section: 14 }
const cents = (n) => Math.round((n + Number.EPSILON) * 100) / 100
const FIRST = 15, LAST = FIRST + EXPENSES.length - 1, SUB = LAST + 1, FEE = SUB + 1, TOTAL = FEE + 1, PAY = TOTAL + 2

function sheet(ex) {
  const rows = {}
  const put = (ref, xml) => { const r = Number(ref.replace(/\D/g, "")); (rows[r] ??= []).push([ref, xml]) }
  const text = (ref, v, s) => put(ref, `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`)
  const num = (ref, v, s) => put(ref, v == null ? `<c r="${ref}" s="${s}"/>` : `<c r="${ref}" s="${s}"><v>${v}</v></c>`)
  const input = (ref, v, s = S.input) => (typeof v === "string" ? text(ref, v, s) : num(ref, v, s))
  const f = (ref, formula, v, s) => put(ref, typeof v === "string" ? `<c r="${ref}" s="${s}" t="str"><f>${esc(formula)}</f><v>${esc(v)}</v></c>` : `<c r="${ref}" s="${s}"><f>${esc(formula)}</f><v>${v}</v></c>`)

  text("A1", ex ? "CAM RECONCILIATION: FILLED-IN EXAMPLE" : "CAM RECONCILIATION TEMPLATE", S.title)
  text("A2", ex ? "Fictional numbers, to show how the sheet works. Type your own on the first tab." : "Type in the yellow cells only. Everything else calculates. The second tab shows a filled-in example.", S.note)
  text("A4", "Property", S.label); input("B4", ex?.property)
  text("A5", "Tenant and suite", S.label); input("B5", ex?.tenant)
  text("A6", "Period covered", S.label); input("B6", ex?.period)
  text("A7", "Your square feet", S.label); input("B7", ex?.tenantSqFt, S.inputNum)
  text("A8", "Building square feet (as your lease defines it)", S.label); input("B8", ex?.buildingSqFt, S.inputNum)
  const share = ex ? ex.tenantSqFt / ex.buildingSqFt : 0
  text("A9", "Share from square feet", S.label); f("B9", "IF(AND(N(B7)>0,N(B8)>0),B7/B8,0)", share, S.pct)
  text("A10", "Share stated in your lease (optional, used instead)", S.label); input("B10", undefined, S.inputPct)
  text("A11", "Share used below", S.boldLabel); f("B11", "IF(N(B10)>0,B10,B9)", share, S.pct)

  text(`A${FIRST - 2}`, "Expenses for the year", S.section)
  ;["Expense", "Property total", "Not shared under your lease", "Amount shared", "Your share", "Your share on the statement", "Difference"].forEach((h, i) => text("ABCDEFG"[i] + (FIRST - 1), h, S.head))
  let sumB = 0, sumC = 0, sumD = 0, sumE = 0, sumF = 0
  EXPENSES.forEach((name, i) => {
    const r = FIRST + i, b = ex?.totals[i], c = ex?.excluded[i], st = ex?.statement[i]
    const d = (b ?? 0) - (c ?? 0), e = cents(d * share)
    text(`A${r}`, name, name ? S.text : S.input)
    num(`B${r}`, b, S.inputMoney); num(`C${r}`, c, S.inputMoney)
    f(`D${r}`, `N(B${r})-N(C${r})`, d, S.money); f(`E${r}`, `ROUND(D${r}*$B$11,2)`, e, S.money)
    num(`F${r}`, st, S.inputMoney); f(`G${r}`, `IF(N(F${r})=0,0,ROUND(F${r}-E${r},2))`, st ? cents(st - e) : 0, S.money)
    sumB += b ?? 0; sumC += c ?? 0; sumD += d; sumE += e; sumF += st ?? 0
  })
  const span = (c) => `SUM(${c}${FIRST}:${c}${LAST})`
  sumE = cents(sumE); sumF = cents(sumF)
  const diff = (st, mine) => (st ? cents(st - mine) : 0)
  text(`A${SUB}`, "Subtotal", S.boldLabel)
  ;[["B", sumB], ["C", sumC], ["D", sumD], ["E", sumE], ["F", sumF]].forEach(([c, v]) => f(c + SUB, span(c), v, S.boldMoney))
  f(`G${SUB}`, `IF(N(F${SUB})=0,0,ROUND(F${SUB}-E${SUB},2))`, diff(sumF, sumE), S.boldMoney)
  const pct = ex?.feePct ?? 0, feeD = cents(sumD * pct), feeE = cents(feeD * share), feeF = ex?.statementFee
  text(`A${FEE}`, "Management or admin fee (enter the % in column B)", S.text); num(`B${FEE}`, ex?.feePct, S.inputPct); text(`C${FEE}`, "", S.text)
  f(`D${FEE}`, `ROUND(D${SUB}*N(B${FEE}),2)`, feeD, S.money); f(`E${FEE}`, `ROUND(D${FEE}*$B$11,2)`, feeE, S.money)
  num(`F${FEE}`, feeF, S.inputMoney); f(`G${FEE}`, `IF(N(F${FEE})=0,0,ROUND(F${FEE}-E${FEE},2))`, feeF ? cents(feeF - feeE) : 0, S.money)
  const totE = cents(sumE + feeE), totF = cents(sumF + (feeF ?? 0))
  text(`A${TOTAL}`, "Total", S.boldLabel); text(`B${TOTAL}`, "", S.boldLabel); text(`C${TOTAL}`, "", S.boldLabel)
  f(`D${TOTAL}`, `D${SUB}+D${FEE}`, cents(sumD + feeD), S.boldMoney); f(`E${TOTAL}`, `E${SUB}+E${FEE}`, totE, S.boldMoney)
  f(`F${TOTAL}`, `F${SUB}+N(F${FEE})`, totF, S.boldMoney); f(`G${TOTAL}`, `IF(F${TOTAL}=0,0,ROUND(F${TOTAL}-E${TOTAL},2))`, diff(totF, totE), S.boldMoney)

  const paid = cents((ex?.monthly ?? 0) * (ex?.months ?? 0)), balance = cents(totE - paid)
  text(`A${PAY}`, "Payments and balance", S.section)
  text(`A${PAY + 1}`, "Monthly CAM estimate you paid", S.label); num(`B${PAY + 1}`, ex?.monthly, S.inputMoney)
  text(`A${PAY + 2}`, "Months paid", S.label); num(`B${PAY + 2}`, ex?.months, S.inputNum)
  text(`A${PAY + 3}`, "Total paid", S.label); f(`B${PAY + 3}`, `ROUND(N(B${PAY + 1})*N(B${PAY + 2}),2)`, paid, S.money)
  text(`A${PAY + 4}`, "Balance by this sheet (minus means a credit)", S.boldLabel); f(`B${PAY + 4}`, `ROUND(E${TOTAL}-B${PAY + 3},2)`, balance, S.boldMoney)
  text(`A${PAY + 5}`, "Balance on the statement", S.label); num(`B${PAY + 5}`, ex?.statementBalance, S.inputMoney)
  text(`A${PAY + 6}`, "Difference to ask about", S.boldLabel)
  f(`B${PAY + 6}`, `IF(ISNUMBER(B${PAY + 5}),ROUND(B${PAY + 5}-B${PAY + 4},2),0)`, ex ? cents(ex.statementBalance - balance) : 0, S.boldMoney)
  text(`A${PAY + 8}`, "A difference means the numbers do not match. It does not show who is right: your lease decides which costs are shared, how the share is set and whether a cap or gross-up applies.", S.note)
  text(`A${PAY + 9}`, "This sheet does not apply CAM caps, base years, expense stops or gross-ups.", S.note)
  text(`A${PAY + 10}`, FOOTER, S.note)

  const data = Object.keys(rows).map(Number).sort((a, b) => a - b).map((r) => `<row r="${r}"${r === FIRST - 1 ? ' ht="32" customHeight="1"' : ""}>${rows[r].map((c) => c[1]).join("")}</row>`).join("")
  const widths = [50, 30, 18, 16, 16, 18, 14]
  return {
    result: { totE, balance, difference: ex ? cents(ex.statementBalance - balance) : 0 },
    xml: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:G${PAY + 10}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"${ex ? "" : ' tabSelected="1"'}/></sheetViews><sheetFormatPr defaultRowHeight="16"/><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${data}</sheetData><pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="1"/></worksheet>`,
  }
}

const font = (b, sz, color, i) => `<font>${b ? "<b/>" : ""}${i ? "<i/>" : ""}<sz val="${sz}"/>${color ? `<color rgb="FF${color}"/>` : ""}<name val="Calibri"/></font>`
const fill = (c) => `<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`
const xf = (num, fontId, fillId, border, wrap) => `<xf numFmtId="${num}" fontId="${fontId}" fillId="${fillId}" borderId="${border}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"${wrap ? ' applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>' : "/>"}`
const side = (n) => `<${n} style="thin"><color rgb="FFBFC5D2"/></${n}>`
const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00;[Red]\\-&quot;$&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="0.00##%"/></numFmts><fonts count="5">${font(0, 11)}${font(1, 16, "1E3A8A")}${font(0, 9, "646464", 1)}${font(1, 11)}${font(1, 11, "FFFFFF")}</fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fill("FFF8DC")}${fill("1E3A8A")}${fill("EEF2FF")}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${["left", "right", "top", "bottom"].map(side).join("")}<diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="15">${[
  xf(0, 0, 0, 0), xf(0, 1, 0, 0), xf(0, 2, 0, 0), xf(0, 0, 0, 1), xf(0, 0, 2, 1), xf(164, 0, 2, 1), xf(165, 0, 2, 1), xf(164, 0, 0, 1),
  xf(165, 0, 0, 1), xf(0, 4, 3, 1, true), xf(0, 0, 0, 1), xf(164, 3, 4, 1), xf(0, 3, 4, 1), xf(3, 0, 2, 1), xf(0, 3, 0, 0),
].join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
const REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", PKG = "http://schemas.openxmlformats.org/package/2006"
const H = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n`
const blank = sheet(null), example = sheet(EXAMPLE)
const type = (p, t) => `<Override PartName="${p}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${t}+xml"/>`
fs.writeFileSync(path.join(OUT, `${NAME}.xlsx`), zip([
  ["[Content_Types].xml", `${H}<Types xmlns="${PKG}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${type("/xl/workbook.xml", "sheet.main")}${type("/xl/worksheets/sheet1.xml", "worksheet")}${type("/xl/worksheets/sheet2.xml", "worksheet")}${type("/xl/styles.xml", "styles")}</Types>`],
  ["_rels/.rels", `${H}<Relationships xmlns="${PKG}/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ["xl/workbook.xml", `${H}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${REL}"><sheets><sheet name="CAM reconciliation" sheetId="1" r:id="rId1"/><sheet name="Example" sheetId="2" r:id="rId2"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`],
  ["xl/_rels/workbook.xml.rels", `${H}<Relationships xmlns="${PKG}/relationships"><Relationship Id="rId1" Type="${REL}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${REL}/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="${REL}/styles" Target="styles.xml"/></Relationships>`],
  ["xl/worksheets/sheet1.xml", blank.xml], ["xl/worksheets/sheet2.xml", example.xml], ["xl/styles.xml", styles],
]))
console.log("example:", example.result)

// ───────────── printable PDF (US Letter, one page) ─────────────
const pdf = await PDFDocument.create()
pdf.setTitle("CAM Reconciliation Template"); pdf.setCreator("LeaseGuard"); pdf.setCreationDate(new Date("2026-12-21")); pdf.setModificationDate(new Date("2026-12-21"))
const page = pdf.addPage([612, 792])
const reg = await pdf.embedFont(StandardFonts.Helvetica), bold = await pdf.embedFont(StandardFonts.HelveticaBold)
const navy = rgb(0.118, 0.227, 0.541), ink = rgb(0.12, 0.14, 0.2), gray = rgb(0.4, 0.42, 0.48), line = rgb(0.75, 0.78, 0.83), tint = rgb(0.933, 0.949, 1)
const M = 40, W = 612 - M * 2
const t = (s, x, y, size = 9, font = reg, color = ink) => page.drawText(s, { x, y, size, font, color })
const rule = (x, y, w) => page.drawLine({ start: { x, y }, end: { x: x + w, y }, thickness: 0.6, color: line })
page.drawRectangle({ x: 0, y: 730, width: 612, height: 62, color: navy })
t("CAM RECONCILIATION TEMPLATE", M, 762, 18, bold, rgb(1, 1, 1))
t("Work out your share of the year's common area costs, then compare it with the landlord's statement.", M, 744, 9, reg, rgb(0.88, 0.91, 1))
let y = 708
const field = (label, x, w) => { t(label, x, y, 8.5, bold, gray); const lw = bold.widthOfTextAtSize(label, 8.5) + 5; rule(x + lw, y - 2, w - lw) }
const half = (W - 16) / 2
for (const [a, b] of [["Property", "Tenant and suite"], ["Period covered", "Statement date"], ["Your square feet", "Building square feet"], ["Your share % (yours / building)", "Share % in your lease"]]) {
  field(a, M, half); field(b, M + half + 16, half); y -= 21
}
y -= 2
const cols = [[ "Expense", 158 ], [ "Property total", 78 ], [ "Not shared", 68 ], [ "Your share", 74 ], [ "On statement", 78 ], [ "Difference", 76 ]]
const row = (cells, h, o = {}) => {
  let x = M
  cols.forEach(([, w], i) => {
    page.drawRectangle({ x, y: y - h, width: w, height: h, borderColor: line, borderWidth: 0.6, ...(o.fill ? { color: o.fill } : {}) })
    if (cells[i]) t(cells[i], x + 5, y - h / 2 - 3, 8.5, o.bold ? bold : reg, o.color || ink)
    x += w
  })
  y -= h
}
row(cols.map((c) => c[0]), 20, { fill: navy, color: rgb(1, 1, 1), bold: true })
for (const e of EXPENSES) row([e], 20)
row(["Subtotal"], 20, { fill: tint, bold: true }); row(["Management or admin fee ____ %"], 20); row(["Total"], 20, { fill: tint, bold: true })
y -= 20
for (const [a, b] of [["Monthly CAM estimate you paid", "Months paid"], ["Total paid (estimate x months)", "Your share total from the table"], ["Balance (share total - paid)", "Balance on the statement"]]) {
  field(a, M, half); field(b, M + half + 16, half); y -= 21
}
t("Before you pay or question it", M, y - 2, 10, bold, navy); y -= 17
for (const c of ["The share % and square feet match the lease", "Items the lease excludes are in the Not shared column", "The management fee % matches the lease, and is not counted twice", "Any CAM cap, base year or gross-up was checked separately (this sheet does not apply them)", "The date by which you must ask questions or request records is written down"]) {
  page.drawRectangle({ x: M, y: y - 1, width: 8, height: 8, borderColor: gray, borderWidth: 0.7 }); t(c, M + 14, y, 8.8); y -= 14
}
t(FOOTER, M, 24, 7.5, reg, gray)
if (y < 34) throw new Error("the PDF content runs into the footer: " + y)
fs.writeFileSync(path.join(OUT, `${NAME}.pdf`), await pdf.save())
console.log("PDF lowest line:", Math.round(y))
for (const e of ["xlsx", "pdf"]) console.log(`${NAME}.${e}`, (fs.statSync(path.join(OUT, `${NAME}.${e}`)).size / 1024).toFixed(1) + " KB")
