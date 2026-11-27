import { describe, it, expect } from 'vitest';
import { sezioni } from './sezioni-esempio';
describe('sezioni', () => {
  it('isole la section de Luca, garde le reste', () => {
    const s = sezioni('<p>a</p><h2>Regole</h2><p>b</p><h2>Il caso di Luca</h2><p>c</p><h2>Fine</h2><p>d</p>');
    expect(s.map((x) => x.titre ?? '')).toEqual(['', '', 'Il caso di Luca', '']);
    expect(s[2].html).toBe('<p>c</p>');
    expect(s.map((x) => (x.titre ? `<h2>${x.titre}</h2>` : '') + x.html).join('')).toBe('<p>a</p><h2>Regole</h2><p>b</p><h2>Il caso di Luca</h2><p>c</p><h2>Fine</h2><p>d</p>');
  });
});
