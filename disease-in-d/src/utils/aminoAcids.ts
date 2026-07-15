export type AminoAcidInfo = {
  name: string;
  midi: number;
  group: string;
};

export const aminoAcidMap: Record<string, AminoAcidInfo> = {
  A: { name: "Alanine", midi: 57, group: "Nonpolar" },
  C: { name: "Cysteine", midi: 76, group: "Polar" },
  D: { name: "Aspartic acid", midi: 50, group: "Negative" },
  E: { name: "Glutamic acid", midi: 52, group: "Negative" },
  F: { name: "Phenylalanine", midi: 67, group: "Nonpolar" },
  G: { name: "Glycine", midi: 59, group: "Nonpolar" },
  H: { name: "Histidine", midi: 88, group: "Positive" },
  I: { name: "Isoleucine", midi: 64, group: "Nonpolar" },
  K: { name: "Lysine", midi: 84, group: "Positive" },
  L: { name: "Leucine", midi: 62, group: "Nonpolar" },
  M: { name: "Methionine", midi: 69, group: "Nonpolar" },
  N: { name: "Asparagine", midi: 77, group: "Polar" },
  P: { name: "Proline", midi: 65, group: "Nonpolar" },
  Q: { name: "Glutamine", midi: 79, group: "Polar" },
  R: { name: "Arginine", midi: 86, group: "Positive" },
  S: { name: "Serine", midi: 72, group: "Polar" },
  T: { name: "Threonine", midi: 74, group: "Polar" },
  V: { name: "Valine", midi: 60, group: "Nonpolar" },
  W: { name: "Tryptophan", midi: 71, group: "Nonpolar" },
  Y: { name: "Tyrosine", midi: 81, group: "Polar" },
};

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}