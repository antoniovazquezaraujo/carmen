# ADR-008: Navegación por `SPAN` en `ADD`/`REMOVE TRITONE`

- **Estado:** Aceptado (2026-11-28). Implementado en core, parser, serializer, operación y GUI.
- **Fecha:** 2026-11-28
- **Autor:** DANI (coordinación y arquitectura)
- **Decisores:** el usuario (producto) + DANI (arquitectura)
- **Relacionado:**
  - `docs/developer/adr/ADR-007-tritonos-por-conteo.md` (búsqueda por número de tritonos)
  - `packages/core/src/tritone-count.ts` (búsqueda pura)
  - `packages/core/src/mr/mr.parser.ts` / `mr.serializer.ts`
  - `packages/core/src/operation.ts` / `player.ts`
  - `scripts/tritone-lab.html` (laboratorio interactivo)
  - `docs/user/manual.md` / `manual_es.md`

---

## 1. Contexto

ADR-007 introdujo `ADD TRITONE KEEP <n>` y `REMOVE TRITONE KEEP <n>` para
cambiar el número de tritonos sin nombrar la escala destino. La búsqueda
ordena las candidatas por tritonos conservados, notas que salen/entran y
desempate determinista.

Ese contrato funciona, pero al entrar en el **nivel 2** (dos tritonos) hay
cuatro escalas posibles: BLUE, GREEN, PINK y RED. Sin un parámetro adicional,
la búsqueda elige una por ranking, y el usuario no puede pedir explícitamente
la geometría que quiere.

La distancia entre los dos tritonos del destino distingue tres casos:

| Destino | Distancia entre tritonos |
|---|---:|
| BLUE | 2 |
| GREEN / PINK | 3 |
| RED | 4 |

GREEN y PINK comparten la distancia 3; se distinguen por dónde cae el par
`TT` de la máscara: GREEN en los grados 3–4 (`LEFT`) y PINK en los grados
5–6 (`RIGHT`). El laboratorio interactivo validó esta navegación y la regla
de conteo de `KEEP`.

`GAP` ya es un parámetro de preset en `.mr` (`GAP <n>` para el espaciado del
acorde). Para no sobrecargar la misma palabra con dos significados, el nuevo
parámetro se llama **`SPAN`**: la distancia entre los tritonos del destino.

## 2. Decisiones

1. **Sintaxis:**

   ```text
   ADD TRITONE KEEP <n> [SPAN <2|4> | SPAN 3 <LEFT|RIGHT>]
   REMOVE TRITONE KEEP <n> [SPAN <2|4> | SPAN 3 <LEFT|RIGHT>]
   ```

2. **`SPAN` es opcional.** Sin `SPAN`, se conserva el comportamiento de
   ADR-007: la búsqueda elige la mejor candidata por ranking. Esto mantiene la
   compatibilidad con los `.mr` existentes y permite explorar sin fijar destino.

3. **`SPAN` solo se usa al entrar en el nivel 2:**
   - `ADD` desde una escala de 1 tritono (WHITE) → destino de 2 tritonos.
   - `REMOVE` desde una escala de 3 tritonos (TONES) → destino de 2 tritonos.

   En cualquier otro caso la búsqueda devuelve
   `TARGET_TRITONE_COUNT_MISMATCH` y la operación **no tiene efecto, en
   silencio**: no hay aviso de runtime. El manual explica la regla. El parser
   valida la forma de `SPAN`, no la escala activa, porque un procedimiento
   puede ejecutarse desde escalas distintas.

4. **Mapeo de `SPAN`:**

   | `SPAN` | Destino |
   |---|---|
   | `SPAN 2` | BLUE |
   | `SPAN 3 LEFT` | GREEN |
   | `SPAN 3 RIGHT` | PINK |
   | `SPAN 4` | RED |

   - `SPAN 3` exige `LEFT` o `RIGHT`; sin lado es un error.
   - `SPAN 2` y `SPAN 4` no admiten `LEFT`/`RIGHT`.

5. **`KEEP <n>` es 1-based y cuenta en la escala con más tritonos del par:**
   - al añadir, en el destino;
   - al quitar, en el origen.

   Es la misma regla que ADR-007, expresada de forma simétrica. Por eso
   `TONES → BLACK` usa `KEEP 1–4` (BLACK tiene 4), no `1–3`.

6. **La búsqueda filtra candidatas por escala destino.** El ranking dentro de
   esa escala no cambia: tritonos conservados, notas que salen/entran, key más
   cercana, orden de escala y key.

7. **La operación informa del resultado:** escala y key destino, tritonos
   conservados/añadidos/quitados, notas que salen/entran y si el cambio es
   limpio o un intercambio (`swap`). `TONES` ↔ nivel 2 puede ser un swap; el
   preview debe mostrarlo antes de aplicar.

8. **La GUI expone `SPAN` como opción en `ADD`/`REMOVE`.** El editor no puede
   conocer siempre la escala activa (un procedimiento puede ejecutarse desde
   varias), así que la validación de nivel 2 ocurre en el preview/player y
   avisa si no aplica. Para `SPAN 3` muestra el selector de lado. `KEEP` se
   presenta como posición 1-based y el editor muestra el comando resultante.

9. **El laboratorio interactivo es la referencia visual y auditiva.** El mapa
   de niveles, los selectores `SPAN`/`KEEP` y el preview de comando viven en
   `scripts/tritone-lab.html`.

10. **No hay avisos de runtime por `SPAN` no aplicable.** El silencio es
    deliberado: un procedimiento puede llamarse desde varias escalas y no
    queremos llenar la ejecución de mensajes. La documentación de usuario es
    la que explica cuándo aplica `SPAN` y qué ocurre cuando no aplica.

