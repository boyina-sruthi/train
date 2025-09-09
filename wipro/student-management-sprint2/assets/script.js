// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Download timetable as CSV
  const btn = document.getElementById('downloadBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const table = document.getElementById('timetable');
      if (!table) return;
      let csv = [];
      for (const row of table.querySelectorAll('tr')) {
        const cols = [...row.querySelectorAll('th,td')].map(c => '"' + c.innerText.replaceAll('"','""') + '"');
        csv.push(cols.join(','));
      }
      const blob = new Blob([csv.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'timetable.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
});
