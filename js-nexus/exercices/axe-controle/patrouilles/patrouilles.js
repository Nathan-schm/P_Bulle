// @ts-check

/**
 * Additionne les numéros de ronde de 1 au nombre indiqué.
 * @param {*} numberOfRounds
 */
export function sumRounds(numberOfRounds) {
  let y = 0;
  for (let x = 0; x <= numberOfRounds; x++) {
    y += x;
  }

  return y;
}

/**
 * Compte le nombre de caractères d'un code.
 * @param {*} code
 */
export function countSymbols(code) {
  let y = 0;
  for (let x of code) {
    y++;
  }
  return y;
}

/**
 * Compte le nombre de caractères `X` dans un code.
 * @param {*} code
 */
export function countX(code) {
  let y = 0;
  for (let X of code) {
    if (X == "X") y++;
  }
  return y;
}

/**
 * Calcule le nombre de tours complets possibles avant épuisement de l'énergie.
 * @param {*} energy
 * @param {*} consumption
 */
export function turnsBeforeEmpty(energy, consumption) {
  let y = 0;
  while (energy >= 0) {
    if (energy - consumption < 0) break;
    energy = energy - consumption;
    y++;
  }
  return y;
}

/**
 * Retourne la première ronde pour laquelle le total dépasse une limite.
 * @param {*} limit
 */
export function firstRoundAbove(limit) {
  let x = 0;
  let y = 0;

  while (y <= limit) {
    x++;
    y += x;
  }
  return x;
}
