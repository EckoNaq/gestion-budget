// Ce qui rend une série de cours mensuels cohérente, sans réseau : partagé par
// fetch-indices.mjs, qui l'applique, et check-indices.mjs, qui le vérifie.

const round = v => Math.round(v * 10000) / 10000;
const keys = months => Object.keys(months).sort();

// Une division de la part (60 pour 1) change l'échelle du cours, pas la valeur détenue.
// Yahoo l'annonce mais peut ne réajuster que les derniers jours d'avant : la rupture se
// cherche donc à l'entrée du mois de la division, puis un mois plus tôt. Si Yahoo a réajusté
// tout l'historique, il n'y a pas de rupture et rien n'est divisé une seconde fois.
// shortcut: un rapport proche de 1 se confond avec un mois de marché, à revoir si un ETF divise sa part par moins de 1,5.
export function adjustSplits(months, splits) {
  const out = { ...months };
  for (const { month, ratio } of splits) {
    const ks = keys(out), at = ks.filter(k => k < month).length;   // ks.length : division du mois en cours
    for (const i of [at, at - 1]) {
      if (i < 1 || i >= ks.length) continue;
      const step = Math.log(out[ks[i - 1]] / out[ks[i]]);
      if (Math.abs(step - Math.log(ratio)) >= Math.abs(step)) continue;
      for (const k of ks.slice(0, i)) out[k] = round(out[k] / ratio);
      break;
    }
  }
  return out;
}

// Les mois que la source ne sert plus restent, ramenés à l'échelle des cours reçus.
export function mergeMonths(old, months) {
  const common = keys(months).find(k => old[k]), scale = common ? months[common] / old[common] : 1;
  const kept = Object.entries(old).filter(([k]) => !(k in months)).map(([k, v]) => [k, round(v * scale)]);
  return { ...Object.fromEntries(kept), ...months };
}

// Le premier saut impossible, ou null. Depuis 2008, aucun mois des cinq séries ne dépasse
// 20 % : à un facteur 1,4, c'est l'échelle du cours qui a changé, pas le marché.
export function findJump(months) {
  const ks = keys(months);
  for (let i = 1; i < ks.length; i++) {
    const r = months[ks[i]] / months[ks[i - 1]];
    if (!(r < 1.4 && r > 1 / 1.4)) return ks[i - 1] + " → " + ks[i] + " : " + months[ks[i - 1]] + " → " + months[ks[i]];
  }
  return null;
}
