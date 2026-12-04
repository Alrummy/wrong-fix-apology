const fs = require('node:fs');
const path = require('node:path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke is an overconfident fix that blames an innocent healthy system.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'I have great news and terrible news: the bug is fixed. The terrible news is it was never the bug - I confidently repaired three healthy systems and framed the innocent one.\n');
