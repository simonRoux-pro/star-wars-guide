// Persistance locale du suivi et des filtres (localStorage).
// Tout est protégé par try/catch : la page reste utilisable
// si le stockage est désactivé (navigation privée, iframe sandboxée...).

const KEY = 'sw-guide-v1';
const FILTER_KEY = `${KEY}-f`;

export const DEFAULT_FILTERS = { fm: 'all', ty: 'all', ss: 'all', so: 'chrono', q: '', nc: false };

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible : on garde l'état en mémoire */
  }
}

export function createStore() {
  const status = read(KEY, {});
  const filters = { ...DEFAULT_FILTERS, ...read(FILTER_KEY, {}) };

  return {
    filters,
    statusOf: id => status[id] || 'todo',
    setStatus(id, value) {
      if (value === 'todo') delete status[id];
      else status[id] = value;
      write(KEY, status);
    },
    setFilter(name, value) {
      filters[name] = value;
      write(FILTER_KEY, filters);
    },
  };
}
