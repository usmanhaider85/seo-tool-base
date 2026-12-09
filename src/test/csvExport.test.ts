import { describe, expect, it } from 'vitest';
import { buildCsvContent, exportToCsv, sanitizeAndEscapeCsvCell } from '../utils/csvExport';

describe('CSV Export Utility', () => {
  it('escapes commas, double quotes, and newlines properly', () => {
    expect(sanitizeAndEscapeCsvCell('Hello, "World"')).toBe('"Hello, ""World"""');
    expect(sanitizeAndEscapeCsvCell('Line 1\nLine 2')).toBe('"Line 1\nLine 2"');
  });

  it('prevents spreadsheet formula injection while keeping negative numbers', () => {
    expect(sanitizeAndEscapeCsvCell('=CMD()')).toBe("'=CMD()");
    expect(sanitizeAndEscapeCsvCell('+SUM(A1:A2)')).toBe("'+SUM(A1:A2)");
    expect(sanitizeAndEscapeCsvCell('@IMPORTXML()')).toBe("'@IMPORTXML()");
    expect(sanitizeAndEscapeCsvCell('-12.5')).toBe('-12.5');
    expect(sanitizeAndEscapeCsvCell('-cmd|calc')).toBe("'-cmd|calc");
  });

  it('includes UTF-8 BOM and handles empty values', () => {
    const csv = buildCsvContent(['Col A', 'Col B'], [['val', null]]);
    expect(csv.startsWith('\uFEFFCol A,Col B\r\nval,')).toBe(true);
  });

  it('returns an error when there is no exportable data', () => {
    const res = exportToCsv('empty.csv', ['A'], []);
    expect(res.ok).toBe(false);
    expect(res.error).toBeDefined();
  });
});