## 3. Algoritmo

Para un cambio `d = +1` o `d = -1`:

1. Calcular los tritonos orientados de la escala/key actual.
2. Calcular el número de tritonos destino: `actuales + d`.
3. Si hay `SPAN`:
   - validar que el destino tiene 2 tritonos;
   - mapear `SPAN`/lado a la escala destino;
   - filtrar las candidatas a esa escala.
4. Validar `KEEP`: máximo = tritonos destino al añadir, tritonos origen al
   quitar.
5. Ordenar las candidatas con el ranking de ADR-007.
6. Aplicar la mejor: `selectScale` + `KEY`.

La implementación pura sigue en `packages/core/src/tritone-count.ts`; el
parser traduce `SPAN`/`LEFT`/`RIGHT` a una escala destino y el player reutiliza
la misma búsqueda.

## 4. Ejemplos

Desde WHITE en C (key 0):

| Comando | Resultado | Conserva | Tipo |
|---|---|---|---|
| `ADD TRITONE KEEP 1 SPAN 2` | BLUE key 1 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 1 SPAN 3 LEFT` | GREEN key 3 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 1 SPAN 3 RIGHT` | PINK key 3 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 1 SPAN 4` | RED key 2 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 2 SPAN 2` | BLUE key 11 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 2 SPAN 3 LEFT` | GREEN key 0 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 2 SPAN 3 RIGHT` | PINK key 0 | `(3,9)` | limpio |
| `ADD TRITONE KEEP 2 SPAN 4` | RED key 10 | `(3,9)` | limpio |

Desde TONES en C (key 0):

| Comando | Resultado | Conserva | Tipo |
|---|---|---|---|
| `REMOVE TRITONE KEEP 1 SPAN 2` | BLUE key 10 | `(0,6) (2,8)` | limpio |
| `REMOVE TRITONE KEEP 2 SPAN 2` | BLUE key 0 | `(2,8) (4,10)` | limpio |
| `REMOVE TRITONE KEEP 3 SPAN 2` | BLUE key 0 | `(2,8) (4,10)` | limpio |
| `REMOVE TRITONE KEEP 1 SPAN 3 LEFT` | GREEN key 0 | `(0,6)` | swap |
| `REMOVE TRITONE KEEP 2 SPAN 3 LEFT` | GREEN key 2 | `(2,8)` | swap |
| `REMOVE TRITONE KEEP 3 SPAN 3 LEFT` | GREEN key 4 | `(4,10)` | swap |
| `REMOVE TRITONE KEEP 1 SPAN 3 RIGHT` | PINK key 0 | `(0,6)` | swap |
| `REMOVE TRITONE KEEP 2 SPAN 3 RIGHT` | PINK key 2 | `(2,8)` | swap |
| `REMOVE TRITONE KEEP 3 SPAN 3 RIGHT` | PINK key 4 | `(4,10)` | swap |
| `REMOVE TRITONE KEEP 1 SPAN 4` | RED key 11 | `(0,6) (4,10)` | limpio |
| `REMOVE TRITONE KEEP 3 SPAN 4` | RED key 11 | `(0,6) (4,10)` | limpio |

Sin `SPAN`, `TONES → BLACK` sigue disponible y usa la regla de la escala
grande:

```text
ADD TRITONE KEEP 4        → BLACK key 11
KEEP 4 cuenta en BLACK (4 tritonos)
```

## 5. Alternativas consideradas

| Alternativa | Motivo del descarte |
|---|---|
| Llamar al parámetro `GAP` | Ya existe `GAP` como parámetro de preset; dos significados en el mismo lenguaje confunden. |
| `SPAN` obligatorio al entrar en el nivel 2 | Rompe los `.mr` existentes y elimina la exploración “mejor candidata”. |
| `KEEP` contado siempre en el origen | Pierde la elección de la posición del tritono conservado en el destino y varias rutas de key; para destinos conocidos ya está `MODULATE`. |
| Un comando distinto por escala destino | Vuelve a obligar a nombrar el destino, justo lo que `ADD`/`REMOVE` quiere evitar. |
| Cuatro valores de `SPAN` sin `LEFT`/`RIGHT` | GREEN y PINK comparten distancia 3; haría falta una elección silenciosa. |

## 6. Consecuencias

### Positivas

- El usuario elige la geometría del destino (2, 3 izquierda, 3 derecha o 4)
  sin nombrar la escala.
- `KEEP` queda explicado de forma simétrica: siempre cuenta en la escala
  grande del par.
- La compatibilidad con los `.mr` existentes se mantiene.
- El laboratorio y el lenguaje comparten el mismo modelo.

### Costes y riesgos

- Parser, serializer, AST, operación, player, GUI y tests cambian.
- `SPAN` solo tiene sentido en el nivel 2; si aparecen más escalas de dos
  tritonos habrá que revisar `LEFT`/`RIGHT`.
- `TONES` ↔ GREEN/PINK no es una conservación completa; la UI debe avisar del
  `swap`.
- El manual debe distinguir `SPAN` (tritonos) de `GAP` (acorde).

## 7. Referencias

- `docs/developer/adr/ADR-007-tritonos-por-conteo.md`
- `packages/core/src/tritone-count.ts`
- `packages/core/src/mr/mr.parser.ts`
- `packages/core/src/mr/mr.serializer.ts`
- `packages/core/src/operation.ts`
- `packages/core/src/player.ts`
- `scripts/tritone-lab.html`
- `docs/user/manual.md`
- `docs/user/manual_es.md`
