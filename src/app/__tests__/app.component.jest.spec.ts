import * as fs from 'fs';
import * as path from 'path';

const template = fs.readFileSync(path.resolve(__dirname, '../app.component.html'), 'utf8');
const component = fs.readFileSync(path.resolve(__dirname, '../app.component.ts'), 'utf8');
const index = fs.readFileSync(path.resolve(__dirname, '../../index.html'), 'utf8');
const theme = fs.readFileSync(path.resolve(__dirname, '../../theme.css'), 'utf8');
const logo = fs.readFileSync(path.resolve(__dirname, '../../assets/brand/carmen.svg'), 'utf8');

describe('App shell · theme selector', () => {
    it('ofrece un botón accesible para alternar el tema', () => {
        expect(template).toContain('class="theme-toggle"');
        expect(template).toContain('(click)="toggleTheme()"');
        expect(template).toContain('Switch to light theme');
        expect(template).toContain('Switch to dark theme');
        expect(template).toContain("theme === 'dark' ? 'pi-sun' : 'pi-moon'");
    });

    it('el componente usa ThemeService y expone theme$', () => {
        expect(component).toContain('ThemeService');
        expect(component).toContain('public theme$: Observable<Theme>');
        expect(component).toContain('this.themeService.toggle()');
    });

    it('el tema se aplica antes del primer pintado', () => {
        expect(index).toContain("localStorage.getItem(key)");
        expect(index).toContain("document.documentElement.setAttribute('data-theme', theme)");
        expect(index).toContain("prefers-color-scheme: dark");
    });

    it('el modo oscuro cubre los tooltips y no conserva el estado vacío', () => {
        expect(theme).not.toContain('parts-empty-state');
        expect(theme).toContain("html[data-theme='dark'] body .p-tooltip .p-tooltip-text");
        expect(theme).toContain('background: #2f2a24 !important');
    });

});

describe('App shell · brand', () => {
    it('usa el wordmark de Carmen como marca decorativa', () => {
        expect(template).toContain('src="assets/brand/carmen.svg"');
        expect(template).toContain('alt=""');
        expect(template).toContain('aria-hidden="true"');
        expect(logo).toContain('fill="#ffffff"');
    });

    it('muestra el lockup de marca, descriptor y versión', () => {
        expect(template).toContain('class="brand-name">Carmen</span>');
        expect(template).toContain('class="brand-tagline">The harmonic sequencer</span>');
        expect(template).toContain('class="brand-version">Version {{ appVersion }}</span>');
    });

    it('toma la versión de package.json y no la hardcodea', () => {
        expect(component).toContain("import { version as packageVersion } from '../../package.json';");
        expect(component).toContain('public readonly appVersion = packageVersion;');
        expect(template).not.toMatch(/Version \d+\.\d+\.\d+/);
    });

    it('mantiene la paleta fija del wordmark en ambos temas', () => {
        expect(theme).not.toContain("html[data-theme='dark'] .brand-logo");
        expect(theme).not.toContain('filter: invert(1)');
    });
});
