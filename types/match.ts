export interface Main {
  status: string;
  response: Response;
}

export interface Response {
  matches: Match[];
}

export interface Match {
  id: number;
  leagueId: number;
  time: string;
  home: Team;
  away: Team;
  eliminatedTeamId: null;
  statusId: number;
  tournamentStage: string;
  status: Status;
  timeTS: number;
}

export interface Team {
  id: number;
  score: number;
  name: string;
  longName: string;
}

export interface Status {
  utcTime: string; // diganti dari Date → string, karena API kirim ISO string
  halfs: Halfs;
  periodLength: number;
  started: boolean;
  cancelled: boolean;
  finished: boolean;
  aggregatedStr?: string;
  reason?: Reason;
}

export interface Halfs {}

export interface Reason {
  short: string;
  shortKey: string;
  long: string;
  longKey: string;
}
