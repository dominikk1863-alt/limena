export type Level = 'error' | 'warning' | 'hint';

export interface Rule {
  id: string;
  level: Level;
}

/** First group of rules from docs/METODA.md. Checks and messages arrive in stage 3. */
export const rules: readonly Rule[] = [
  { id: 'R01', level: 'error' },
  { id: 'R02', level: 'error' },
  { id: 'R03', level: 'error' },
  { id: 'R04', level: 'warning' },
  { id: 'R05', level: 'warning' },
  { id: 'R06', level: 'error' },
  { id: 'R07', level: 'error' },
  { id: 'R08', level: 'warning' },
  { id: 'R09', level: 'warning' },
  { id: 'R10', level: 'hint' },
  { id: 'R11', level: 'warning' },
  { id: 'R12', level: 'warning' },
  { id: 'R13', level: 'warning' },
  { id: 'R14', level: 'warning' },
  { id: 'R15', level: 'error' },
  { id: 'R16', level: 'warning' },
  { id: 'R17', level: 'hint' },
  { id: 'R18', level: 'warning' },
  { id: 'R19', level: 'error' },
  { id: 'R20', level: 'error' },
];
