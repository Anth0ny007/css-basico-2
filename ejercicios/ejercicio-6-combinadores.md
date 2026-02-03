# Ejercicio 6: Combinadores CSS Avanzados

Domina el uso de combinadores CSS para crear selectores complejos y precisos. Los combinadores permiten seleccionar elementos basándose en su relación con otros elementos en el DOM, creando reglas de estilo muy específicas y potentes.

---

## Cómo visualizar este ejercicio

### Opción 1: Usando Live Server (Recomendado)
1. Instala la extensión "Live Server" en VS Code si aún no la tienes
2. Abre el archivo `src/ejercicio-6/combinadores.html` en VS Code
3. Haz clic derecho en el archivo y selecciona "Open with Live Server"
4. El navegador se abrirá automáticamente con tu página
5. Los cambios se recargarán automáticamente al guardar

### Opción 2: Acceder desde la página principal
1. Agrega el siguiente enlace en el archivo `/src/index.html` dentro de la lista de ejercicios:
```html
<li>
    <a href="ejercicio-6/combinadores.html">Ejercicio 6: Combinadores CSS Avanzados</a>
    <p class="description">Domina el uso de combinadores CSS para selectores complejos y precisos.</p>
</li>
```
2. Abre `/src/index.html` con Live Server
3. Haz clic en el enlace del Ejercicio 6

---

## Tipos de Combinadores CSS:

### Combinadores básicos:
1. **Descendiente (espacio)**: `div p` - Selecciona todos los `p` dentro de `div`
2. **Hijo directo (>)**: `div > p` - Selecciona solo los `p` hijos directos de `div`
3. **Hermano adyacente (+)**: `h2 + p` - Selecciona el primer `p` inmediatamente después de `h2`
4. **Hermanos generales (~)**: `h2 ~ p` - Selecciona todos los `p` que son hermanos de `h2`

### Combinadores avanzados:
5. **Múltiples clases**: `.clase1.clase2` - Elemento que tiene ambas clases
6. **Agrupación (,)**: `h1, h2, h3` - Selecciona todos los elementos listados
7. **Combinación de atributos**: `input[type="text"][required]` - Múltiples condiciones
8. **Combinadores con pseudoclases**: `li:first-child + li` - Combinaciones complejas

---

## Tarea

1. Crea un archivo `src/ejercicio-6/combinadores.html` con la siguiente estructura:
   - Un **header** con:
     - Un logo (h1 con clase `logo`)
     - Un menú nav con clase `main-nav` que contenga una lista ul con 4 enlaces
   - Una sección **hero** con clase `hero-section` que contenga:
     - Un título h2 con clase `hero-title`
     - Un párrafo con clase `hero-description`
     - Un botón con clase `cta-button`
   - Una sección **content** con clase `content-section` que contenga:
     - Un artículo con clase `featured-article` que tenga:
       - Un h3 con clase `article-title`
       - Dos párrafos consecutivos
       - Una imagen
     - Una barra lateral con clase `sidebar` que contenga:
       - Una lista de categorías (ul con clase `categories`)
       - Una lista de etiquetas (ul con clase `tags`)
   - Un **footer** con:
     - Párrafo de copyright
     - Lista de enlaces sociales con clase `social-links`

2. Crea un archivo `src/ejercicio-6/combinadores.css` que implemente:

### Combinadores descendientes y de hijo directo:
   - `header nav` - Estilos para navegación dentro del header
   - `header > h1` - Solo el h1 hijo directo del header
   - `.content-section article` - Artículos dentro de content
   - `.sidebar > ul` - Solo listas hijas directas de sidebar
   - `.social-links > li > a` - Enlaces en lista social (cadena de hijos directos)

### Combinadores de hermanos:
   - `.hero-title + .hero-description` - Párrafo inmediatamente después del título
   - `.article-title + p` - Primer párrafo después del título del artículo
   - `p + p` - Párrafos que siguen a otros párrafos
   - `.categories ~ .tags` - Lista de tags que es hermana de categories
   - `h2 ~ *` - Todos los elementos hermanos después de h2

### Combinadores múltiples y complejos:
   - `.featured-article.highlight` - Artículo con ambas clases
   - `nav ul li:first-child + li` - Segundo elemento del menú
   - `input[type="text"][required]` - Inputs de texto requeridos
   - `.sidebar ul:nth-child(odd) li` - Items de listas impares en sidebar
   - `article > h3 + p::first-line` - Primera línea del párrafo después de h3

### Agrupación de selectores:
   - `h1, h2, h3` - Todos los títulos
   - `.hero-section, .content-section` - Secciones principales
   - `a:hover, button:hover` - Efectos hover para enlaces y botones
   - `input, textarea, select` - Todos los campos de formulario

### Combinaciones con pseudoclases:
   - `nav li:first-child a` - Enlace del primer elemento del menú
   - `nav li:last-child a` - Enlace del último elemento del menú
   - `.categories li:nth-child(even)` - Elementos pares de categorías
   - `p:not(:last-child)` - Todos los párrafos excepto el último
   - `article:hover .article-title` - Título cuando se hace hover en artículo

## Probar su ejercicio

Utilizar el test en `tests/ejercicio/6-combinadores.test.js` que verifique:
   - El archivo HTML enlaza correctamente al CSS
   - Los elementos HTML tienen la estructura correcta
   - Los selectores combinadores están implementados correctamente
   - Se utilizan todos los tipos de combinadores requeridos
   - Los selectores complejos funcionan correctamente

---

## Ejecución de Pruebas

Para ejecutar las pruebas localmente:

```bash
npm install
npm test
```

---

## Ejemplo esperado:

La página debe demostrar el poder de los combinadores CSS con estilos que se aplican de manera muy específica según la posición y relación de los elementos en el DOM. Cada combinador debe crear efectos visuales únicos que muestren su funcionalidad.

---

## Consejos:

- Los combinadores son sensibles a espacios: `div p` es diferente a `div>p`
- Usa el combinador `>` cuando solo quieras afectar hijos directos
- El combinador `+` solo afecta al elemento inmediatamente siguiente
- El combinador `~` afecta a todos los hermanos siguientes
- Combina múltiples combinadores para crear selectores muy específicos
- Usa las herramientas de desarrollo del navegador para verificar qué elementos selecciona cada regla
