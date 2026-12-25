# Modular desde WHITE cambiando una nota

[Tablas y cálculos](../../research/white-substitutions/substitutions.md)

## Elegir qué conservar

Partimos de WHITE en D. Queremos introducir La♭ y mantener F–B en segunda
posición. Carmen encuentra dos soluciones para `ADD TRITONE KEEP 2`.
Ambas mantienen el centro D y los tritonos resultantes son D–La♭ y F–B.

| Intención | Orden de Carmen | Sale | Se conserva | Se transforma |
| --- | --- | --- | --- | --- |
| Conservar Am | `ADD TRITONE KEEP 2 SPAN 3 LEFT` | G | A C E | C E G pasa a C E La♭ |
| Conservar C | `ADD TRITONE KEEP 2 SPAN 3 RIGHT` | A | C E G | A C E pasa a La♭ C E |

GREEN y PINK desembocan en el mismo conjunto aumentado al transformar la
tríada de referencia opuesta. Si solo se oyen C, E y La♭, todavía caben
ambas lecturas. El registro y el bajo podrían ofrecer otras pistas.

## Cuándo revelar el destino

**Contexto.** Establecer WHITE en D y observar si la referencia musical
que interesa conservar es Am o C. La nota D designa el centro del mapa.

**Disparo.** Introducir La♭ y mantener abiertas ambas posibilidades evitando
G y A en el material nuevo. D, F, La♭ y B ya contienen los dos tritonos.

**Desenlace.** Entre las seis sustituciones estudiadas, A selecciona GREEN
y G selecciona PINK. Para distinguir el destino entre las 60 escalas de
siete notas sin dar por supuesto el mecanismo de llegada, hacen falta más
datos. Las filas muestran conjuntos acumulados de notas, sin imponer ritmo
ni orden de ejecución.

| Notas disponibles | Candidatas entre las seis | Candidatas entre las 60 |
| --- | --- | --- |
| D F La♭ B | GREEN D y PINK D | 8 |
| Las cuatro más A | GREEN D | 3 |
| Las cuatro más A y C | GREEN D | Solo GREEN D |
| Las cuatro más G | PINK D | 3 |
| Las cuatro más G y E | PINK D | Solo PINK D |

La prueba consiste en comparar dos llegadas con el mismo contexto y el mismo
disparo. Para mantener la ambigüedad, tocar A o G demasiado pronto sería
contraproducente. Para anunciar el cambio cuanto antes, esas mismas notas
pueden ser útiles. Queda por comprobar en la escucha cuándo se reconoce
el cambio y si coincide con el momento en que Carmen selecciona la escala.

## Dos límites del cálculo

En WHITE de G, C–E–G sigue intacta, pero su distancia pasa de 8 a 4 al
cambiar el tritono. Una tríada común puede cambiar de posición relativa.

En BLUE de G sigue intacta D–F–A. Las distancias desde D a F–B eran
(1, 6) y a B–F son (6, 1). Ambas suman 7. Para estudiar inversiones hay
que conservar el orden de los extremos además de la suma.

## Revisión pendiente del libro

La tabla de modulación por conteo de WHITE en D todavía indica RED en C
para KEEP 2. Con GREEN y PINK hay soluciones de una sola sustitución.
Para KEEP 1 empatan RED en E y GREEN en F con dos sustituciones. Conviene
separar los empates musicales de la regla de desempate del programa.

## Caminos de modulación

[Mapa y distancias](../../research/white-substitutions/graph.md)

En el catálogo heptatónico hay 132 conexiones entre 60 escalas. Cada paso
sustituye una sola nota. En 120 casos la mueve un semitono. Los otros doce
conectan GREEN y PINK del mismo centro por un tono entero.

### Dos formas de llegar a RED desde WHITE en D

Para conservar simultáneamente F–B y Am hasta RED en E, la única ruta mínima
pasa por GREEN en D. Primero cambiamos G por La♭ y luego D por Mi♭.
En el segundo paso desaparece D–La♭ y aparece A–Mi♭. La tríada A C E
sigue disponible en las tres escalas.

Para conservar F–B y C mayor hasta RED en C, la única ruta mínima pasa por
PINK en D. Primero cambiamos A por La♭ y luego D por Re♭. D–La♭ deja
paso a Re♭–G. Se mantiene disponible C E G.

Ambas rutas permiten ensayar un mismo objetivo compositivo. Mantener la
tríada de referencia y hacer perceptible cada sustitución en otra voz.
Comparar después con el cambio directo para valorar si se oye la escala
intermedia. El cálculo no indica cuánto tiempo hay que permanecer en ella.

