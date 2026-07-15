import type { Disease } from "../types/disease";

export const diseases: Disease[] = [
  {
    id: "sickle-cell",
    name: "Sickle Cell Disease",
    category: "Blood disorder",
    summary:
      "A single amino acid change in hemoglobin can cause red blood cells to become rigid and sickle-shaped.",

    gene: "HBB",
    protein: "Beta-globin",
    inheritance: "Autosomal recessive",
    affectedPopulation: "Millions affected worldwide",

    healthySequence: "VHLTPEEKSAVTALWGKVNV",
    mutantSequence: "VHLTPVEKSAVTALWGKVNV",
    pdbId: "2HBS",

    mutation: {
      from: "E",
      to: "V",
      position: 6,
      type: "Missense mutation",
      effect:
        "Hemoglobin molecules may stick together when oxygen levels are low.",
      importance:
        "This can make red blood cells rigid and block blood flow.",
    },

    impacts: [
      {
        title: "Anemia",
        description:
          "Sickle cells break down faster than healthy red blood cells.",
      },
      {
        title: "Pain episodes",
        description:
          "Rigid cells can block small blood vessels and cause severe pain.",
      },
      {
        title: "Reduced oxygen delivery",
        description:
          "Fewer healthy red blood cells can reduce oxygen reaching the body.",
      },
      {
        title: "Organ complications",
        description:
          "Blocked blood flow can affect organs such as the brain, lungs, and kidneys.",
      },
    ],
  },
];