// @ts-check

import { isValidElement } from "react";

/**
 * Valide une quantité d'énergie.
 * @param {*} energy
 * @returns
 */
export function validateEnergy(energy) {
  if (energy < 0) throw new Error("Énergie invalide");
  else return energy;
}

/**
 * Vérifie une énergie sans propager l'exception.
 * @param {*} energy
 */
export function safeEnergyCheck(energy) {
  try {
    validateEnergy(energy);
    return "Énergie valide";
  } catch {
    return "Énergie invalide";
  }
}

/**
 * Valide un code de porte autorisé.
 * @param {*} code
 */
export function validateGateCode(code) {
  switch (code) {
    case "ALPHA":
      return "ALPHA";
    case "BETA":
      return "BETA";
    case "OMEGA":
      return "OMEGA";
    case "DELTA":
      throw new Error("Code inconnu");
  }
}

/**
 * Vérifie un code de porte sans propager l'exception.
 * @param {*} code
 */
export function safeGateCheck(code) {
  try {
    validateGateCode(code);
    return "Code accepté";
  } catch (error) {
    return "Code refusé";
  }
}

/**
 * Compte les tentatives valides représentées par `A` ou `B`.
 * @param {*} text
 */
export function countValidAttempts(text) {
  for (let X of text) {
    if ((X = "A")) isValidElement;
    if ((X = "B")) isValidElement;
  }
}

/**
 * Compte les tentatives effectuées jusqu'au troisième `X` ou à la fin.
 */
export function attemptsBeforeLock(sequence) {
  // TODO
}
