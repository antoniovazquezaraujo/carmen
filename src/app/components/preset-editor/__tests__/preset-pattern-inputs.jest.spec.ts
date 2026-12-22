import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const HTML = readFileSync(
  join(__dirname, '..', 'preset-editor.component.html'),
  'utf8'
);
const SCSS = readFileSync(
  join(__dirname, '..', 'preset-editor.component.scss'),
  'utf8'
);

describe('preset editor pattern inputs', () => {
  it('keeps OCTAVE_PATTERN as a text input with a readable width', () => {
    expect(HTML).toContain('class="command-value octave-pattern-input"');
    expect(HTML).toContain('placeholder="1 0 -1 2"');

    const patternStyles = SCSS.slice(SCSS.indexOf('.octave-pattern-input'));
    expect(patternStyles).toContain('width: 140px');
    expect(patternStyles).toContain('text-align: left');
  });

  it('applies the same readable width to the other text patterns', () => {
    expect(HTML).toContain('class="command-value intensity-pattern-input"');
    expect(HTML).toContain('class="command-value intensity-ramp-input"');

    const patternStyles = SCSS.slice(SCSS.indexOf('.octave-pattern-input'));
    expect(patternStyles).toContain('.intensity-pattern-input');
    expect(patternStyles).toContain('.intensity-ramp-input');
  });
});
