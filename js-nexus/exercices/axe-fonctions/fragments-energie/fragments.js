// @ts-check

/**
 * Additionne un nombre variable de fragments d'énergie.
 */
export function sumFragments(...fragments) {
  let y = 0;
  for (let x of fragments) {
    y += x;
  }
  return y;
}

/**
 * Compte le nombre de fragments reçus.
 */
export function countFragments(...fragments) {
  let y = 0;
  for (let x of fragments) {
    y++;
  }
  return y;
}

/**
 * Calcule la moyenne des fragments reçus.
 */
export function averageFragments(...fragments) {
  let y = 0;
  for (let x of fragments) {
    y = fragments.length / 2;
  }
  return fragments[y];
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
export function totalWithBase(base, ...fragments) {
  // TODO
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
export function formulaLabel(name, ...values) {
  // TODO
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
export function prepareMixture(name, ...values) {
  // TODO
}
