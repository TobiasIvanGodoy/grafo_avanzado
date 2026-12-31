# Grafo de Análisis Avanzado

## Objetivo

Este proyecto surge a partir de una dificultad que identifiqué durante la cursada de Análisis Avanzado, materia de la carrera de Ciencia de Datos de la Facultad de Ciencias Exactas y Naturales de la Universidad de Buenos Aires (UBA).

A lo largo de la materia se desarrolla una gran cantidad de conceptos estrechamente relacionados entre sí. Por ejemplo, las nociones de supremo e ínfimo se vinculan con el estudio de sucesiones, que a su vez se relacionan con los espacios métricos, la clausura de conjuntos y la compacidad, entre otros temas.

Esta estructura de conocimientos presenta numerosas dependencias conceptuales. Además, muchos de los resultados introducidos en etapas avanzadas de la cursada permiten ampliar, complementar o reinterpretar conceptos estudiados anteriormente.

Frente a esta situación, decidí desarrollar una herramienta visual que permita representar los contenidos de la materia mediante un grafo dirigido, donde cada nodo corresponde a un concepto académico y cada arista representa una relación entre conceptos.

El objetivo principal es facilitar la comprensión de estas conexiones, proporcionar una visión global de la estructura conceptual de la materia y ofrecer una herramienta complementaria para el estudio y la revisión de contenidos.

### Fuente del contenido académico

Todas las definiciones, teoremas, observaciones, corolarios y ejemplos incluidos en el proyecto se extraen del material oficial de la materia:

**Análisis Avanzado - Notas de Clase**, de Natalia Accomazzo Scotti y Victoria Paternostro.

El proyecto no pretende reemplazar el material original, sino complementarlo mediante una representación visual de sus contenidos y relaciones, manteniendo las referencias correspondientes al apunte.

Aclaración de autoría: Este proyecto es un desarrollo personal e independiente basado en las notas de clase de Natalia Accomazzo Scotti y Victoria Paternostro. Las autoras del material original no participaron en el desarrollo de esta herramienta ni son responsables de la selección, organización o representación de los contenidos y sus relaciones.

---

## Documentación del diseño de interfaz

Esta sección presenta los bocetos iniciales de la interfaz y describe las principales funcionalidades previstas para la aplicación.

### 1. Vista principal

![Vista inicial](bocetos/boceto_explicativo_indexado.jpg)

La interfaz presenta un grafo dirigido y se organiza en tres componentes principales:

1. **Panel de contenidos:** muestra las unidades del apunte y permite filtrar los conceptos por unidad.
2. **Control de visualización:** permite alternar entre la representación contraída y la expandida de los nodos.
3. **Grafo principal:** constituye el área central de la aplicación. Sus nodos representan contenidos académicos y sus aristas dirigidas muestran las relaciones entre ellos.

El diseño prioriza la exploración de las conexiones conceptuales sin sobrecargar el área principal con controles.

### 2. Interacción con los nodos

Los nodos representan unidades de conocimiento, como definiciones, propiedades, teoremas, observaciones, lemas, corolarios y ejemplos. Cada uno puede visualizarse de forma contraída o expandida.

#### 2.1. Estado contraído

![Nodo contraído](bocetos/boceto_inicio.jpg)

Cada nodo se representa mediante un círculo coloreado según su categoria (definición, teorema, etc) que contiene su identificador. Esta vista reduce la cantidad de información visible y facilita la exploración de la estructura general del grafo.

#### 2.2. Expansión individual

![Secuencia de expansión](bocetos/boceto_expandir_1.jpg)

![](bocetos/boceto_expandir_2.jpg)

![](bocetos/boceto_expandir_3.jpg)

**Acción:** hacer clic sobre un nodo contraído.

**Comportamiento esperado:**
- El nodo seleccionado se transforma en un recuadro.
- Se muestra su contenido académico completo.
- Las aristas conectadas se ajustan a las nuevas dimensiones del nodo.
- Los demás nodos conservan su estado.

Esto permite consultar conceptos específicos sin expandir todo el grafo.

### 3. Modos de visualización

![Modos de visualización](bocetos/boceto_modo_lectura_1.jpg)

