const fs = require('fs');
const path = require('path');

describe('Ejercicio 5 - Pseudoclases y Pseudoelementos CSS', () => {
  const htmlFilePath = path.join(__dirname, '../../src/ejercicio-5/pseudos.html');
  const cssFilePath = path.join(__dirname, '../../src/ejercicio-5/pseudos.css');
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
    expect(html).toMatch(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']pseudos\.css["'][^>]*>/);
  });

  // Tests de estructura HTML - Navegación
  test('El HTML contiene un menú de navegación con 4 enlaces', () => {
    if (!html) return;
    const navPattern = /<nav[^>]*>[\s\S]*?<\/nav>/i;
    const navMatch = html.match(navPattern);
    expect(navMatch).toBeTruthy();
    if (navMatch) {
      const linkMatches = navMatch[0].match(/<a[^>]*href[^>]*>/g);
      expect(linkMatches).toBeTruthy();
      expect(linkMatches.length).toBeGreaterThanOrEqual(4);
    }
  });

  // Tests de estructura HTML - Formulario
  test('El HTML contiene un formulario completo', () => {
    if (!html) return;
    expect(html).toMatch(/<form[^>]*>[\s\S]*?<\/form>/);
    expect(html).toMatch(/<input[^>]*type=["']text["'][^>]*>/);
    expect(html).toMatch(/<input[^>]*type=["']email["'][^>]*>/);
    expect(html).toMatch(/<textarea[^>]*>[\s\S]*?<\/textarea>/);
    expect(html).toMatch(/<(input[^>]*type=["']submit["'][^>]*|button[^>]*type=["']submit["'][^>]*|button[^>]*>.*[Ee]nviar.*<\/button)>/);
  });

  // Tests de estructura HTML - Lista
  test('El HTML contiene una lista con al menos 5 elementos', () => {
    if (!html) return;
    const listPattern = /<ul[^>]*>([\s\S]*?)<\/ul>/i;
    const listMatch = html.match(listPattern);
    expect(listMatch).toBeTruthy();
    if (listMatch) {
      const listItems = listMatch[1].match(/<li[^>]*>/g);
      expect(listItems).toBeTruthy();
      expect(listItems.length).toBeGreaterThanOrEqual(5);
    }
  });

  // Tests de estructura HTML - Párrafo largo
  test('El HTML contiene un párrafo largo (mínimo 100 caracteres)', () => {
    if (!html) return;
    const paragraphs = html.match(/<p[^>]*>([\s\S]*?)<\/p>/g);
    expect(paragraphs).toBeTruthy();
    const longParagraph = paragraphs?.find(p => {
      const textContent = p.replace(/<[^>]*>/g, '').trim();
      return textContent.length >= 100;
    });
    expect(longParagraph).toBeTruthy();
  });

  // Tests de estructura HTML - Artículos
  test('El HTML contiene al menos 3 artículos', () => {
    if (!html) return;
    const articles = html.match(/<article[^>]*>[\s\S]*?<\/article>/g);
    expect(articles).toBeTruthy();
    expect(articles?.length).toBeGreaterThanOrEqual(3);
  });

  // Tests de pseudoclases - Interactividad
  test('CSS contiene pseudoclases :hover para enlaces', () => {
    if (!css) return;
    expect(css).toMatch(/a\s*:hover|nav\s+a\s*:hover|\.[\w-]+\s*a\s*:hover/);
  });

  test('CSS contiene pseudoclase :active', () => {
    if (!css) return;
    expect(css).toMatch(/:active/);
  });

  test('CSS contiene pseudoclase :visited para enlaces', () => {
    if (!css) return;
    expect(css).toMatch(/:visited/);
  });

  test('CSS contiene pseudoclase :focus para elementos de formulario', () => {
    if (!css) return;
    expect(css).toMatch(/input\s*:focus|textarea\s*:focus|:focus/);
  });

  // Tests de pseudoclases - Estructurales
  test('CSS contiene pseudoclase :first-child', () => {
    if (!css) return;
    expect(css).toMatch(/:first-child/);
  });

  test('CSS contiene pseudoclase :last-child', () => {
    if (!css) return;
    expect(css).toMatch(/:last-child/);
  });

  test('CSS contiene pseudoclases :nth-child para elementos pares e impares', () => {
    if (!css) return;
    expect(css).toMatch(/:nth-child\s*\(\s*(odd|even|2n\+?1?|2n)\s*\)/);
  });

  test('CSS contiene pseudoclase :not()', () => {
    if (!css) return;
    expect(css).toMatch(/:not\s*\([^)]+\)/);
  });

  // Tests de pseudoelementos
  test('CSS contiene pseudoelemento ::before', () => {
    if (!css) return;
    expect(css).toMatch(/::?before/);
  });

  test('CSS contiene pseudoelemento ::after', () => {
    if (!css) return;
    expect(css).toMatch(/::?after/);
  });

  test('CSS contiene pseudoelemento ::first-line', () => {
    if (!css) return;
    expect(css).toMatch(/::?first-line/);
  });

  test('CSS contiene pseudoelemento ::first-letter', () => {
    if (!css) return;
    expect(css).toMatch(/::?first-letter/);
  });

  // Tests de combinaciones avanzadas
  test('CSS combina pseudoclases con pseudoelementos', () => {
    if (!css) return;
    // Buscar patrones como li:hover::before, input:focus::after, etc.
    expect(css).toMatch(/[\w-]+\s*:[a-z-]+\s*::[a-z-]+|[\w-]+\s*::[a-z-]+\s*:[a-z-]+/);
  });

  test('CSS utiliza content en pseudoelementos ::before o ::after', () => {
    if (!css) return;
    expect(css).toMatch(/content\s*:\s*["'][^"']*["']/);
  });

  // Tests de estilos específicos para efectos interactivos
  test('CSS aplica cambios de color en :hover', () => {
    if (!css) return;
    const hoverRules = css.match(/[^}]*:hover[^{]*\{[^}]*\}/g);
    expect(hoverRules).toBeTruthy();
    const hasColorChange = hoverRules?.some(rule => 
      rule.includes('color') || rule.includes('background')
    );
    expect(hasColorChange).toBe(true);
  });

  test('CSS aplica estilos de foco con borde o sombra', () => {
    if (!css) return;
    const focusRules = css.match(/[^}]*:focus[^{]*\{[^}]*\}/g);
    expect(focusRules).toBeTruthy();
    const hasFocusStyle = focusRules?.some(rule => 
      rule.includes('border') || rule.includes('box-shadow') || rule.includes('outline')
    );
    expect(hasFocusStyle).toBe(true);
  });

  test('CSS aplica estilos diferentes a elementos pares e impares', () => {
    if (!css) return;
    const nthChildRules = css.match(/[^}]*:nth-child\s*\([^)]+\)[^{]*\{[^}]*\}/g);
    expect(nthChildRules).toBeTruthy();
    expect(nthChildRules?.length).toBeGreaterThanOrEqual(2);
  });

  // Tests de efectos tipográficos
  test('CSS modifica la primera línea con ::first-line', () => {
    if (!css) return;
    const firstLineRule = css.match(/[^}]*::?first-line[^{]*\{[^}]*\}/);
    expect(firstLineRule).toBeTruthy();
    const hasTypographicChange = firstLineRule?.[0].includes('font-weight') || 
                                firstLineRule?.[0].includes('color') ||
                                firstLineRule?.[0].includes('font-size');
    expect(hasTypographicChange).toBe(true);
  });

  test('CSS modifica la primera letra con ::first-letter', () => {
    if (!css) return;
    const firstLetterRule = css.match(/[^}]*::?first-letter[^{]*\{[^}]*\}/);
    expect(firstLetterRule).toBeTruthy();
    const hasTypographicChange = firstLetterRule?.[0].includes('font-size') || 
                                firstLetterRule?.[0].includes('color') ||
                                firstLetterRule?.[0].includes('font-weight');
    expect(hasTypographicChange).toBe(true);
  });

  // Test de validación de sintaxis CSS
  test('CSS tiene sintaxis válida (llaves balanceadas)', () => {
    if (!css) return;
    const openBraces = (css.match(/\{/g) || []).length;
    const closeBraces = (css.match(/\}/g) || []).length;
    expect(openBraces).toBe(closeBraces);
  });

  // Test de completitud
  test('CSS contiene al menos 15 reglas con pseudoclases/pseudoelementos', () => {
    if (!css) return;
    const pseudoRules = css.match(/[^}]*:[:a-z-]+(\([^)]*\))?[^{]*\{[^}]*\}/g) || [];
    expect(pseudoRules.length).toBeGreaterThanOrEqual(15);
  });

  // Test de elementos requeridos en HTML
  test('HTML contiene todos los elementos estructurales requeridos', () => {
    if (!html) return;
    
    // Verificar navegación
    expect(html).toMatch(/<nav[^>]*>[\s\S]*?<\/nav>/i);
    
    // Verificar formulario completo
    expect(html).toMatch(/<form[^>]*>[\s\S]*?<\/form>/i);
    
    // Verificar lista
    expect(html).toMatch(/<ul[^>]*>[\s\S]*?<li[^>]*>[\s\S]*?<\/li>[\s\S]*?<\/ul>/i);
    
    // Verificar artículos
    expect(html).toMatch(/<article[^>]*>[\s\S]*?<\/article>/i);
    
    // Verificar párrafo
    expect(html).toMatch(/<p[^>]*>[\s\S]{100,}<\/p>/);
  });

  // Test de uso avanzado de selectores
  test('CSS implementa combinaciones complejas de selectores', () => {
    if (!css) return;
    
    // Buscar combinaciones como elemento:pseudoclase::pseudoelemento
    const complexSelectors = css.match(/[\w-]+\s*:[a-z-]+(\([^)]*\))?\s*::[a-z-]+|[\w-]+\s*::[a-z-]+\s*:[a-z-]+/g);
    expect(complexSelectors).toBeTruthy();
    expect(complexSelectors?.length).toBeGreaterThan(0);
  });
});
