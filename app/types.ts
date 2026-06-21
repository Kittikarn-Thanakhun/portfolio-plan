export type ProgramStatus = "normal" | "maybe-ineligible";

export interface Program {
  name: string;
  url: string;
  note?: string;
  status: ProgramStatus;
}

export interface University {
  name: string;
  shortName?: string;
  location?: string;
  programs: Program[];
  universityNote?: string;
  tcasUrl?: string;
}

export interface Round {
  label: string;
  shortLabel: string;
  universities: University[];
}
