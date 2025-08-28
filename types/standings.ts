export interface Standing {
  name: string;
  shortName: string;
  id: number;
  pageUrl: string;
  deduction: number | null;
  ongoing: boolean | null;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  scoresStr: string; // contoh: "6-0"
  goalConDiff: number;
  pts: number;
  idx: number; // posisi di klasemen
  qualColor?: string; // warna highlight, opsional
}

export interface StandingsResponse {
  response: {
    standing: Standing[];
  };
}
