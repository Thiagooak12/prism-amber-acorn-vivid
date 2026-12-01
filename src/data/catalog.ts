import type { Lesson, Question, Subject } from "./types";
import { atualidades } from "./atualidades";
import { etica } from "./etica";
import { gestao } from "./gestao";
import { infoBasica } from "./info-basica";
import { portugues } from "./portugues";
import { questoes } from "./questoes";
import { raciocinio } from "./raciocinio";
import { redes } from "./redes";
import { seguranca } from "./seguranca";
import { sistemas } from "./sistemas";
import { suporte } from "./suporte";

export const materias: Subject[] = [
  portugues,
  infoBasica,
  raciocinio,
  atualidades,
  etica,
  suporte,
  sistemas,
  redes,
  seguranca,
  gestao,
];

export const banco: Question[] = questoes;

export function getMateria(id: string): Subject | undefined {
  return materias.find((item) => item.id === id);
}

export function getAula(materiaId: string, aulaId: string): { materia: Subject; aula: Lesson; index: number } | undefined {
  const materia = getMateria(materiaId);
  if (!materia) return undefined;
  const index = materia.lessons.findIndex((item) => item.id === aulaId);
  if (index < 0) return undefined;
  return { materia, aula: materia.lessons[index], index };
}

export function allLessons(): { materia: Subject; aula: Lesson }[] {
  return materias.flatMap((materia) => materia.lessons.map((aula) => ({ materia, aula })));
}

export function questionsBySubject(subjectId: string): Question[] {
  return banco.filter((item) => item.subjectId === subjectId);
}

export const plano = [
  {
    id: "s1",
    semana: "Semana 1",
    foco: "Estação e chamado",
    itens: ["Componentes, preventiva e diagnóstico", "Windows 10/11 de suporte", "Registro de chamado e patrimônio"],
  },
  {
    id: "s2",
    semana: "Semana 2",
    foco: "Rede e diretório",
    itens: ["IPv4, DNS, DHCP e protocolos", "Switch, VLAN e diagnóstico", "Active Directory, grupos e permissões"],
  },
  {
    id: "s3",
    semana: "Semana 3",
    foco: "Segurança e sala técnica",
    itens: ["CIA, MFA e phishing", "Backup completo, incremental e diferencial", "Firewall, VPN e rotina de CPD"],
  },
  {
    id: "s4",
    semana: "Semana 4",
    foco: "Serviço, dado e norma",
    itens: ["Nuvem, SQL e central de serviços", "Improbidade, LAI, anticorrupção e processo", "Resolução CFF 724/2022"],
  },
  {
    id: "s5",
    semana: "Semana 5",
    foco: "Base comum",
    itens: ["Interpretação, crase e redação oficial", "Raciocínio: conectivos, conjuntos e contagem", "Noções de informática e suítes"],
  },
  {
    id: "s6",
    semana: "Semana 6",
    foco: "Fechamento",
    itens: ["Simulado comentado e revisão dos erros", "Discursiva com tema de atualidade", "Releitura das pegadinhas marcadas"],
  },
] as const;

export const atividades = [
  { titulo: "Helpdesk", texto: "Registrar, analisar e resolver chamado de hardware, software e rede, e orientar o usuário." },
  { titulo: "Estação e periférico", texto: "Instalar e atualizar sistema e software; manutenção preventiva e corretiva; troca de HD, memória, placa." },
  { titulo: "Rede", texto: "Switch gerenciável, ponto de acesso, falha de conexão, regras básicas de firewall e apoio a bloqueio ou liberação de acesso." },
  { titulo: "Identidade", texto: "Conta, grupo e permissão no Active Directory, e-mail, impressora e primeiro acesso." },
  { titulo: "Continuidade", texto: "Backup, integridade da cópia, controle de mídia e acompanhamento de serviço em servidor quando solicitado." },
  { titulo: "CPD e evento", texto: "Rack, cabeamento, energia, temperatura e umidade; montagem de sala e videoconferência, inclusive fora da sede." },
  { titulo: "Sistemas do CRF", texto: "Apoio aos ambientes de desenvolvimento, teste, homologação e produção, e suporte aos sistemas da gerência." },
  { titulo: "Administração", texto: "Inventário, suprimento, acionamento de fornecedor, relatório operacional e registro do que foi feito." },
];

export type SearchHit =
  | { kind: "aula"; materiaId: string; aulaId: string; title: string; kicker: string }
  | { kind: "questao"; id: string; title: string; kicker: string };

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function searchContent(query: string): SearchHit[] {
  const needle = fold(query.trim());
  if (needle.length < 2) return [];
  const results: SearchHit[] = [];

  for (const materia of materias) {
    for (const aula of materia.lessons) {
      const blob = fold([aula.title, aula.edital, ...aula.blocks.map((block) => JSON.stringify(block))].join(" "));
      if (!blob.includes(needle)) continue;
      results.push({
        kind: "aula",
        materiaId: materia.id,
        aulaId: aula.id,
        title: aula.title,
        kicker: materia.title,
      });
    }
  }

  for (const question of banco) {
    const materia = getMateria(question.subjectId);
    if (!fold(`${question.stem} ${question.explain}`).includes(needle)) continue;
    results.push({
      kind: "questao",
      id: question.id,
      title: question.stem,
      kicker: materia ? `Questão · ${materia.title}` : "Questão",
    });
  }

  return results.slice(0, 12);
}
