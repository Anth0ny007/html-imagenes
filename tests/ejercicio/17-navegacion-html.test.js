const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 17: Navegación entre Páginas HTML', () => {
    const baseDir = path.join(__dirname, '../../src/ejercicio-15');
    const indexPath = path.join(baseDir, 'index.html');
    const galeriaPath = path.join(baseDir, 'galeria.html');

    test('el archivo "index.html" debe contener un enlace a "galeria.html"', () => {
        const html = fs.readFileSync(indexPath, 'utf8');
        const dom = new JSDOM(html);
        const link = dom.window.document.querySelector('a[href="galeria.html"]');
        expect(link).not.toBeNull();
    });

    test('el archivo "galeria.html" debe contener un enlace de regreso a "index.html"', () => {
        const html = fs.readFileSync(galeriaPath, 'utf8');
        const dom = new JSDOM(html);
        const link = dom.window.document.querySelector('a[href="index.html"]');
        expect(link).not.toBeNull();
    });
});
