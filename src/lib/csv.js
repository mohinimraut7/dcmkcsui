const cell = (value) => {
  const text = String(value ?? '');
  // A leading = + - @ would run as a formula in Excel.
  return `"${(/^[=+\-@]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
};

export function downloadCsv(name, rows) {
  const body = `\uFEFF${rows.map((row) => row.map(cell).join(',')).join('\r\n')}`;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([body], { type: 'text/csv;charset=utf-8' }));
  link.download = `${name}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
