const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', '.next');

function findHtmlFiles(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      files.push(...findHtmlFiles(fullPath));
    } else if (item.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
const htmlFiles = findHtmlFiles(outDir);

htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  if (!content.includes('dashboard-console-capture.js')) {
    content = content.replace('</head>', scriptTag + '</head>');
    fs.writeFileSync(file, content, 'utf-8');
    console.log('Injected console capture script into:', file);
  }
});

console.log(`Processed ${htmlFiles.length} HTML files.`);