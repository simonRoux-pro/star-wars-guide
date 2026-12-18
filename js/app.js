// Point d'entrée : rendu de la frise, de la grille et des fiches détaillées.

import { ERAS, TITLES } from './data.js';
import { average, filterTitles, suggest, progress } from './catalog.js';
import { poster, starfield } from './poster.js';
import { createStore } from './store.js';

const $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LABEL = { todo: 'À voir', doing: 'En cours', done: 'Vu' };
const kind = x => x.k ? (x.ty === 'live' ? 'Film' : "Film d'animation") : (x.ty === 'live' ? 'Série live' : 'Série animée');

const store = createStore();
const F = store.filters;

// ---------- Rendu ----------

function renderEras() {
  $('eras').innerHTML = ERAS.map(era => {
    const items = TITLES.filter(x => x.e === era.k).sort((a, b) => a.o - b.o);
    return `<div class="era" style="--c:var(--${era.k})">
      <h3>${era.n}</h3><small>${era.d}</small>
      <ul>${items.map(x => `<li><button class="pill" data-id="${x.id}" data-s="${store.statusOf(x.id)}" type="button">
        <span class="d"></span><span class="n">${esc(x.t)}${x.k ? '<small>Film</small>' : ''}</span><span class="y">${x.y}</span>
      </button></li>`).join('')}</ul>
    </div>`;
  }).join('');
}

function renderGrid() {
  const list = filterTitles(TITLES, F, store.statusOf);
  $('grid').innerHTML = list.map(x => {
    const avg = average(x);
    const s = store.statusOf(x.id);
    const score = avg != null
      ? `<b>${avg}%</b><span>critiques${x.rt.length > 1 ? ', moyenne' : ''}</span>`
      : '<span>Pas de note critique</span>';
    return `<button class="card" data-id="${x.id}" style="--c:var(--${x.e})" type="button">
      ${poster(x)}${s !== 'todo' ? `<span class="tag ${s}">${LABEL[s]}</span>` : ''}
      <div class="b">
        <h3>${esc(x.t)}</h3>
        <span class="m">${kind(x)} · ${esc(x.yr)} · ${esc(x.w)}</span>
        <div class="r">${score}${x.im ? `<span>· IMDb ${x.im}</span>` : ''}</div>
      </div>
    </button>`;
  }).join('');
  $('empty').hidden = list.length > 0;
}

function renderProgress() {
  const p = progress(TITLES, store.statusOf);
  $('pcount').textContent = p.done;
  $('ptotal').textContent = `/ ${p.total} titres canon vus`;
  $('pbar').style.width = `${p.pct}%`;
}

function syncControls() {
  const groups = { fFmt: 'fm', fType: 'ty', fStat: 'ss', fSort: 'so' };
  for (const [group, key] of Object.entries(groups)) {
    for (const b of $(group).querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.v === F[key]);
  }
  $('q').value = F.q;
  $('nc').checked = F.nc;
}

function renderAll() {
  renderEras();
  renderGrid();
  renderProgress();
  syncControls();
}

// ---------- Fiche détaillée ----------

const dlg = $('dlg');
let current = null;

function openDetail(id, tag) {
  const x = TITLES.find(t => t.id === id);
  if (!x) return;
  current = id;
  const era = ERAS.find(e => e.k === x.e);
  const s = store.statusOf(id);
  dlg.style.setProperty('--c', `var(--${x.e})`);
  dlg.innerHTML = `
    <div class="dh">${poster(x, 640, 280)}
      <button class="x" id="dx" type="button" aria-label="Fermer">×</button>
      <div class="lab"><small>${esc(tag || era.n)}</small><h2 id="dt">${esc(x.t)}</h2></div>
    </div>
    <div class="db">
      <div class="facts">
        <span><b>${kind(x)}</b></span>
        <span>Sortie <b>${esc(x.yr)}</b></span>
        <span>Dans l'histoire <b>${esc(x.w)}</b></span>
        <span><b>${esc(x.ep)}</b></span>
        ${x.im ? `<span>IMDb <b>${x.im}/10</b></span>` : ''}
      </div>
      <p>${esc(x.s)}</p>
      <div class="st" id="dst">${['todo', 'doing', 'done'].map(k =>
        `<button data-v="${k}" aria-pressed="${s === k}" type="button">${LABEL[k]}</button>`).join('')}</div>
      ${x.rt.length ? `<div><h3>Note critique${x.k ? '' : ' par saison'}</h3><div class="rows">${x.rt.map(([n, v]) =>
        `<div class="row"><span>${esc(n)}</span><span class="t"><i style="width:${v}%"></i></span><b>${v}%</b></div>`).join('')}</div></div>` : ''}
      <p style="font-size:15px;color:var(--mute)">Où regarder : <a href="https://www.disneyplus.com">Disney+</a></p>
    </div>`;
  if (!dlg.open) dlg.showModal();
}

dlg.addEventListener('click', ev => {
  if (ev.target === dlg || ev.target.id === 'dx') return dlg.close();
  const b = ev.target.closest('#dst button');
  if (b && current) {
    store.setStatus(current, b.dataset.v);
    renderAll();
    for (const o of $('dst').querySelectorAll('button')) o.setAttribute('aria-pressed', o === b);
  }
});
dlg.addEventListener('close', () => { current = null; });

// ---------- Contrôles ----------

const FILTER_GROUPS = { fFmt: 'fm', fType: 'ty', fStat: 'ss', fSort: 'so' };

document.addEventListener('click', ev => {
  const item = ev.target.closest('.card, .pill');
  if (item) return openDetail(item.dataset.id);
  const seg = ev.target.closest('.seg button');
  if (seg) {
    store.setFilter(FILTER_GROUPS[seg.parentElement.id], seg.dataset.v);
    renderAll();
  }
});

$('q').addEventListener('input', e => { store.setFilter('q', e.target.value); renderGrid(); });
$('nc').addEventListener('change', e => { store.setFilter('nc', e.target.checked); renderGrid(); });
$('pick').addEventListener('click', () => {
  const pick = suggest(TITLES, store.statusOf);
  if (pick) openDetail(pick.title.id, pick.reason);
  else openDetail(TITLES[0].id, 'Tout est vu, bravo');
});

starfield($('stars'));
renderAll();
