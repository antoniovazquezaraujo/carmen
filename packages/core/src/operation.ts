import type {
    TritoneCountScaleName,
    TritoneCountSearch,
    TritoneInversion
} from './tritone-count';
import { VariableContext } from './variable.context';
import { getPlayModeNames } from './play.mode';
import { Scale, ScaleTypes } from './scale';

export enum OperationType {
    VARY = 'VARY',
    ASSIGN = 'ASSIGN',
    MODULATE = 'MODULATE',
    ADD_TRITONE = 'ADD_TRITONE',
    REMOVE_TRITONE = 'REMOVE_TRITONE',
    INVERT_TRITONE = 'INVERT_TRITONE'
}

/** Minimal player surface needed by procedure operations. */
export interface OperationPlayer {
    scale: ScaleTypes;
    tonality: number;
    selectScale(scale: ScaleTypes): void;
    modulate(target: ScaleTypes, fromOrdinal: number, toOrdinal: number): void;
    addTritone(
        keepPosition: number,
        targetScale?: TritoneCountScaleName | null
    ): TritoneCountSearch;
    removeTritone(
        keepPosition: number,
        targetScale?: TritoneCountScaleName | null
    ): TritoneCountSearch;
    invertTritone(): TritoneInversion;
}

export abstract class BaseOperation {
    variableName: string;
    value: string | number;

    constructor(variableName: string, value: string | number) {
        this.variableName = variableName;
        this.value = value;
    }

    abstract execute(player?: OperationPlayer): void;
}

export class VaryOperation extends BaseOperation {
    constructor(variableName: string, value: number | string) {
        const step = typeof value === 'number' ? value : 1;
        super(variableName, step);
    }
    
    execute(_player?: OperationPlayer): void {
        const currentValue = VariableContext.getValue(this.variableName);
        const playModeNames = getPlayModeNames();
        const scaleNames = Scale.getScaleNames();
        const step = typeof this.value === 'number' ? this.value : 1;

        if (currentValue === undefined) {
            console.warn(`   Variable ${this.variableName} is undefined. Aborting execute.`);
            return;
        }

        let newValue: string | number | undefined;

        if (typeof currentValue === 'string') {
            if (playModeNames.includes(currentValue)) {
                const currentIndex = playModeNames.indexOf(currentValue);
                const nextIndex = (currentIndex + step) % playModeNames.length;
                newValue = playModeNames[(nextIndex + playModeNames.length) % playModeNames.length];
            } else if (scaleNames.includes(currentValue)) {
                const currentIndex = scaleNames.indexOf(currentValue);
                const nextIndex = (currentIndex + step) % scaleNames.length;
                newValue = scaleNames[(nextIndex + scaleNames.length) % scaleNames.length];
            } else {
                console.warn(`   Cannot vary variable ${this.variableName}: String value '${currentValue}' is not recognized. Aborting execute.`);
                return;
            }
        } else if (typeof currentValue === 'number') {
            newValue = currentValue + step;
        } else {
            console.warn(`   Cannot vary variable ${this.variableName}: Unexpected value type '${typeof currentValue}'. Aborting execute.`);
            return;
        }

        if (newValue !== undefined) {
            VariableContext.setValue(this.variableName, newValue);
        } else {
        }
    }
}

export class AssignOperation extends BaseOperation {
    execute(_player?: OperationPlayer): void {
        VariableContext.setValue(this.variableName, this.value);
    }
}

export class ModulateOperation extends BaseOperation {
    readonly targetScale: ScaleTypes;
    readonly fromOrdinal: number;
    readonly toOrdinal: number;

    constructor(targetScale: ScaleTypes, fromOrdinal: number, toOrdinal: number) {
        super('', 0);
        this.targetScale = targetScale;
        this.fromOrdinal = fromOrdinal;
        this.toOrdinal = toOrdinal;
    }

    execute(player?: OperationPlayer): void {
        if (!player) {
            console.warn('[MODULATE] no player available; operation skipped.');
            return;
        }
        player.modulate(this.targetScale, this.fromOrdinal, this.toOrdinal);
    }
}

