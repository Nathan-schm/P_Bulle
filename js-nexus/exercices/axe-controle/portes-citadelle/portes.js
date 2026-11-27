// @ts-check

/**
 * Retourne le message d'accès correspondant au niveau.
 * @param {*} level
 * @returns
 */
export function accessMessage(level) {
  if (level >= 5) return "Accès autorisé";
  else return "Accès refusé";
}

/**
 * Retourne l'état textuel d'une porte.
 */
export function doorStatus(isOpen) {
  switch (isOpen) {
    case true:
      return "Ouverte";
    case false:
      return "Fermée";
  }
}

/**
 * Retourne le nom de la zone correspondant à un code.
 * @param {*} code
 */
export function zoneName(code) {
  switch (code) {
    case "N":
      return "Les Fondations";
    case "E":
      return "Les Archives";
    case "SE":
      return "La Forge";
    case "SO":
      return "La Citadelle";
    case "O":
      return "La Faille";
    case "X":
      return "Zone inconnue";
  }
}

/**
 * Détermine le niveau d'alerte selon l'énergie disponible.
 * @param {*} energy
 */
export function alertLevel(energy) {
  if (energy < 19) {
    return "CRITIQUE";
  }
  if (energy >= 20 && energy <= 49) {
    return "FAIBLE";
  }
  if (energy >= 50 && energy <= 79) {
    return "STABLE";
  }
  if (energy >= 80) {
    return "OPTIMAL";
  }
}
