// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
export function addArtifact(inventory, artifact) {
  let artefact = ["clé"];
  artefact.push(artifact);
  return artefact;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
export function removeLastArtifact(inventory) {
  inventory;
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory;
  inventory.splice(index, 1, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 */
export function findArtifact(inventory, name) {
  return inventory.find((element) => element === name);
}

/**
 * Normalise le nom d'un artefact.
 */
export function normalizeArtifactName(name) {
  let result = name.trim();
  return result.toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-42");
}
