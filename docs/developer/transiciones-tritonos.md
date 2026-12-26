# Cómo elegir la próxima escala a partir de sus tritonos

[Catálogo](../../research/tritone-transitions/transitions.md) · [Consultas](../../research/tritone-transitions/README.md)

## Quiero añadir una tensión sin perder Am

En WHITE de D, para añadir un tritono sin invertir F–B hay dos salidas.
Ambas introducen La♭ y forman D–La♭. GREEN de D sacrifica G y conserva
A C E. PINK de D sacrifica A y conserva C E G. Exigir Am elige GREEN.

```sh
npm run research:transitions -- from WHITE 0 --effect add --keep FB --triad ACE
```

Se puede anticipar el resultado examinando las seis notas compartidas.
Frente a G está Re♭, ausente. Por tanto, quitar G no destruye ninguna
pareja. Frente a La♭ está D, presente. Por tanto, incorporar La♭ forma
D–La♭. Para saber la orientación, leemos los extremos en el orden de la
nueva escala. Al recorrer el mismo camino al revés se elimina D–La♭.

## Mismos tritonos, dos decisiones distintas

Partir de GREEN de D y mantener las parejas D–La♭ y F–B permite dos salidas.

| Destino | Sustitución | Parejas en el orden de destino | Tríadas intactas |
| --- | --- | --- | --- |
| PINK de D | A por G | D–La♭, F–B | BDF |
| PINK de B | C por Re♭ | B–F, D–La♭ | DFA, E–La♭–B, La♭–B–D, BDF |

El primer camino cruza una nota que permanece en el mapa.

```text
GREEN D     D E F    Ab A B C
PINK  D     D E F G  Ab   B C
```

Tres tríadas pierden A. Otras tres conservan sus notas pero pierden su
disposición en terceras desde la misma raíz. Por ejemplo, en GREEN la pila
desde E es E–La♭–B. Al intercalar G en PINK, desde E se obtiene E–G–B.
También C–E–La♭ y La♭–C–E tienen las mismas alturas y otra raíz.
Solo B–D–F mantiene simultáneamente la raíz y la pila.

En el laboratorio, comparar las dos llegadas con B–D–F como referencia,
luego repetir desde E–La♭–B. Mantener el mismo registro y comprobar qué
suena al sostener alturas y al seguir los grados. Cambiar de centro mueve
las asignaciones del teclado. Para comparar la misma raíz hay que buscarla
de nuevo. La tabla describe disponibilidad estructural, sin predecir la
sensación de continuidad.

## Reemplazar una pareja y cambiar su orden

De WHITE en D a WHITE en G solo se sustituye B por Si♭. F permanece.
Desaparece F–B y se forma Si♭–E. Si trasladamos los dos extremos antiguos
un semitono hacia abajo obtenemos E–Si♭, que el nuevo centro presenta
en orden contrario. Esta relación geométrica entre dos parejas distintas
se registra aparte de la inversión de una pareja que conserva sus notas.

## Qué significa volver

Para deshacer una transición concreta basta intercambiar origen y destino.
Pedir el efecto opuesto sin recordar las notas puede abrir otras salidas.
Desde GREEN en D, tanto BLUE en E como RED en E reemplazan un tritono.
La primera invierte la pareja superviviente y la segunda la conserva.
Por eso conviene guardar el paso exacto para retroceder y tratar la
consulta por intención como una búsqueda de posibilidades.
