// Fails the build when the app's inline scripts do not parse, or when a page's
// own <body> has been swallowed by the receipt template (both shipped in 1.0.12).
const fs = require('fs'), vm = require('vm');
for (const f of ['renderer/index.html', 'phone/index.html']) {
  const html = fs.readFileSync(f, 'utf8');
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length) throw new Error(f + ': no inline script found');
  blocks.forEach((m, i) => new vm.Script(m[1], { filename: `${f}#script${i}` }));
  if (!blocks.some(m => m[1].includes('buildReceiptHTML(sale)}'))) throw new Error(f + ': receipt code is outside the script');
  console.log('ok', f);
}
