// Writes a hash of the shipped files into sw.js. A changed hash makes installed apps update.
const { createHash } = require('node:crypto');
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const swPath = join(root, 'sw.js');
const versionLine = /const VERSION = '[^']*';/;
// Git may check text files out with either line ending, which must not change the version
const read = path => readFileSync(path, 'latin1').replace(/\r\n/g, '\n');

const sw = readFileSync(swPath, 'utf8');
if (!versionLine.test(sw)) throw new Error('No VERSION line in sw.js');
const list = sw.match(/const FILES = \[([^\]]*)\]/)[1];
const files = [...list.matchAll(/'([^']+)'/g)].map(m => m[1] === './' ? 'index.html' : m[1]);

const hash = createHash('sha256').update(read(swPath).replace(versionLine, ''));
for (const file of files) hash.update(`\0${file}\0`).update(read(join(root, file)));
const version = hash.digest('hex').slice(0, 10);

writeFileSync(swPath, sw.replace(versionLine, `const VERSION = '${version}';`));
console.log(`sw.js: version ${version}, ${files.length} files`);
