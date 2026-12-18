// Logique pure du catalogue : notes, filtres, tri, suggestion.
// Aucun accès au DOM ici, ce qui permet de tester ces fonctions avec Node.

/** Moyenne des notes critiques d'un titre, ou null s'il n'en a pas. */
export function average(title) {
  if (!title.rt.length) return null;
  const sum = title.rt.reduce((acc, [, score]) => acc + score, 0);
  return Math.round(sum / title.rt.length);
}

/**
 * Filtre et trie les titres.
 * @param {Array} titles catalogue complet
 * @param {object} f filtres { fm, ty, ss, so, q, nc }
 * @param {(id:string)=>string} statusOf statut de visionnage d'un titre
 */
export function filterTitles(titles, f, statusOf) {
  const q = (f.q || '').trim().toLowerCase();
  const list = titles.filter(x =>
    (f.nc || x.c) &&
    (f.ty === 'all' || x.ty === f.ty) &&
    (f.fm === 'all' || (f.fm === 'film') === !!x.k) &&
    (f.ss === 'all' || statusOf(x.id) === f.ss) &&
    (!q || `${x.t} ${x.en || ''} ${x.s}`.toLowerCase().includes(q))
  );
  const sorters = {
    rate: (a, b) => (average(b) ?? -1) - (average(a) ?? -1),
    rel: (a, b) => b.y - a.y,
    chrono: (a, b) => a.o - b.o,
  };
  return list.sort(sorters[f.so] || sorters.chrono);
}

/**
 * Propose quoi regarder : d'abord un titre en cours,
 * sinon un des mieux notés parmi les titres canon pas encore vus.
 * @returns {{title: object, reason: string} | null}
 */
export function suggest(titles, statusOf, random = Math.random) {
  const doing = titles.find(x => statusOf(x.id) === 'doing');
  if (doing) return { title: doing, reason: 'Tu as déjà commencé celui-ci' };
  const todo = titles
    .filter(x => x.c && statusOf(x.id) === 'todo' && average(x) != null)
    .sort((a, b) => average(b) - average(a));
  if (!todo.length) return null;
  const top = todo.slice(0, 4);
  return { title: top[Math.floor(random() * top.length)], reason: 'Suggestion du soir' };
}

/** Progression sur les titres canon. */
export function progress(titles, statusOf) {
  const canon = titles.filter(x => x.c);
  const done = canon.filter(x => statusOf(x.id) === 'done').length;
  return { done, total: canon.length, pct: canon.length ? (done / canon.length) * 100 : 0 };
}
