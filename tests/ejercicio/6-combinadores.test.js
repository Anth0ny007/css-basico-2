const fs = require('fs');
const path = require('path');

describe('Ejercicio 6 - Combinadores CSS Avanzados', () => {
  const htmlFilePath = path.join(__dirname, '../../src/ejercicio-6/combinadores.html');
  const cssFilePath = path.join(__dirname, '../../src/ejercicio-6/combinadores.css');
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
    expect(html).toMatch(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']combinadores\.css["'][^>]*>/);
  });

  // Tests de estructura HTML - Header
  test('El HTML contiene header con logo y navegación', () => {
    if (!html) return;
    expect(html).toMatch(/<header[^>]*>[\s\S]*?<\/header>/);
    expect(html).toMatch(/<h1[^>]*class=["'][^"']*logo[^"']*["'][^>]*>/);
    expect(html).toMatch(/<nav[^>]*class=["'][^"']*main-nav[^"']*["'][^>]*>/);
  });

  test('El HTML contiene menú de navegación con lista', () => {
    if (!html) return;
    const navPattern = /<nav[^>]*class=["'][^"']*main-nav[^"']*["'][^>]*>[\s\S]*?<\/nav>/;
    const navMatch = html.match(navPattern);
    expect(navMatch).toBeTruthy();
    if (navMatch) {
      expect(navMatch[0]).toMatch(/<ul[^>]*>[\s\S]*?<\/ul>/);
      const linkMatches = navMatch[0].match(/<li[^>]*>[\s\S]*?<a[^>]*>/g);
      expect(linkMatches?.length).toBeGreaterThanOrEqual(4);
    }
  });

  // Tests de estructura HTML - Hero Section
  test('El HTML contiene sección hero completa', () => {
    if (!html) return;
    const heroPattern = /<section[^>]*class=["'][^"']*hero-section[^"']*["'][^>]*>[\s\S]*?<\/section>/;
    const heroMatch = html.match(heroPattern);
    expect(heroMatch).toBeTruthy();
    if (heroMatch) {
      expect(heroMatch[0]).toMatch(/<h2[^>]*class=["'][^"']*hero-title[^"']*["'][^>]*>/);
      expect(heroMatch[0]).toMatch(/<p[^>]*class=["'][^"']*hero-description[^"']*["'][^>]*>/);
      expect(heroMatch[0]).toMatch(/<(button|a)[^>]*class=["'][^"']*cta-button[^"']*["'][^>]*>/);
    }
  });

  // Tests de estructura HTML - Content Section
  test('El HTML contiene sección de contenido con artículo destacado', () => {
    if (!html) return;
    const contentPattern = /<section[^>]*class=["'][^"']*content-section[^"']*["'][^>]*>[\s\S]*?<\/section>/;
    const contentMatch = html.match(contentPattern);
    expect(contentMatch).toBeTruthy();
    if (contentMatch) {
      expect(contentMatch[0]).toMatch(/<article[^>]*class=["'][^"']*featured-article[^"']*["'][^>]*>/);
      expect(contentMatch[0]).toMatch(/<h3[^>]*class=["'][^"']*article-title[^"']*["'][^>]*>/);
    }
  });

  test('El HTML contiene sidebar con listas de categorías y tags', () => {
    if (!html) return;
    const sidebarPattern = /<aside[^>]*class=["'][^"']*sidebar[^"']*["'][^>]*>[\s\S]*?<\/aside>/;
    const sidebarMatch = html.match(sidebarPattern);
    expect(sidebarMatch).toBeTruthy();
    if (sidebarMatch) {
      expect(sidebarMatch[0]).toMatch(/<ul[^>]*class=["'][^"']*categories[^"']*["'][^>]*>/);
      expect(sidebarMatch[0]).toMatch(/<ul[^>]*class=["'][^"']*tags[^"']*["'][^>]*>/);
    }
  });

  // Tests de estructura HTML - Footer
  test('El HTML contiene footer con enlaces sociales', () => {
    if (!html) return;
    const footerPattern = /<footer[^>]*>[\s\S]*?<\/footer>/;
    const footerMatch = html.match(footerPattern);
    expect(footerMatch).toBeTruthy();
    if (footerMatch) {
      expect(footerMatch[0]).toMatch(/<ul[^>]*class=["'][^"']*social-links[^"']*["'][^>]*>/);
    }
  });

  // Tests de combinadores descendientes y de hijo directo
  test('CSS contiene combinador descendiente (header nav)', () => {
    if (!css) return;
    expect(css).toMatch(/header\s+nav\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador de hijo directo (header > h1)', () => {
    if (!css) return;
    expect(css).toMatch(/header\s*>\s*h1\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador de hijo directo para sidebar (.sidebar > ul)', () => {
    if (!css) return;
    expect(css).toMatch(/\.sidebar\s*>\s*ul\s*\{[^}]*\}/);
  });

  test('CSS contiene cadena de combinadores de hijo directo (.social-links > li > a)', () => {
    if (!css) return;
    expect(css).toMatch(/\.social-links\s*>\s*li\s*>\s*a\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador descendiente para artículos (.content-section article)', () => {
    if (!css) return;
    expect(css).toMatch(/\.content-section\s+article\s*\{[^}]*\}/);
  });

  // Tests de combinadores de hermanos
  test('CSS contiene combinador hermano adyacente (.hero-title + .hero-description)', () => {
    if (!css) return;
    expect(css).toMatch(/\.hero-title\s*\+\s*\.hero-description\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador hermano adyacente (.article-title + p)', () => {
    if (!css) return;
    expect(css).toMatch(/\.article-title\s*\+\s*p\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador hermano adyacente (p + p)', () => {
    if (!css) return;
    expect(css).toMatch(/p\s*\+\s*p\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador hermanos generales (.categories ~ .tags)', () => {
    if (!css) return;
    expect(css).toMatch(/\.categories\s*~\s*\.tags\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador hermanos generales (h2 ~ *)', () => {
    if (!css) return;
    expect(css).toMatch(/h2\s*~\s*\*\s*\{[^}]*\}/);
  });

  // Tests de combinadores múltiples y complejos
  test('CSS contiene múltiples clases (.featured-article.highlight)', () => {
    if (!css) return;
    expect(css).toMatch(/\.featured-article\.[\w-]+\s*\{[^}]*\}|\.[\w-]+\.featured-article\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador complejo con pseudoclases (nav ul li:first-child + li)', () => {
    if (!css) return;
    expect(css).toMatch(/nav\s+ul\s+li:first-child\s*\+\s*li\s*\{[^}]*\}/);
  });

  test('CSS contiene múltiples atributos (input[type="text"][required])', () => {
    if (!css) return;
    expect(css).toMatch(/input\[type=["']text["']\]\[required\]\s*\{[^}]*\}|input\[required\]\[type=["']text["']\]\s*\{[^}]*\}/);
  });

  test('CSS contiene selector con nth-child y descendientes (.sidebar ul:nth-child(odd) li)', () => {
    if (!css) return;
    expect(css).toMatch(/\.sidebar\s+ul:nth-child\(odd\)\s+li\s*\{[^}]*\}/);
  });

  test('CSS contiene combinación compleja con pseudoelemento (article > h3 + p::first-line)', () => {
    if (!css) return;
    expect(css).toMatch(/article\s*>\s*h3\s*\+\s*p::?first-line\s*\{[^}]*\}/);
  });

  // Tests de agrupación de selectores
  test('CSS contiene agrupación de títulos (h1, h2, h3)', () => {
    if (!css) return;
    expect(css).toMatch(/h1\s*,\s*h2\s*,\s*h3\s*\{[^}]*\}/);
  });

  test('CSS contiene agrupación de secciones (.hero-section, .content-section)', () => {
    if (!css) return;
    expect(css).toMatch(/\.hero-section\s*,\s*\.content-section\s*\{[^}]*\}/);
  });

  test('CSS contiene agrupación con hover (a:hover, button:hover)', () => {
    if (!css) return;
    expect(css).toMatch(/a:hover\s*,\s*button:hover\s*\{[^}]*\}|button:hover\s*,\s*a:hover\s*\{[^}]*\}/);
  });

  test('CSS contiene agrupación de campos de formulario (input, textarea, select)', () => {
    if (!css) return;
    expect(css).toMatch(/input\s*,\s*textarea\s*,\s*select\s*\{[^}]*\}|textarea\s*,\s*input\s*,\s*select\s*\{[^}]*\}|select\s*,\s*input\s*,\s*textarea\s*\{[^}]*\}/);
  });

  // Tests de combinaciones con pseudoclases
  test('CSS contiene combinador con first-child (nav li:first-child a)', () => {
    if (!css) return;
    expect(css).toMatch(/nav\s+li:first-child\s+a\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador con last-child (nav li:last-child a)', () => {
    if (!css) return;
    expect(css).toMatch(/nav\s+li:last-child\s+a\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador con nth-child (.categories li:nth-child(even))', () => {
    if (!css) return;
    expect(css).toMatch(/\.categories\s+li:nth-child\(even\)\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador con :not (p:not(:last-child))', () => {
    if (!css) return;
    expect(css).toMatch(/p:not\(:last-child\)\s*\{[^}]*\}/);
  });

  test('CSS contiene combinador con hover (article:hover .article-title)', () => {
    if (!css) return;
    expect(css).toMatch(/article:hover\s+\.article-title\s*\{[^}]*\}/);
  });

  // Tests de validación de sintaxis
  test('CSS tiene sintaxis válida (llaves balanceadas)', () => {
    if (!css) return;
    const openBraces = (css.match(/\{/g) || []).length;
    const closeBraces = (css.match(/\}/g) || []).length;
    expect(openBraces).toBe(closeBraces);
  });

  // Tests de completitud
  test('CSS contiene al menos 20 reglas con combinadores', () => {
    if (!css) return;
    const combinatorRules = css.match(/[^}]*[\s>+~,][^{]*\{[^}]*\}/g) || [];
    expect(combinatorRules.length).toBeGreaterThanOrEqual(20);
  });

  test('CSS utiliza todos los tipos de combinadores requeridos', () => {
    if (!css) return;
    
    // Verificar combinador descendiente (espacio)
    expect(css).toMatch(/\w+\s+\w+\s*\{[^}]*\}/);
    
    // Verificar combinador hijo directo (>)
    expect(css).toMatch(/>\s*\w+\s*\{[^}]*\}/);
    
    // Verificar combinador hermano adyacente (+)
    expect(css).toMatch(/\+\s*\w+\s*\{[^}]*\}/);
    
    // Verificar combinador hermanos generales (~)
    expect(css).toMatch(/~\s*[\w\.\-\[\]"'=:]+\s*\{[^}]*\}/);
    
    // Verificar agrupación (,)
    expect(css).toMatch(/,\s*\w+\s*\{[^}]*\}/);
  });

  // Test de estructura HTML completa
  test('HTML contiene toda la estructura requerida', () => {
    if (!html) return;
    
    // Verificar elementos principales
    expect(html).toMatch(/<header[^>]*>[\s\S]*?<\/header>/);
    expect(html).toMatch(/<section[^>]*class=["'][^"']*hero-section[^"']*["'][^>]*>[\s\S]*?<\/section>/);
    expect(html).toMatch(/<section[^>]*class=["'][^"']*content-section[^"']*["'][^>]*>[\s\S]*?<\/section>/);
    expect(html).toMatch(/<footer[^>]*>[\s\S]*?<\/footer>/);
    
    // Verificar clases específicas
    expect(html).toMatch(/class=["'][^"']*logo[^"']*["']/);
    expect(html).toMatch(/class=["'][^"']*main-nav[^"']*["']/);
    expect(html).toMatch(/class=["'][^"']*featured-article[^"']*["']/);
    expect(html).toMatch(/class=["'][^"']*sidebar[^"']*["']/);
    expect(html).toMatch(/class=["'][^"']*social-links[^"']*["']/);
  });

  // Test de efectos visuales específicos
  test('CSS aplica estilos diferenciados usando combinadores', () => {
    if (!css) return;
    
    // Verificar que los combinadores realmente aplican estilos diferentes
    const rules = css.match(/[^}]*\{[^}]*\}/g) || [];
    const combinatorRules = rules.filter(rule => 
      rule.includes(' ') || rule.includes('>') || rule.includes('+') || 
      rule.includes('~') || rule.includes(',')
    );
    
    expect(combinatorRules.length).toBeGreaterThan(15);
    
    // Verificar que hay propiedades CSS en las reglas
    const hasStyles = combinatorRules.some(rule => 
      rule.includes('color') || rule.includes('background') || 
      rule.includes('margin') || rule.includes('padding') ||
      rule.includes('font') || rule.includes('border')
    );
    
    expect(hasStyles).toBe(true);
  });
});
