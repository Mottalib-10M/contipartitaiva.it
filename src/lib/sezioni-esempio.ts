/** Sections d'exemple chiffré du corps (« Il caso di Luca », « Esempio ») : rendues dans <Exemple>, qui se replie à la
 *  première saisie dans l'outil (trame 2026-11-27, défauts 41, 44). Les autres sections restent du HTML brut. */
const TITRE = /^<h2>([^<]*)<\/h2>/;
// Un titre « Terme : … » porte le mot-clé de la page (check-motcle exige un H2) : il reste un vrai H2.
const EST_EXEMPLE = /^[^:]*(Luca|^Esempio$|^Example$)[^:]*$/;
export const sezioni = (html: string): Array<{ titre?: string; html: string }> =>
  html.split(/(?=<h2>)/).map((s) => {
    const m = s.match(TITRE);
    return m && EST_EXEMPLE.test(m[1]) ? { titre: m[1], html: s.slice(m[0].length) } : { html: s };
  });
