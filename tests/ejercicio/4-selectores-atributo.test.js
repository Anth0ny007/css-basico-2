const fs = require('fs');
const path = require('path');

describe('Ejercicio 4 - Selectores de Atributo CSS', () => {
  const htmlFilePath = path.join(__dirname, '../../src/ejercicio-4/atributos.html');
  const cssFilePath = path.join(__dirname, '../../src/ejercicio-4/atributos.css');
  let html;
  let css;

  beforeAll(() => {
    // Verificar que los archivos existen
    if (fs.existsSync(htmlFilePath)) {
      html = fs.readFileSync(htmlFilePath, 'utf8');
    }
    if (fs.existsSync(cssFilePath)) {
      css = fs.readFileSync(cssFilePath, 'utf8');
    }
  });

  // Tests de estructura de archivos
  test('El archivo HTML existe', () => {
    expect(fs.existsSync(htmlFilePath)).toBe(true);
  });

  test('El archivo CSS existe', () => {
    expect(fs.existsSync(cssFilePath)).toBe(true);
  });

  test('El archivo HTML enlaza correctamente al CSS', () => {
    if (!html) return;
    expect(html).toMatch(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']atributos\.css["'][^>]*>/);
  });

  // Tests de estructura HTML - Formulario
  test('El HTML contiene input de tipo text', () => {
    if (!html) return;
    expect(html).toMatch(/<input[^>]*type=["']text["'][^>]*>/);
  });

  test('El HTML contiene input de tipo email', () => {
    if (!html) return;
    expect(html).toMatch(/<input[^>]*type=["']email["'][^>]*>/);
  });

  test('El HTML contiene input de tipo password', () => {
    if (!html) return;
    expect(html).toMatch(/<input[^>]*type=["']password["'][^>]*>/);
  });

  test('El HTML contiene input de tipo submit', () => {
    if (!html) return;
    expect(html).toMatch(/<input[^>]*type=["']submit["'][^>]*>/);
  });

  // Tests de estructura HTML - Enlaces
  test('El HTML contiene enlace externo con https', () => {
    if (!html) return;
    expect(html).toMatch(/<a[^>]*href=["']https:\/\/[^"']*["'][^>]*>.*Enlace externo.*<\/a>/);
  });

  test('El HTML contiene enlace de email con mailto', () => {
    if (!html) return;
    expect(html).toMatch(/<a[^>]*href=["']mailto:[^"']*["'][^>]*>.*Enlace de email.*<\/a>/);
  });

  test('El HTML contiene enlace interno con #', () => {
    if (!html) return;
    expect(html).toMatch(/<a[^>]*href=["']#[^"']*["'][^>]*>.*Enlace interno.*<\/a>/);
  });

  // Tests de estructura HTML - Imágenes
  test('El HTML contiene imagen con extensión .jpg', () => {
    if (!html) return;
    expect(html).toMatch(/<img[^>]*src=["'][^"']*\.jpg["'][^>]*>/);
  });

  test('El HTML contiene imagen con extensión .png', () => {
    if (!html) return;
    expect(html).toMatch(/<img[^>]*src=["'][^"']*\.png["'][^>]*>/);
  });

  // Tests de estructura HTML - Atributos data
  test('El HTML contiene elemento con data-color="rojo"', () => {
    if (!html) return;
    expect(html).toMatch(/<[^>]*data-color=["']rojo["'][^>]*>.*Elemento rojo.*<\/[^>]*>/);
  });

  test('El HTML contiene elemento con data-color="azul"', () => {
    if (!html) return;
    expect(html).toMatch(/<[^>]*data-color=["']azul["'][^>]*>.*Elemento azul.*<\/[^>]*>/);
  });

  test('El HTML contiene elemento con data-tipo="especial"', () => {
    if (!html) return;
    expect(html).toMatch(/<[^>]*data-tipo=["']especial["'][^>]*>.*Elemento especial.*<\/[^>]*>/);
  });

  // Tests de selectores CSS - Selectores básicos de atributo
  test('CSS contiene selector [type] para elementos con atributo type', () => {
    if (!css) return;
    expect(css).toMatch(/\[type\]\s*\{[^}]*border\s*:\s*1px\s+solid\s+#ccc[^}]*\}/);
  });

  test('CSS contiene selector [type="text"] para inputs de texto', () => {
    if (!css) return;
    expect(css).toMatch(/\[type=["']text["']\]\s*\{[^}]*background-color\s*:[^}]*amarillo|yellow[^}]*\}/i);
  });

  test('CSS contiene selector [type="email"] para inputs de email', () => {
    if (!css) return;
    expect(css).toMatch(/\[type=["']email["']\]\s*\{[^}]*background-color\s*:[^}]*azul|blue[^}]*\}/i);
  });

  test('CSS contiene selector [type="password"] para inputs de contraseña', () => {
    if (!css) return;
    expect(css).toMatch(/\[type=["']password["']\]\s*\{[^}]*background-color\s*:[^}]*rosa|pink[^}]*\}/i);
  });

  test('CSS contiene selector [type="submit"] para botones de envío', () => {
    if (!css) return;
    expect(css).toMatch(/\[type=["']submit["']\]\s*\{[^}]*background-color\s*:[^}]*verde|green[^}]*\}/i);
    expect(css).toMatch(/\[type=["']submit["']\]\s*\{[^}]*cursor\s*:\s*pointer[^}]*\}/);
  });

  // Tests de selectores CSS - Selectores que empiezan con (^=)
  test('CSS contiene selector [href^="https"] para enlaces externos', () => {
    if (!css) return;
    expect(css).toMatch(/\[href\^=["']https["']\]\s*\{[^}]*color\s*:[^}]*verde|green[^}]*\}/i);
    expect(css).toMatch(/\[href\^=["']https["']\]\s*\{[^}]*font-weight\s*:\s*bold[^}]*\}/);
  });

  test('CSS contiene selector [href^="mailto"] para enlaces de email', () => {
    if (!css) return;
    expect(css).toMatch(/\[href\^=["']mailto["']\]\s*\{[^}]*color\s*:[^}]*naranja|orange[^}]*\}/i);
    expect(css).toMatch(/\[href\^=["']mailto["']\]\s*\{[^}]*text-decoration\s*:\s*underline[^}]*\}/);
  });

  test('CSS contiene selector [href^="#"] para enlaces internos', () => {
    if (!css) return;
    expect(css).toMatch(/\[href\^=["']#["']\]\s*\{[^}]*color\s*:[^}]*púrpura|purple[^}]*\}/i);
    expect(css).toMatch(/\[href\^=["']#["']\]\s*\{[^}]*font-style\s*:\s*italic[^}]*\}/);
  });

  // Tests de selectores CSS - Selectores que terminan con ($=)
  test('CSS contiene selector [src$=".jpg"] para imágenes JPG', () => {
    if (!css) return;
    expect(css).toMatch(/\[src\$=["']\.jpg["']\]\s*\{[^}]*border\s*:\s*3px\s+solid\s+[^}]*dorado|gold[^}]*\}/i);
  });

  test('CSS contiene selector [src$=".png"] para imágenes PNG', () => {
    if (!css) return;
    expect(css).toMatch(/\[src\$=["']\.png["']\]\s*\{[^}]*border\s*:\s*3px\s+solid\s+[^}]*plateado|silver[^}]*\}/i);
  });

  // Tests de selectores CSS - Selectores de atributos data
  test('CSS contiene selector [data-color="rojo"] para elementos rojos', () => {
    if (!css) return;
    expect(css).toMatch(/\[data-color=["']rojo["']\]\s*\{[^}]*color\s*:[^}]*rojo|red[^}]*\}/i);
    expect(css).toMatch(/\[data-color=["']rojo["']\]\s*\{[^}]*font-size\s*:\s*18px[^}]*\}/);
  });

  test('CSS contiene selector [data-color="azul"] para elementos azules', () => {
    if (!css) return;
    expect(css).toMatch(/\[data-color=["']azul["']\]\s*\{[^}]*color\s*:[^}]*azul|blue[^}]*\}/i);
    expect(css).toMatch(/\[data-color=["']azul["']\]\s*\{[^}]*font-size\s*:\s*18px[^}]*\}/);
  });

  // Tests de selectores CSS - Selectores que contienen (*=)
  test('CSS contiene selector [data-tipo*="especial"] para elementos especiales', () => {
    if (!css) return;
    expect(css).toMatch(/\[data-tipo\*=["']especial["']\]\s*\{[^}]*background-color\s*:[^}]*amarillo|yellow[^}]*\}/i);
    expect(css).toMatch(/\[data-tipo\*=["']especial["']\]\s*\{[^}]*padding\s*:\s*10px[^}]*\}/);
  });

  // Tests de validación de sintaxis
  test('CSS tiene sintaxis válida (llaves balanceadas)', () => {
    if (!css) return;
    const openBraces = (css.match(/\{/g) || []).length;
    const closeBraces = (css.match(/\}/g) || []).length;
    expect(openBraces).toBe(closeBraces);
  });

  test('CSS contiene al menos 13 reglas de estilo', () => {
    if (!css) return;
    const rules = css.match(/\[.*?\]\s*\{[^}]*\}/g) || [];
    expect(rules.length).toBeGreaterThanOrEqual(13);
  });

  // Test de completitud
  test('HTML contiene todos los elementos requeridos', () => {
    if (!html) return;
    const requiredElements = [
      /<input[^>]*type=["']text["'][^>]*>/,
      /<input[^>]*type=["']email["'][^>]*>/,
      /<input[^>]*type=["']password["'][^>]*>/,
      /<input[^>]*type=["']submit["'][^>]*>/,
      /<a[^>]*href=["']https:\/\/[^"']*["'][^>]*>/,
      /<a[^>]*href=["']mailto:[^"']*["'][^>]*>/,
      /<a[^>]*href=["']#[^"']*["'][^>]*>/,
      /<img[^>]*src=["'][^"']*\.jpg["'][^>]*>/,
      /<img[^>]*src=["'][^"']*\.png["'][^>]*>/,
      /<[^>]*data-color=["']rojo["'][^>]*>/,
      /<[^>]*data-color=["']azul["'][^>]*>/,
      /<[^>]*data-tipo=["']especial["'][^>]*>/
    ];

    requiredElements.forEach(regex => {
      expect(html).toMatch(regex);
    });
  });
});
