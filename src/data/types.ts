export type Block =
  | { kind: "h"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "note"; tone: "dica" | "prova" | "cuidado" | "lei"; title: string; text: string }
  | { kind: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { kind: "code"; text: string }
  | { kind: "terms"; items: { t: string; d: string }[] };

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  edital: string;
  blocks: Block[];
};

export type SubjectGroup = "basico" | "especifico";

export type IconName =
  | "languages"
  | "monitor"
  | "brain"
  | "newspaper"
  | "scale"
  | "wrench"
  | "server"
  | "network"
  | "shield"
  | "cloud";

export type Subject = {
  id: string;
  group: SubjectGroup;
  title: string;
  kicker: string;
  summary: string;
  icon: IconName;
  edital: string[];
  lessons: Lesson[];
};

export type Question = {
  id: string;
  subjectId: string;
  stem: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
};
