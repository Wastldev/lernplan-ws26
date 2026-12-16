import fs from 'node:fs';
import path from 'node:path';

const pkgPath = path.resolve(process.cwd(), 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));

const mode = process.argv[2] || 'minor';
const parts = String(pkg.version || '1.0.0')
  .split('.')
  .map((n) => Number.parseInt(n, 10) || 0);

while (parts.length < 3) parts.push(0);

if (mode === 'major') {
  parts[0] += 1;
  parts[1] = 0;
  parts[2] = 0;
} else if (mode === 'patch') {
  parts[2] += 1;
} else {
  // Default: minor bump (2.0.0 -> 2.1.0 -> 2.2.0)
  parts[1] += 1;
  parts[2] = 0;
}

const nextVersion = parts.join('.');
pkg.version = nextVersion;

fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf-8');
console.log(`Version updated: v${parts[0]}.${parts[1]}${parts[2] > 0 ? `.${parts[2]}` : ''} (${nextVersion})`);