![](bocetos/boceto_modo_lectura_2.jpg)

![](bocetos/boceto_modo_lectura_3.jpg)

El control de visualización permite alternar entre dos modos globales:

- **Modo contraído:** todos los nodos aparecen como círculos con sus identificadores. Facilita observar las relaciones entre conceptos.
- **Modo expandido:** todos los nodos aparecen como recuadros con su contenido completo, para consultar simultáneamente las definiciones y los resultados.

El cambio de modo modifica la representación de los nodos, pero conserva las relaciones del grafo.

### 4. Navegación y filtros

![Panel lateral](bocetos/boceto_seleccionar_unidad_1.jpg)

![](bocetos/boceto_seleccionar_unidad_2.jpg)

![](bocetos/boceto_seleccionar_unidad_3.jpg)

El panel lateral permite seleccionar unidades o guías del apunte para visualizar los subgrafos correspondientes.

Los filtros cumplen dos funciones:

- **Reducir la complejidad visual:** evitar la sobrecarga que produciría mostrar todos los contenidos a la vez.
- **Acompañar el progreso de la cursada:** limitar la vista a los conceptos estudiados hasta una unidad determinada, de acuerdo con el cronograma.

Así, es posible estudiar una parte del contenido sin perder de vista que forma parte de una estructura conceptual más amplia.

## Procesamiento del contenido académico

Antes de comenzar con la construcción del grafo, es necesario preparar los contenidos que conformarán sus nodos. Para ello, se estableció un proceso de extracción y normalización del material académico original.

### 1. Extracción del contenido

La primera etapa consiste en identificar y extraer del apunte los distintos resultados matemáticos, incluyendo definiciones, proposiciones, teoremas, lemas, corolarios, observaciones y ejemplos.

Durante este proceso se conserva la numeración original de cada elemento, permitiendo mantener una correspondencia directa con el material de referencia.

### 2. Normalización del contenido

Una vez extraídos los contenidos, se realiza una revisión de su redacción y notación matemática con el objetivo de establecer una representación uniforme.

Esta etapa responde principalmente a las diferencias de escritura que pueden existir entre resultados conceptualmente simétricos, como ocurre con las definiciones de supremo e ínfimo.

Para ello, se establecieron los siguientes criterios:

1. **Uniformidad:** mantener estructuras de redacción similares para resultados equivalentes.
2. **Simetría:** utilizar formulaciones paralelas para conceptos matemáticamente simétricos.
3. **Notación:** unificar símbolos y convenciones matemáticas, utilizando caracteres Unicode.
4. **Fidelidad:** preservar las hipótesis, conclusiones y el significado matemático de los resultados originales.
5. **Trazabilidad:** conservar la numeración del apunte para facilitar su consulta.

#### Ejemplo de normalización

En el primer capítulo se identificaron diferencias en la redacción de las definiciones de supremo e ínfimo.

Para facilitar su comparación, ambas se reformularon utilizando una estructura equivalente.

**Definición 1.4 (Supremo)**

Un número s ∈ ℝ es el supremo de A si:

a) s es una cota superior de A.

b) Para toda cota superior t de A, se cumple s ≤ t.

**Definición 1.18 (Ínfimo)**

Un número i ∈ ℝ es el ínfimo de A si:

a) i es una cota inferior de A.

b) Para toda cota inferior t de A, se cumple t ≤ i.

Esta normalización permite reconocer más fácilmente las similitudes y diferencias entre ambos conceptos, sin modificar su significado matemático.

### 3. Estado del procesamiento

El procesamiento del contenido se realiza progresivamente, siguiendo la organización del apunte.

| Capítulo | Extracción | Normalización |
|---|---|---|
| 1. Supremos e ínfimos | Completada | Primera versión completada |
| 2. Sucesiones | Completada | Primera versión completada |
| 3. Cardinalidad | Completada | Primera versión completada |
| 4. Espacios métricos | Completada | Primera versión completada |
| 5. Funciones continuas | Completada | Primera versión completada |
| 6. Compacidad | Completada | Primera versión completada |
| 7. Espacios normados | Pendiente | Pendiente |
| 7. Sucesiones de funciones | Pendiente | Pendiente |
