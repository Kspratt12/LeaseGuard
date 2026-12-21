/** The downloadable CAM reconciliation template: files, numbers and links agree with the page. */
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const read = (p: string) => fs.readFileSync(path.join(root, p));
const page = read("src/app/resources/cam-reconciliation-template/page.tsx").toString();

/** Reads one file out of the .xlsx (a zip with no data descriptors, as our script writes it). */
function part(name: string): string {
  const zip = read("public/downloads/cam-reconciliation-template.xlsx");
  for (let at = 0; zip.readUInt32LE(at) === 0x04034b50; ) {
    const size = zip.readUInt32LE(at + 18), n = zip.readUInt16LE(at + 26), start = at + 30 + n + zip.readUInt16LE(at + 28);
    if (zip.toString("utf8", at + 30, at + 30 + n) === name) return zlib.inflateRawSync(zip.subarray(start, start + size)).toString();
    at = start + size;
  }
  throw new Error(name + " not found");
}
const value = (xml: string, ref: string) => Number(new RegExp(`<c r="${ref}"[^>]*>(?:<f>[^<]*</f>)?<v>([^<]*)</v>`).exec(xml)?.[1]);

assert.ok(read("public/downloads/cam-reconciliation-template.pdf").toString("latin1", 0, 5) === "%PDF-");
for (const m of page.matchAll(/(?:href|src)[:=] ?"(\/(?:downloads|templates)\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, "public", m[1])), m[1]);

const example = part("xl/worksheets/sheet2.xml");
assert.strictEqual(value(example, "E30"), 17825.6);
assert.strictEqual(value(example, "F30"), 18137.6);
assert.strictEqual(value(example, "B36"), 425.6);
assert.strictEqual(value(example, "B38"), 312);
for (const shown of ["$17,825.60", "$18,137.60", "$425.60", "$737.60", "$312"]) assert.ok(page.includes(shown), shown);

// The table on the page adds up to its own totals.
const rows = [...page.matchAll(/^ {2}\["[^"]+", "([^"]+)", "([^"]+)", "([^"]+)", "([^"]+)"\],$/gm)].map((m) => m.slice(1).map((v) => Number(v.replace(/[$,]/g, ""))));
assert.strictEqual(rows.length, 11);
const sum = (i: number) => Math.round(rows.reduce((t, r) => t + r[i], 0) * 100) / 100;
assert.deepStrictEqual([sum(1), sum(2), sum(3)], [17825.6, 18137.6, 312]);

// The blank tab has no leftover example numbers.
const blank = part("xl/worksheets/sheet1.xml");
assert.strictEqual(value(blank, "E30"), 0);
assert.ok(!blank.includes("fictional"));

assert.ok(read("src/app/sitemap.ts").toString().includes('"/resources/cam-reconciliation-template"'));
console.log("cam-template: all checks passed");
