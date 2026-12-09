import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOTS = ['src/app', 'packages/core/src'];
const EXCLUDED_PARTS = new Set(['__tests__', '__mocks__']);

function sourceFiles(directory: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!EXCLUDED_PARTS.has(entry.name)) {
        files.push(...sourceFiles(path));
      }
      continue;
    }
    if (entry.isFile() && entry.name.endsWith('.ts') && !entry.name.endsWith('.jest.spec.ts')) {
      files.push(path);
    }
  }
  return files;
}

describe('console hygiene', () => {
  it('does not ship console.log/debug/info in app or core sources', () => {
    const offenders: string[] = [];

    for (const root of ROOTS) {
      for (const file of sourceFiles(root)) {
        const lines = readFileSync(file, 'utf8').split('\n');
        lines.forEach((line, index) => {
          if (/console\.(log|debug|info)\s*\(/.test(line)) {
            offenders.push(`${relative('.', file)}:${index + 1}`);
          }
        });
      }
    }

    expect(offenders).toEqual([]);
  });
});
