/**
 * Count words in a string.
 */
export function wordCount(text) {
  if (!text?.trim()) return 0
  return text.trim().split(/\s+/).filter(Boolean).length
}

/**
 * Download content as a plain text file.
 */
export function downloadTxt(content, filename = 'cover-letter.txt') {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/**
 * Download content as a styled PDF using the browser's print dialog.
 * Opens a new window with formatted HTML and triggers print-to-PDF.
 */
export function downloadPdf(content, styleLabel) {
  const paragraphs = content
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => `<p>${line}</p>`)
    .join('\n')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Cover Letter — ${styleLabel} Style</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Georgia&family=Inter:wght@400;500&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Georgia', serif;
      font-size: 11.5pt;
      line-height: 1.8;
      color: #1a1a1a;
      background: white;
      padding: 1.1in 1in 1in 1in;
      max-width: 8.5in;
      margin: 0 auto;
    }
    .header {
      font-family: 'Inter', sans-serif;
      font-size: 9pt;
      color: #888;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 10px;
      margin-bottom: 28px;
    }
    p {
      margin-bottom: 14px;
    }
    p:last-child { margin-bottom: 0; }
    @media print {
      body { padding: 0; }
      .header { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">CoverCraft AI — ${styleLabel} Style</div>
  ${paragraphs}
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 300);
    };
  <\/script>
</body>
</html>`

  const win = window.open('', '_blank')
  if (!win) {
    alert('Pop-up blocked. Please allow pop-ups for this site to download PDFs.')
    return
  }
  win.document.write(html)
  win.document.close()
}
