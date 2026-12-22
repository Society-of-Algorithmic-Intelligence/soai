export type IntelligenceX2027ProgramSession = {
  time: string;
  title: string;
  venue?: string;
  lead?: string;
  speakers?: string[];
};

export type IntelligenceX2027ProgramDay = {
  id: string;
  label: string;
  date: string;
  sessions: IntelligenceX2027ProgramSession[];
};

export const intelligenceX2027Program: IntelligenceX2027ProgramDay[] = [];
