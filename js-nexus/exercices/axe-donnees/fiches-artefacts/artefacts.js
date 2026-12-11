// @ts-check

/**
 * Crée une fiche d'artefact.
 */
export function createArtifact(id, name, power) {
  let arctefact = {
    id: 1,
    name: "Orbe",
    power: 75,
  };
  return arctefact;
}

/**
 * Construit le libellé d'un artefact.
 */
export function artifactLabel(artifact) {
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
export function upgradeArtifact(artifact, bonus) {
  // TODO
}

/**
 * Crée une copie archivée d'un artefact.
 */
export function archiveArtifact(artifact) {
  // TODO
}

/**
 * Convertit un artefact en chaîne JSON.
 */
export function toJson(artifact) {
  // TODO
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
export function fromJson(text) {
  // TODO
}
