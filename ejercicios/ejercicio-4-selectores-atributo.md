# Ejercicio 4: Selectores de Atributo CSS

Profundiza en el uso de selectores de atributo CSS para aplicar estilos específicos basados en los atributos de los elementos HTML. Los selectores de atributo son muy útiles para crear estilos dinámicos y específicos.

---

## Cómo visualizar este ejercicio

### Opción 1: Usando Live Server (Recomendado)
1. Instala la extensión "Live Server" en VS Code si aún no la tienes
2. Abre el archivo `src/ejercicio-4/atributos.html` en VS Code
3. Haz clic derecho en el archivo y selecciona "Open with Live Server"
4. El navegador se abrirá automáticamente con tu página
5. Los cambios se recargarán automáticamente al guardar

### Opción 2: Acceder desde la página principal
1. Agrega el siguiente enlace en el archivo `/src/index.html` dentro de la lista de ejercicios:
```html
<li>
    <a href="ejercicio-4/atributos.html">Ejercicio 4: Selectores de Atributo</a>
    <p class="description">Aprende a usar selectores de atributo CSS para aplicar estilos específicos.</p>
</li>
```
2. Abre `/src/index.html` con Live Server
3. Haz clic en el enlace del Ejercicio 4

---

## Tipos de Selectores de Atributo:

1. **[atributo]**: Selecciona elementos que tienen el atributo especificado
2. **[atributo="valor"]**: Selecciona elementos donde el atributo tiene exactamente ese valor
3. **[atributo~="valor"]**: Selecciona elementos donde el atributo contiene la palabra especificada
4. **[atributo|="valor"]**: Selecciona elementos donde el atributo empieza con ese valor seguido de un guión
5. **[atributo^="valor"]**: Selecciona elementos donde el atributo empieza con ese valor
6. **[atributo$="valor"]**: Selecciona elementos donde el atributo termina con ese valor
7. **[atributo*="valor"]**: Selecciona elementos donde el atributo contiene ese valor en cualquier parte

---

## Tarea

1. Crea un archivo `src/ejercicio-4/atributos.html` con los siguientes elementos:
   - Un formulario que contenga:
     - Input de tipo `text` con placeholder "Nombre"
     - Input de tipo `email` con placeholder "Correo"
     - Input de tipo `password` con placeholder "Contraseña"
     - Input de tipo `submit` con valor "Enviar"
   - Enlaces con diferentes atributos:
     - Un enlace con `href="https://example.com"` y texto "Enlace externo"
     - Un enlace con `href="mailto:test@example.com"` y texto "Enlace de email"
     - Un enlace con `href="#seccion1"` y texto "Enlace interno"
   - Imágenes con diferentes atributos:
     - Una imagen con `src="foto.jpg"` y `alt="Foto"`
     - Una imagen con `src="icono.png"` y `alt="Icono"`
   - Elementos con atributos `data-*`:
     - Un div con `data-color="rojo"` y texto "Elemento rojo"
     - Un div con `data-color="azul"` y texto "Elemento azul"
     - Un span con `data-tipo="especial"` y texto "Elemento especial"

2. Crea un archivo `src/ejercicio-4/atributos.css` con los siguientes estilos:
   - `[type]`: border de 1px sólido #ccc
   - `[type="text"]`: background-color amarillo claro
   - `[type="email"]`: background-color azul claro
   - `[type="password"]`: background-color rosa claro
   - `[type="submit"]`: background-color verde claro y cursor pointer
   - `[href^="https"]`: color verde y font-weight bold (enlaces externos)
   - `[href^="mailto"]`: color naranja y text-decoration underline
   - `[href^="#"]`: color púrpura y font-style italic (enlaces internos)
   - `[src$=".jpg"]`: border de 3px sólido dorado
   - `[src$=".png"]`: border de 3px sólido plateado
   - `[data-color="rojo"]`: color rojo y font-size 18px
   - `[data-color="azul"]`: color azul y font-size 18px
   - `[data-tipo*="especial"]`: background-color amarillo y padding 10px

## Probar su ejercicio

Utilizar el test en `tests/ejercicio/4-selectores-atributo.test.js` que verifique:
   - El archivo HTML enlaza correctamente al CSS
   - Los elementos HTML con los atributos especificados están presentes
   - Los selectores de atributo CSS están correctamente escritos
   - Se aplican todos los tipos de selectores de atributo mencionados

---

## Ejecución de Pruebas

Para ejecutar las pruebas localmente:

```bash
npm install
npm test
```

---

## Ejemplo esperado:

El formulario debe mostrar inputs con diferentes colores de fondo según su tipo, los enlaces deben tener estilos diferentes según su destino (externo, email, interno), las imágenes deben tener bordes según su extensión, y los elementos con atributos data deben mostrar estilos específicos.
