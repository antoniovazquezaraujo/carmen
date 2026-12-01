import { ChangeDetectorRef } from '@angular/core';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { OperationType } from 'src/app/model/operation';
import { VariableContext } from 'src/app/model/variable.context';
import { ProcedureEditorComponent } from '../procedure-editor.component';

const TEMPLATE = readFileSync(
  join(__dirname, '..', 'procedure-editor.component.html'),
  'utf8'
);

describe('procedure editor tritone operations', () => {
  it('shows the variable control only for variable operations', () => {
    expect(TEMPLATE).toContain('@if (showsVariable(operation.type)) {');
  });

  it('renders a keep-position input for ADD/REMOVE TRITONE', () => {
    expect(TEMPLATE).toContain(
      "operation.type === 'ADD_TRITONE' || operation.type === 'REMOVE_TRITONE'"
    );
    expect(TEMPLATE).toContain('[(ngModel)]="operation.keepPosition"');
    expect(TEMPLATE).toContain('aria-label="Keep position"');
  });

  it('renders a neutral SPAN select for ADD/REMOVE TRITONE', () => {
    expect(TEMPLATE).toContain('[(ngModel)]="operation.span"');
    expect(TEMPLATE).toContain('aria-label="SPAN"');
    expect(TEMPLATE).toContain('SPAN 2');
    expect(TEMPLATE).toContain('SPAN 3 LEFT');
    expect(TEMPLATE).toContain('SPAN 3 RIGHT');
    expect(TEMPLATE).toContain('SPAN 4');
    expect(TEMPLATE).not.toContain('→ GREEN');
    expect(TEMPLATE).not.toContain('→ PINK');
  });

  it('renders type-aware value controls for ASSIGN', () => {
    expect(TEMPLATE).toContain('variablesForOperation(operation)');
    expect(TEMPLATE).toContain("isVariableOfType(operation.variableName, 'scale')");
    expect(TEMPLATE).toContain("isVariableOfType(operation.variableName, 'playmode')");
    expect(TEMPLATE).toContain("isVariableOfType(operation.variableName, 'string')");
    expect(TEMPLATE).toContain("isVariableOfType(operation.variableName, 'number')");
    expect(TEMPLATE).toContain('aria-label="String value"');
  });

  it('offers numeric, scale and playmode variables to VARY', () => {
    const previous = VariableContext.snapshot();
    const cdr = { detectChanges: jest.fn() } as unknown as ChangeDetectorRef;

    try {
      VariableContext.context.clear();
      VariableContext.context.set('oct', 2);
      VariableContext.context.set('scale', 'BLUE');
      VariableContext.context.set('mode', 'CHORD');
      VariableContext.context.set('text', 'hello');

      const component = new ProcedureEditorComponent(cdr);
      component.ngOnInit();

      const names = component.variablesForOperation({
        type: OperationType.VARY,
        variableName: 'oct',
        value: 1
      }).map(variable => variable.value);

      expect(names).toEqual(['oct', 'scale', 'mode']);
      component.ngOnDestroy();
    } finally {
      VariableContext.restore(previous);
    }
  });

  it('renders the invert hint', () => {
    expect(TEMPLATE).toContain("operation.type === 'INVERT_TRITONE'");
    expect(TEMPLATE).toContain('KEY + 6');
  });
});