function warnTritoneNoEffect(command: string, result: TritoneCountSearch): void {
    if (
        result.reason === 'NO_TARGET_COUNT' &&
        result.source === 'WHITE' &&
        result.delta < 0
    ) {
        console.warn(
            `[${command}] no effect: WHITE has one tritone; use COLLAPSE to reach a view without tritones.`
        );
        return;
    }
    if (result.reason === 'TARGET_TRITONE_COUNT_MISMATCH') {
        // SPAN is a context-specific constraint: outside level 2 it is ignored
        // silently. The manual documents the behaviour; no runtime warning.
        return;
    }
    if (result.reason === 'INVALID_TARGET_SCALE') {
        console.warn(`[${command}] no effect: unknown SPAN target scale.`);
        return;
    }
    console.warn(`[${command}] no effect (${result.reason}).`);
}

export class AddTritoneOperation extends BaseOperation {
    readonly keepPosition: number;
    readonly targetScale: TritoneCountScaleName | null;

    constructor(
        keepPosition: number,
        targetScale: TritoneCountScaleName | null = null
    ) {
        super('', 0);
        this.keepPosition = keepPosition;
        this.targetScale = targetScale;
    }

    execute(player?: OperationPlayer): void {
        if (!player) {
            console.warn('[ADD TRITONE] no player available; operation skipped.');
            return;
        }
        const result = player.addTritone(this.keepPosition, this.targetScale);
        if (!result.best) {
            warnTritoneNoEffect('ADD TRITONE', result);
        }
    }
}

export class RemoveTritoneOperation extends BaseOperation {
    readonly keepPosition: number;
    readonly targetScale: TritoneCountScaleName | null;

    constructor(
        keepPosition: number,
        targetScale: TritoneCountScaleName | null = null
    ) {
        super('', 0);
        this.keepPosition = keepPosition;
        this.targetScale = targetScale;
    }

    execute(player?: OperationPlayer): void {
        if (!player) {
            console.warn('[REMOVE TRITONE] no player available; operation skipped.');
            return;
        }
        const result = player.removeTritone(this.keepPosition, this.targetScale);
        if (!result.best) {
            warnTritoneNoEffect('REMOVE TRITONE', result);
        }
    }
}

export class InvertTritoneOperation extends BaseOperation {
    constructor() {
        super('', 0);
    }

    execute(player?: OperationPlayer): void {
        if (!player) {
            console.warn('[INVERT TRITONE] no player available; operation skipped.');
            return;
        }
        player.invertTritone();
    }
}

/** `true` for operations that change scale/key and must survive override restoration. */
export function isModulationOperation(operation: BaseOperation): boolean {
    return (
        operation instanceof ModulateOperation ||
        operation instanceof AddTritoneOperation ||
        operation instanceof RemoveTritoneOperation ||
        operation instanceof InvertTritoneOperation
    );
}

/**
 * Copia independiente de una operación. Compartido por `Block.clone` y
 * los clones de bibliotecas de contenido; ante un tipo desconocido cae a `ASSIGN` (mismo
 * comportamiento tolerante que el clonado de bloques).
 */
export function cloneOperation(operation: BaseOperation): BaseOperation {
    if (operation instanceof VaryOperation) {
        const numValue = typeof operation.value === 'number'
            ? operation.value
            : (parseInt(String(operation.value)) || 1);
        return new VaryOperation(operation.variableName, numValue);
    }
    if (operation instanceof AssignOperation) {
        return new AssignOperation(operation.variableName, operation.value);
    }
    if (operation instanceof ModulateOperation) {
        return new ModulateOperation(operation.targetScale, operation.fromOrdinal, operation.toOrdinal);
    }
    if (operation instanceof AddTritoneOperation) {
        return new AddTritoneOperation(operation.keepPosition, operation.targetScale);
    }
    if (operation instanceof RemoveTritoneOperation) {
        return new RemoveTritoneOperation(operation.keepPosition, operation.targetScale);
    }
    if (operation instanceof InvertTritoneOperation) {
        return new InvertTritoneOperation();
    }
    console.error(`Cloning Error: Unknown operation type: ${operation.constructor.name}. Defaulting to Assign.`);
    return new AssignOperation(operation.variableName, operation.value);
}
