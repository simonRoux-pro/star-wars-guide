// Génération d'affiches abstraites en SVG (ciel étoilé, planète, relief).
// Chaque affiche est déterministe : le même identifiant donne toujours la même image.

/** Générateur pseudo-aléatoire (LCG) initialisé à partir d'une chaîne. */
export function seeded(seed) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return () => (h = (h * 1664525 + 1013904223) >>> 0) / 4294967296;
}

/** Affiche SVG d'un titre, à partir de ses deux couleurs `h`. */
export function poster(title, W = 320, H = 200) {
  const r = seeded(title.id);
  const [a, b] = title.h;
  const u = title.id + W; // suffixe unique pour les id de gradients

  let stars = '';
  for (let i = 0; i < 26; i++) {
    stars += `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * H * 0.6).toFixed(1)}" r="${(r() * 1.1 + 0.3).toFixed(2)}" fill="#fff" opacity="${(r() * 0.6 + 0.3).toFixed(2)}"/>`;
  }

  const px = W * (0.25 + r() * 0.5);
  const py = H * (0.28 + r() * 0.18);
  const pr = H * (0.16 + r() * 0.16);
  const ring = r() > 0.6;
  const m1 = H * (0.72 + r() * 0.08);
  const m2 = H * (0.8 + r() * 0.06);

  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070d"/><stop offset="1" stop-color="${a}"/></linearGradient>
    <linearGradient id="p${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
    <clipPath id="c${u}"><circle cx="${px}" cy="${py}" r="${pr}"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g${u})"/>${stars}
  <circle cx="${px}" cy="${py}" r="${pr * 1.6}" fill="${b}" opacity=".12"/>
  <circle cx="${px}" cy="${py}" r="${pr}" fill="url(#p${u})"/>
  <circle cx="${px + pr * 0.45}" cy="${py + pr * 0.35}" r="${pr}" fill="#000" opacity=".45" clip-path="url(#c${u})"/>
  <path d="M${px - pr * 0.75} ${py - pr * 0.45} a${pr} ${pr} 0 0 1 ${pr * 0.6} -${pr * 0.42}" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>
  ${ring ? `<ellipse cx="${px}" cy="${py}" rx="${pr * 1.9}" ry="${pr * 0.38}" fill="none" stroke="${b}" stroke-opacity=".7" stroke-width="2" transform="rotate(-14 ${px} ${py})"/>` : ''}
  <path d="M0 ${m1} C${W * 0.3} ${m1 - 18} ${W * 0.55} ${m1 + 14} ${W} ${m1 - 8} V${H} H0Z" fill="${a}" opacity=".75"/>
  <path d="M0 ${m2} C${W * 0.35} ${m2 + 10} ${W * 0.6} ${m2 - 16} ${W} ${m2 + 4} V${H} H0Z" fill="#05070d" opacity=".85"/>
</svg>`;
}

/** Champ d'étoiles pour le bandeau du haut. */
export function starfield(svg, count = 110) {
  const r = seeded('header');
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `<circle cx="${(r() * 100).toFixed(2)}%" cy="${(r() * 100).toFixed(2)}%" r="${(r() * 1.2 + 0.3).toFixed(2)}" fill="#fff" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`;
  }
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.innerHTML = html;
}
