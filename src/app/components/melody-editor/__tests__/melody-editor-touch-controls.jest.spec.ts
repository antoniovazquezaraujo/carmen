/**
 * Barra de edición táctil de notas: cada botón reutiliza la operación
 * equivalente de rueda/teclado (valor ±1 grado, un paso del anillo de
 * duraciones, silencio nota<->`s`, Insert y Delete) sobre la nota
 * seleccionada, y la barra solo se muestra en móvil con puntero grueso.
 *
 * Se instancia el componente directamente con un `MelodyEditorService` real
 * (mock local de `@angular/core`, sin TestBed), igual que el resto de specs
 * de componente del proyecto. Los contratos de CSS/template se leen de disco,
 * como en `parts-wrap`.
 */
import * as fs from 'fs';
import * as path from 'path';
import type { ChangeDetectorRef, ElementRef } from '@angular/core';
import type { SongPlayer } from 'src/app/model/song.player';
import { NoteData } from 'src/app/model/note';
import { GenericGroup, MusicElement, SingleNote } from 'src/app/model/melody';
import { parseBlockNotesForEditor } from 'src/app/model/mr/notes.parser';
import { MelodyEditorService } from 'src/app/services/melody-editor.service';
import { MelodyEditorComponent } from '../melody-editor.component';

jest.mock('@angular/core', () => {
    const sharedMock = jest.requireActual<Record<string, unknown>>('src/__mocks__/angular-core');

    class EventEmitter<T> {
        private readonly listeners: Array<(value: T) => void> = [];

        subscribe(listener: (value: T) => void): { unsubscribe: () => void } {
            this.listeners.push(listener);
            return {
                unsubscribe: () => {
                    const index = this.listeners.indexOf(listener);
                    if (index >= 0) {
                        this.listeners.splice(index, 1);
                    }
                }
            };
        }

        emit(value: T): void {
            for (const listener of [...this.listeners]) {
                listener(value);
            }
        }
    }

    const propertyDecorator = (): PropertyDecorator => () => undefined;

    return {
        ...sharedMock,
        ChangeDetectionStrategy: { OnPush: 0 },
        EventEmitter,
        Component: () => (target: unknown) => target,
        Input: propertyDecorator,
        Output: propertyDecorator,
        ViewChild: propertyDecorator,
        ViewChildren: propertyDecorator,
        HostListener: () => () => undefined
    };
});

const read = (relative: string): string => fs.readFileSync(path.resolve(__dirname, relative), 'utf8');

