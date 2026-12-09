export type CsvCell = string | number | boolean | null | undefined;

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

/**
 * Sanitizes a CSV cell against spreadsheet formula injection (CSV Injection)
 * and escapes quotes, commas, and line breaks according to RFC 4180.
 */
export function sanitizeAndEscapeCsvCell(value: CsvCell): string {
  if (value === null || value === undefined) {
    return '';
  }

  let str = String(value);

  // Prevent spreadsheet formula injection while preserving plain numeric negatives
  if (FORMULA_PREFIX_RE.test(str)) {
    const isPlainNegativeNumber = /^-\d+(\.\d+)?$/.test(str);
    if (!isPlainNegativeNumber) {
      str = `'${str}`;
    }
  }

  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }

  return str;
}

/**
 * Builds a UTF-8 CSV string (with optional BOM for Excel compatibility).
 */
export function buildCsvContent(
  headers: string[],
  rows: CsvCell[][],
  includeBom = true
): string {
  if (!headers.length || !rows.length) {
    throw new Error('No exportable data available.');
  }

  const headerLine = headers.map((h) => sanitizeAndEscapeCsvCell(h)).join(',');
  const dataLines = rows.map((row) =>
    headers.map((_, idx) => sanitizeAndEscapeCsvCell(row[idx])).join(',')
  );

  const csvBody = [headerLine, ...dataLines].join('\r\n');
  return includeBom ? `\uFEFF${csvBody}` : csvBody;
}

export interface CsvExportResult {
  ok: boolean;
  error?: string;
}

/**
 * Exports rows and headers as a downloadable UTF-8 CSV file with BOM.
 */
export function exportToCsv(
  filename: string,
  headers: string[],
  rows: CsvCell[][]
): CsvExportResult {
  if (!headers.length || !rows.length) {
    return { ok: false, error: 'There is no data to export yet.' };
  }

  try {
    const csvContent = buildCsvContent(headers, rows, true);
    const safeFilename = filename.endsWith('.csv') ? filename : `${filename}.csv`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', safeFilename);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to generate CSV file.',
    };
  }
}
