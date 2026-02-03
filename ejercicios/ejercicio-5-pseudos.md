# Ejercicio 5: Pseudoclases y Pseudoelementos CSS

Aprende a utilizar pseudoclases y pseudoelementos CSS para crear efectos interactivos y mejorar la experiencia del usuario. Estos selectores especiales permiten aplicar estilos basados en el estado de los elementos o crear contenido adicional.

---

## Cómo visualizar este ejercicio

### Opción 1: Usando Live Server (Recomendado)
1. Instala la extensión "Live Server" en VS Code si aún no la tienes
2. Abre el archivo `src/ejercicio-5/pseudos.html` en VS Code
3. Haz clic derecho en el archivo y selecciona "Open with Live Server"
4. El navegador se abrirá automáticamente con tu página
5. Los cambios se recargarán automáticamente al guardar

### Opción 2: Acceder desde la página principal
1. Agrega el siguiente enlace en el archivo `/src/index.html` dentro de la lista de ejercicios:
```html
<li>
    <a href="ejercicio-5/pseudos.html">Ejercicio 5: Pseudoclases y Pseudoelementos</a>
    <p class="description">Aprende a usar pseudoclases y pseudoelementos para efectos interactivos.</p>
</li>
```
2. Abre `/src/index.html` con Live Server
3. Haz clic en el enlace del Ejercicio 5

---

## Pseudoclases y Pseudoelementos a usar:

### Pseudoclases (estado del elemento):
1. **:hover** - Cuando el cursor está sobre el elemento
2. **:focus** - Cuando el elemento tiene el foco (inputs, enlaces)
3. **:active** - Cuando el elemento está siendo activado (clic)
4. **:visited** - Enlaces que han sido visitados
5. **:first-child** - Primer hijo de su contenedor
6. **:last-child** - Último hijo de su contenedor
7. **:nth-child(n)** - N-ésimo hijo de su contenedor
8. **:not()** - Elementos que no coinciden con el selector

### Pseudoelementos (contenido generado):
1. **::before** - Inserta contenido antes del elemento
2. **::after** - Inserta contenido después del elemento
3. **::first-line** - Primera línea del texto
4. **::first-letter** - Primera letra del texto


---

## Tarea

1. Crea un archivo `src/ejercicio-5/pseudos.html` con los siguientes elementos:
   - Un menú de navegación con 4 enlaces (Inicio, Servicios, Acerca, Contacto)
   - Un formulario con:
     - Input de texto para nombre
     - Input de email
     - Textarea para mensaje
     - Botón de envío
   - Una lista con 5 elementos (li)
   - Un párrafo largo (mínimo 3 líneas de texto)
   - Una sección de artículos con 3 artículos (cada uno con título y párrafo)

2. Crea un archivo `src/ejercicio-5/pseudos.css` con los siguientes estilos:

### Pseudoclases para interactividad:
   - **Enlaces del menú**:
     - `:hover`: cambio de color de fondo y texto
     - `:active`: efecto de presionado
     - `:visited`: color diferente para enlaces visitados
   
   - **Elementos del formulario**:
     - `:focus`: borde azul y sombra en inputs
     - `:hover`: cambio sutil de fondo en botón
     - `:active`: efecto de presionado en botón

### Pseudoclases estructurales:
   - `:first-child`: primer elemento de la lista con fondo especial
   - `:last-child`: último elemento de la lista con fondo especial  
   - `:nth-child(odd)`: elementos impares de la lista con un color
   - `:nth-child(even)`: elementos pares de la lista con otro color
   - `:not()`: todos los artículos excepto el primero con margen superior

### Pseudoelementos:
   - `::first-line`: primera línea del párrafo largo en negrita
   - `::first-letter`: primera letra del párrafo largo más grande y con color
   - `::before`: añadir un icono/símbolo antes de cada artículo
   - `::after`: añadir contenido decorativo después de cada título de artículo

### Combinaciones avanzadas:
   - `li:hover::before`: cambiar el contenido antes del li al hacer hover
   - `input:focus::placeholder`: cambiar el estilo del placeholder al enfocar
   - `a:not(:last-child)::after`: añadir separador entre enlaces del menú

## Probar su ejercicio

Utilizar el test en `tests/ejercicio/5-pseudos.test.js` que verifique:
   - El archivo HTML enlaza correctamente al CSS
   - Los elementos HTML están presentes
   - Los estilos CSS utilizan las pseudoclases y pseudoelementos correctamente
   - Se implementan todas las combinaciones requeridas

---

## Ejecución de Pruebas

Para ejecutar las pruebas localmente:

```bash
npm install
npm test
```

---

## Ejemplo esperado:

La página debe mostrar efectos interactivos al pasar el cursor sobre elementos, cambios visuales en el foco de inputs, elementos de lista con colores alternados, contenido generado con pseudoelementos, y efectos tipográficos especiales en el párrafo largo.

---

## Consejos:

- Usa `content: ""` en `::before` y `::after` para crear elementos vacíos que puedas estilizar
- Las pseudoclases `:nth-child()` pueden usar fórmulas como `2n+1` para patrones más complejos  
- Combina pseudoclases con pseudoelementos para efectos más avanzados
- Prueba los efectos interactivos en el navegador para verificar que funcionan correctamente