describe('MelodyEditorComponent · barra de edición táctil', () => {
    let component: MelodyEditorComponent;
    let service: MelodyEditorService;
    let emitted: string[];

    beforeEach(() => {
        service = new MelodyEditorService();
        const cdr = { markForCheck: jest.fn(), detectChanges: jest.fn() } as unknown as ChangeDetectorRef;
        component = new MelodyEditorComponent(service, cdr, {} as ElementRef, {} as SongPlayer);
        // El componente sincroniza `elements` en ngAfterViewInit; aquí
        // replicamos esa suscripción y la de selección.
        service.elements$.subscribe(elements => {
            component.elements = elements;
            refreshVisual();
            if (component.selectedId) {
                const visual = component.visualElements.find(ve => ve.id === component.selectedId);
                component.focusedElement = visual ? visual.originalElement : null;
            }
        });
        service.selectedElementId$.subscribe(id => {
            component.selectedId = id;
            const visual = component.visualElements.find(ve => ve.id === id);
            component.focusedElement = visual ? visual.originalElement : null;
        });
        emitted = [];
        component.notesChange.subscribe((value: string) => emitted.push(value));
    });

    const refreshVisual = (): void => {
        const flatten = (elements: MusicElement[]): MelodyEditorComponent['visualElements'] =>
            elements.flatMap(element => {
                if (element.type === 'group') {
                    const group = element as GenericGroup;
                    return [
                        { id: `${group.id}_start`, type: 'group-start' as const, originalElement: group },
                        ...flatten(group.children || []),
                        { id: `${group.id}_end`, type: 'group-end' as const, originalElement: group }
                    ];
                }
                return [{ id: element.id, type: element.type, originalElement: element }];
            });
        component.visualElements = flatten(component.elements);
    };

    const loadAndSelect = (notes: string, index = 0): SingleNote => {
        service.loadFromNoteData(parseBlockNotesForEditor(notes).noteData);
        refreshVisual();
        const notesOnly = component.visualElements.filter(ve => ve.type === 'note' || ve.type === 'rest');
        const target = notesOnly[index];
        service.selectNote(target.id);
        return target.originalElement as SingleNote;
    };

    const lastEmitted = (): string => emitted[emitted.length - 1];

    it('valor +/− mueve un grado, como la rueda y las flechas', () => {
        loadAndSelect('4n:2 0');
        expect(component.selectedNoteValueText).toBe('2');
        expect(component.selectedNoteDurationText).toBe('4n');

        component.touchChangeValue(1);
        expect(lastEmitted()).toBe('4n:3 0');
        expect(component.selectedNoteValueText).toBe('3');

        component.touchChangeValue(-1);
        component.touchChangeValue(-1);
        expect(lastEmitted()).toBe('4n:1 0');
        expect(component.selectedNoteValueText).toBe('1');
    });

    it('duración +/− recorre el anillo, incluido el estado heredado', () => {
        loadAndSelect('2');
        expect(component.selectedNoteDurationText).toBe('inherited');

        component.touchChangeDuration(1); // heredada + largo → 8t
        expect(lastEmitted()).toBe('8t:2');
        expect(component.selectedNoteDurationText).toBe('8t');

        component.touchChangeDuration(1); // 8t → 4t
        expect(lastEmitted()).toBe('4t:2');

        component.touchChangeDuration(-1); // 4t → 8t
        component.touchChangeDuration(-1); // 8t → heredada
        expect(lastEmitted()).toBe('2');
        expect(component.selectedNoteDurationText).toBe('inherited');
    });

    it('silencio alterna nota y `s`, como Espacio', () => {
        loadAndSelect('4n:2');
        expect(component.selectedNoteIsRest).toBe(false);

        component.touchToggleSilence();
        expect(lastEmitted()).toBe('4n:s');
        expect(component.selectedNoteIsRest).toBe(true);
        expect(component.selectedNoteValueText).toBe('s');

        component.touchToggleSilence();
        expect(lastEmitted()).toBe('4n:0');
        expect(component.selectedNoteIsRest).toBe(false);
    });

    it('insertar crea una nota tras la seleccionada y la selecciona, como Insert', () => {
        const selected = loadAndSelect('4n:2 0');

        component.touchInsertNote();

        // Valor 1 con la duración por defecto del editor (4n).
        expect(lastEmitted()).toBe('4n:2 4n:1 0');
        expect(service.selectedElementId).not.toBe(selected.id);
        expect(component.selectedNoteValueText).toBe('1');
    });

    it('borrar quita la nota y selecciona la anterior, como Delete', () => {
        loadAndSelect('0 2 4', 1);

        component.touchDeleteNote();

        expect(lastEmitted()).toBe('0 4');
        expect(component.selectedNoteValueText).toBe('0');
    });

    it('insertar y borrar funcionan dentro de un grupo `(...)`', () => {
        loadAndSelect('4n:( 0 2 ) 5', 0);

        component.touchInsertNote();
        expect(lastEmitted()).toBe('4n:( 0 4n:1 2 ) 5');

        // La insertada queda seleccionada; borrarla restaura el grupo.
        component.touchDeleteNote();
        expect(lastEmitted()).toBe('4n:( 0 2 ) 5');
    });

    it('una referencia $variable no se edita en valor ni silencio', () => {
        loadAndSelect('8t:$motif 0');
        expect(component.selectedNoteIsVariable).toBe(true);
        expect(component.selectedNoteValueText).toBe('$motif');

        component.touchChangeValue(1);
        component.touchToggleSilence();

        expect(emitted).toEqual([]);
        expect(component.selectedNoteValueText).toBe('$motif');
    });

    it('cerrar la barra deselecciona la nota', () => {
        loadAndSelect('4n:2');
        expect(component.selectedSingleNote).not.toBeNull();

        component.closeTouchControls();

        expect(service.selectedElementId).toBeNull();
        expect(component.selectedSingleNote).toBeNull();
    });

    it('sin nota seleccionada no hay objetivo para la barra', () => {
        service.loadFromNoteData([new NoteData({ type: 'note', note: 1 })]);
        refreshVisual();

        expect(component.selectedSingleNote).toBeNull();
        component.touchChangeValue(1);
        component.touchChangeDuration(1);
        component.touchToggleSilence();
        expect(emitted).toEqual([]);
    });

    it('contrato: la barra solo aparece en móvil con puntero grueso y botones de 44px', () => {
        const scss = read('../melody-editor.component.scss');
        const html = read('../melody-editor.component.html');
        const noteTs = read('../../melody-note/melody-note.component.ts');

        // Oculta por defecto (escritorio) y visible solo en el contexto táctil.
        expect(scss).toMatch(/\.note-touch-controls\s*\{\s*display:\s*none;/);
        const mobile = scss.split('@media (max-width: 768px) and (pointer: coarse)')[1] ?? '';
        expect(mobile).toContain('.note-touch-controls');
        // Dos filas en rejilla (steppers + acciones), sin tercera fila.
        expect(mobile).toMatch(/\.note-touch-controls\s*\{[^}]*display:\s*grid;/);
        expect(mobile).toMatch(/\.touch-control-actions\s*\{[^}]*grid-column:\s*1 \/ -1;/);
        // 44px de alto; 40px de ancho en los steppers para caber a 360px.
        expect(mobile).toContain('min-width: 40px');
        expect(mobile).toContain('min-height: 44px');
        // Sin etiquetas visibles: duración a la izquierda y valor a la
        // derecha, ambos steppers con −/+ y la duración heredada en
        // blanco (solo el aria-label/title dice «inherited»).
        expect(html).not.toContain('touch-control-label');
        expect(html).not.toContain('↓');
        expect(html).not.toContain('↑');
        expect(html).not.toContain('inh.');
        expect(html.indexOf('aria-label="Duration"'))
            .toBeLessThan(html.indexOf('aria-label="Value"'));
        expect(html).toContain("selectedNoteDurationText === 'inherited' ? ''");
        // El botón de añadir nota también crece en táctil.
        expect(mobile).toMatch(/\.note-item\.add-note\s*\{[^}]*height:\s*44px;/);

        // Cada botón del template invoca su operación con aria-label claro.
        for (const handler of [
            'touchChangeValue(-1)', 'touchChangeValue(1)',
            'touchChangeDuration(-1)', 'touchChangeDuration(1)',
            'touchToggleSilence()', 'touchInsertNote()',
            'touchDeleteNote()', 'closeTouchControls()'
        ]) {
            expect(html).toContain(handler);
        }
        for (const label of [
            'Decrease note value', 'Increase note value',
            'Shorter duration', 'Longer duration',
            'Insert note after selected', 'Delete selected note',
            'Close note controls'
        ]) {
            expect(html).toContain(label);
        }

        // El clic en la barra no debe deseleccionar la nota al burbujear
        // hasta el editor (tras Delete la barra se recrea en pleno clic).
        const componentTs = read('../melody-editor.component.ts');
        expect(componentTs).toContain('.note-touch-controls, .add-note');

        // La nota crece a 44px de alto en el mismo contexto táctil.
        const noteMobile = noteTs.split('@media (max-width: 768px) and (pointer: coarse)')[1] ?? '';
        expect(noteMobile).toMatch(/\.note-item\s*\{[^}]*height:\s*44px;/);
        expect(noteMobile).toContain('min-width: 44px');
    });
});