### Cuando el destino conserva más de lo que permite el camino

WHITE en D y BLUE en Re♭ contienen F–B en ese orden. Las nueve escalas
con ese tritono orientado forman un grupo de ocho y un caso aislado,
BLUE en Re♭. Ninguno de sus cuatro vecinos conserva la orientación F–B.

Si admitimos B–F y exigimos mantener ambas notas hay dos caminos mínimos
de cuatro pasos. Uno pasa por GREEN en D, PINK en B y GREEN en B.
En PINK en B el orden se invierte. El paso a GREEN en B cambia E por
Sol♭, un tono entero. La orientación F–B se recupera al llegar a BLUE
en Re♭. Si exigimos además pasos de semitono, las 18 escalas con F y B
se separan en dos grupos de nueve y se pierde la conexión.

```sh
npm run research:graph -- route WHITE 0 RED 2 --triad ACE --keep FB --semitone
npm run research:graph -- route WHITE 0 RED 10 --triad CEG --keep FB --semitone
npm run research:graph -- route WHITE 0 BLUE 11 --keep FB
npm run research:graph -- route WHITE 0 BLUE 11 --pair FB
npm run research:graph -- route WHITE 0 BLUE 11 --pair FB --semitone
```

Una ruta imposible bajo estas condiciones sigue permitiendo estudiar un
salto directo o un camino que abandone temporalmente alguna referencia.

## Comparar recorridos

[Tablas y casos completos](../../research/white-substitutions/comparison.md)

### Dos sustituciones en distinto orden

De WHITE en D a GREEN en F cambiamos Mi por Mi♭ y La por La♭. Si cambiamos
primero Mi, pasamos por BLUE en G y F–B se convierte en B–F para volver
después a F–B. Si cambiamos primero La, pasamos por PINK en D y F–B
conserva su orientación durante todo el trayecto. Este segundo camino
invierte D–La♭ en el último paso. Los dos conservan GBD y BDF.

Para una prueba de escucha, mantener idénticos el comienzo y el final.
Intercambiar únicamente el orden de las dos sustituciones y escuchar si
se distingue la referencia intermedia. La orientación pertenece a la escala
y por sí sola no determina la disposición de las voces.

### Dos recorridos de cinco pasos

De RED en E a RED en F hay dos rutas mínimas. Pasando por GREEN D,
WHITE D, WHITE G y PINK G, podemos utilizar tanto FAC como ACE en cada
escala. Las sustituciones recorren cinco semitonos y los centros nueve.
Pasando por PINK Sol♭, GREEN Sol♭, PINK Mi♭ y GREEN Mi♭ se conservan
La y Do, pero ninguna tríada completa durante todo el recorrido. Los dos
totales valen siete. Elegir según interese mantener las tríadas o reducir
el desplazamiento acumulado del centro geométrico.

### Conservar Am o conservar Sol♭–Do

RED en F y PINK en Sol♭ contienen ambas referencias. La elección se
produce al salir de RED en F, que solo tiene dos vecinos.

| Primer destino | Sustitución | Consecuencia |
| --- | --- | --- |
| GREEN en Mi♭ | Mi por Mi♭ | Se conserva Sol♭–Do y se pierde Am |
| PINK en G | Sol♭ por Sol | Se conserva Am y se pierde Sol♭–Do |

Así se demuestra que ninguna ruta elemental permite conservar las dos
referencias a la vez. Aceptar la inversión del tritono tampoco lo resuelve.

El único camino de cuatro pasos conserva Sol♭–Do y pasa por GREEN en Mi♭,
PINK en Mi♭ y GREEN en Sol♭. En esta última vuelve a estar disponible Mi,
pero las terceras desde La forman La–Re♭–Mi. Ya están las tres notas de Am
y aún falta recuperar su estructura de grados alternos.

Hay seis caminos mínimos de seis pasos que conservan Am. Uno pasa por
PINK G, WHITE G, WHITE D, WHITE A y BLUE E. En los dos enfoques la suma
de desplazamientos de las notas sustituidas vale seis semitonos. Cambia
la distribución de esos desplazamientos entre los pasos.

Entre los 540 casos que combinan dos escalas, una tríada y un tritono
orientado comunes, 36 permiten conservar cada referencia por separado
pero obligan a abandonar alguna al pedir las dos. En los 36 persiste la
incompatibilidad al admitir la inversión. La restricción se refiere a
rutas de sustituciones individuales dentro del catálogo, sin excluir un
salto directo o el uso de material ajeno a la escala.
