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

## Implementación

El servidor local reutiliza el catálogo, el filtro y la búsqueda en anchura
de research-graph.cjs. Para longitudes exactas, las distancias desde la meta
permiten descartar recorridos que no pueden completarse a tiempo. Web Audio
asigna voces a cada tecla y recuerda cuáles siguen pulsadas o dependen del
pedal. El laboratorio no altera el intérprete de canciones ni guarda sesiones.
