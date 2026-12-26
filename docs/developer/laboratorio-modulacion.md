# Laboratorio de modulación

Con Node 22 y las dependencias instaladas, ejecutar `npm run lab:modulation` desde
la raíz y abrir <http://127.0.0.1:4401/>. Se puede definir PORT si está ocupado.
La aplicación carga sus fuentes y genera el sonido localmente. Ctrl+C detiene
el servidor. Para comprobar los cálculos, ejecutar `npm run test:modulation`.

## Primer experimento

1. Dejar WHITE en D y GREEN en F. Probar **Escuchar ruta** y cambiar de ruta
   con ↓. La escucha automática ordena las siete notas de cada escala de grave
   a agudo en el mismo registro cromático, desde Do hasta Si.
2. En la primera ruta pasar al segundo marco. Observar el orden B–F en BLUE
   de G. Cambiar a la segunda ruta en la misma posición y comparar F–B en
   PINK de D. La orientación sigue el orden de la escala. El registro de cada
   voz depende de las teclas que se toquen.
3. Volver a WHITE con ← en la segunda ruta. Pulsar F para tocar D–F–A y
   mantenerla al avanzar a PINK. En **Mantener alturas** se sigue oyendo
   D–F–A, aunque A haya salido de la escala. En **Mantener grados** la voz A
   pasa a La♭. Las voces que no cambian de altura continúan sin reataque.
4. Seleccionar F–B y conservar su orientación. Pulsar **Buscar caminos**.
   Solo queda la ruta por PINK. Desmarcar la orientación para recuperar ambas.

## Explorar sin destino

La primera vez que se pulsa **Exploración libre**, el origen es el marco
activo de la ruta planificada. Después, cada modo conserva su propio estado.

1. Partir de WHITE en D. Hay seis salidas. En **Tritonos**, elegir **Añadir
   uno** para reducirlas a cuatro. **Sin inversiones** deja GREEN y PINK en D.
2. En **Mantener grados**, pulsar F para oír D–F–A. Con ↑/↓ comparar GREEN
   y PINK. PINK lleva la voz superior a La♭. La prueba no cambia el historial.
3. Elegir la tríada A C E. Solo queda GREEN. Confirmar con →. Los filtros
   sobre el material conservado siguen activos. La operación, la nota que sale
   y la exigencia de invertir alguna pareja se aplican una sola vez.
4. Volver con ← para recuperar los ajustes y la candidata anterior. Probar
   ahora C E G en lugar de A C E para obtener PINK. Al confirmar otra salida
   se construye una rama nueva a partir del punto recuperado.

**Sin inversiones** comprueba las parejas que sobreviven. Para exigir que un
tritono concreto sobreviva, seleccionarlo en **Conservar**. Si se permite
invertirlo, el selector seguirá el nuevo orden al confirmar el paso. La opción
**Mantener las parejas** admite inversiones salvo que se filtren aparte. Los
filtros se combinan por intersección. Si no queda ninguna salida, se calcula
un conjunto mínimo de filtros que se podría relajar y se muestra la sugerencia sin aplicarla.

**Reiniciar aquí** borra el historial y limpia filtros desde el último
origen confirmado. **Limpiar filtros** mantiene el historial. No se guarda
nada al recargar la página. El resumen de ruta usa los pasos confirmados,
mientras que las tríadas comunes de la vista previa comparan origen y salida.

El servidor clasifica cada arista con el mismo código que genera el
[catálogo de transiciones](../../research/tritone-transitions/transitions.md).
El navegador filtra las salidas locales y no necesita pedir cada paso al servidor.

## Buscar recorridos

El laboratorio usa los 60 nodos heptatónicos del [atlas](../../research/white-substitutions/graph.md).
Las opciones de centro muestran la nota y el valor de KEY respecto a D.
El cambio directo comprueba los dos extremos. La ruta mínima busca todos los
caminos más cortos compatibles con las restricciones. Una longitud exacta
cuenta sustituciones, de una a seis, sin repetir escalas. Las flechas verticales
recorren las alternativas, conservando el índice del marco activo.

Cada filtro se aplica durante todo el camino. Solo semitonos descarta los
intercambios de dos semitonos. El filtro de tríada exige la misma raíz y las
mismas terceras de la escala. Se pueden fijar alturas independientemente.
Un error de búsqueda conserva el último recorrido válido para seguir tocando.

## Lectura y controles

El marco mantiene D abajo. El aro oscuro marca el centro y las líneas señalan
tritonos, escritos debajo en orden de aparición. Rojo indica una nota que sale
en el siguiente cambio y verde una que acaba de entrar. El resumen cuenta el
recorrido cromático más corto entre centros consecutivos, en semitonos,
y los tritonos que se invierten entre marcos contiguos.

El teclado usa las posiciones físicas QWERTY. También admite ratón y contacto
táctil. Mantener Espacio prolonga los sonidos y el botón Pedal permite fijarlo.
Esc libera todas las voces y detiene el recorrido. Al perder el foco de la
ventana también se libera el pedal. El timbre y la octava se eligen al atacar
una tecla. El volumen se puede cambiar durante el sonido.

El panel de análisis sigue la última tecla activa o, al soltar todas, la
última interpretada. Los intervalos se expresan en semitonos. Las distancias
cuentan terceras ascendentes desde la raíz hasta los dos extremos de cada
tritono. Se muestran las medias aritmética, geométrica y armónica de las sumas
por pareja. El cálculo se omite si las alturas retenidas no corresponden a
una pila del marco activo. Estas cifras son hipótesis geométricas de trabajo.

## Piloto automático

En la ruta inicial, seleccionar el grado −1 en WHITE · D. Las notas C E G
ocupan los tiempos 1 y 3. D F A B se reparten los tiempos 2 y 4. Escuchar
dos compases por escala y repetir con el grado 0 en ese primer paso.
D F A pasan a los tiempos impares y C E G B a los pares. Como se conservan
los índices sorteados, los demás pasos se oyen igual. Desactivar el
acompañamiento permite aislar la melodía. Con él activo, la tríada se ataca
al principio de cada compás en un registro inferior.

En cada bloque de dos compases se extraen al azar las tres notas de la tríada
sin reposición y se repite una al azar en el séptimo tiempo del bloque. Los
cuatro tiempos pares agotan el grupo complementario. Con un solo compás
por escala suenan cuatro notas de la melodía. **Nueva variación** renueva
el sorteo de todos los pasos. El bucle vuelve directamente al origen, por lo
que el salto de vuelta puede incumplir los filtros del recorrido de ida.

Cada ruta conserva sus grados en memoria. El historial libre incluye solo
el origen y los destinos aceptados. Si se vuelve a una misma escala en otro
paso se le puede asignar otra tríada. Esc, cambiar de modo o perder el foco
detienen las voces, incluidas las ya programadas en el reloj de Web Audio.

## Implementación

El servidor local reutiliza el catálogo, el filtro y la búsqueda en anchura
de research-graph.cjs. Para longitudes exactas, las distancias desde la meta
permiten descartar recorridos que no pueden completarse a tiempo. Web Audio
asigna voces a cada tecla y recuerda cuáles siguen pulsadas o dependen del
pedal. El laboratorio no altera el intérprete de canciones ni guarda sesiones.
