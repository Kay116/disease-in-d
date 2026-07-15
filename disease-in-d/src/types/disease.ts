export type MutationInfo = {
  from: string;
  to: string;
  position: number;
  type: string;
  effect: string;
  importance: string;
};

export type ImpactItem = {
  title: string;
  description: string;
};



export type Disease = {
  id: string;
  name: string;
  category: string;
  summary: string;
  gene: string;
  protein: string;
  inheritance: string;
  affectedPopulation: string;
  healthySequence: string;
  mutantSequence: string;
  pdbId: string;
  mutation: MutationInfo;
  impacts: ImpactItem[];
};