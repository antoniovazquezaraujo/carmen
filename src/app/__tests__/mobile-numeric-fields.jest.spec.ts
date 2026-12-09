/**
 * Campos numéricos en móvil táctil: 44px de alto y fuente de 16px dentro de
 * la media query (max-width: 768px) and (pointer: coarse), sin steppers
 * nuevos y sin tocar escritorio. `inputmode="numeric"` solo en enteros sin
 * signo: en iOS ese teclado no ofrece tecla de menos, así que los campos
 * con signo conservan el teclado que pide type="number".
 *
 * Contratos leídos de disco, como en `parts-wrap`.
 */
import * as fs from 'fs';
import * as path from 'path';

const read = (relative: string): string => fs.readFileSync(path.resolve(__dirname, relative), 'utf8');
const styles = read('../../theme.css');
const stripComments = (source: string): string => source.replace(/\/\*[\s\S]*?\*\//g, '');

/** Bloque `@media (max-width: 768px) and (pointer: coarse)` de campos numéricos. */
function touchNumericBlock(): string {
    const clean = stripComments(styles);
    const start = clean.lastIndexOf('@media (max-width: 768px) and (pointer: coarse)');
    return start >= 0 ? clean.slice(start) : '';
}

/** Todos los <input type="number" ...> de un template, como texto. */
function numericInputs(html: string): string[] {
    return html.match(/<input[^>]*type="number"[^>]*>/g) ?? [];
}

const templates = {
    song: read('../components/song-editor/song-editor.component.html'),
    block: read('../components/block/block.component.html'),
    preset: read('../components/preset-editor/preset-editor.component.html'),
    procedure: read('../components/procedure-editor/procedure-editor.component.html'),
    variable: read('../components/variable-declaration/variable-declaration.component.html')
};

describe('Campos numéricos móviles · contratos de UI', () => {
    it('la regla táctil da 44px de alto y fuente de 16px a todo input numérico', () => {
        const block = touchNumericBlock();
        expect(block).toContain('html body input[type="number"]');
        expect(block).toContain('height: 44px !important');
        expect(block).toContain('min-height: 44px !important');
        expect(block).toContain('font-size: 16px !important');
        expect(block).toContain('min-width: 48px !important');
    });

    it('las filas densas de presets/procedures conservan suelo tocable y techo para -999', () => {
        const block = touchNumericBlock();
        expect(block).toContain('html body .commands-row .command input[type="number"].number-input');
        expect(block).toContain('html body .operations-row .operation-item input[type="number"].number-input');
        expect(block).toContain('max-width: 76px !important');
    });

    it('las repeticiones de bloque conservan 48x44 y solo suben la fuente', () => {
        const block = touchNumericBlock();
        expect(block).toContain('input#repeatingTimes.repetitions-input');
        expect(block).toContain('width: 48px !important');
    });

    it('inputmode numeric solo en enteros sin signo (7 de 12 campos)', () => {
        const all = Object.values(templates).flatMap(numericInputs);
        expect(all).toHaveLength(12);
        const withInputMode = all.filter(tag => tag.includes('inputmode="numeric"'));
        expect(withInputMode).toHaveLength(7);
        // Ningún campo con signo (min negativo) pide el teclado sin menos.
        for (const tag of withInputMode) {
            expect(tag).not.toContain('min="-');
            expect(tag).not.toContain('[min]="-');
        }
    });

    it('los campos con signo no llevan inputmode y las variables no fuerzan ancho inline', () => {
        const signed = [
            ...numericInputs(templates.preset).filter(tag => tag.includes('min="-999"')),
            ...numericInputs(templates.variable)
        ];
        expect(signed.length).toBeGreaterThan(0);
        for (const tag of signed) {
            expect(tag).not.toContain('inputmode');
        }
        expect(templates.variable).not.toContain('width:45px');
    });
});
