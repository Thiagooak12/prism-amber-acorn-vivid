import type { Subject } from "./types";

export const atualidades: Subject = {
  id: "atualidades",
  group: "basico",
  title: "Atualidades",
  kicker: "Somente a prova discursiva do nível médio",
  icon: "newspaper",
  summary:
    "Não cai como decoreba de manchete na objetiva deste cargo. Cai na redação: um tema contemporâneo, um ponto de vista e um texto impessoal e bem encadeado.",
  edital: [
    "Tópicos atuais de recursos hídricos, segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia",
    "Uso restrito à prova discursiva dos cargos de nível médio",
  ],
  lessons: [
    {
      id: "o-que-cai",
      title: "O que a discursiva faz com a atualidade",
      minutes: 12,
      edital: "Cabeçalho do bloco de atualidades",
      blocks: [
        {
          kind: "p",
          text: "O edital limita atualidades à prova discursiva dos cargos de nível médio. Técnico em Informática está nesse grupo. A objetiva cobra o conteúdo listado nas outras matérias; a redação pode cruzar um fato contemporâneo com um problema de administração, de tecnologia ou de serviço público.",
        },
        {
          kind: "ul",
          items: [
            "A banca não premia a manchete decorada. Premia relação de causa, um dado compreendido e uma conclusão compatível com o serviço público.",
            "Opinião cabe, desde que argumentada e impessoal. “Eu acho um absurdo” não é argumento. “A medida tensiona o piso constitucional de saúde porque…” é.",
            "Não invente número. Se não tiver certeza do percentual, descreva a tendência e a fonte de tipo (“órgãos de controle”, “piso constitucional”), sem cifra falsa.",
            "Fuja de partido e de ataque a pessoa. O texto avalia forma e raciocínio, não militância.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Estrutura que cabe em qualquer tema",
          text: "1) Apresente o problema em 4 ou 5 linhas, com o recorte. 2) Desenvolva dois parágrafos de causas ou efeitos, cada um com uma ideia só. 3) Feche com um encaminhamento concreto, compatível com a legalidade e com o papel do Estado — não com uma solução mágica.",
        },
      ],
    },
    {
      id: "eixos",
      title: "Eixos que conversam com o CRF-MG",
      minutes: 16,
      edital: "Lista de áreas do item 1",
      blocks: [
        {
          kind: "p",
          text: "O cargo é numa autarquia de fiscalização da farmácia. Um tema genérico de tecnologia fica mais forte se você mostrar o efeito sobre saúde, dado pessoal, serviço público ou uso de recurso. Estes eixos são estáveis; os exemplos de conjuntura precisam ser revistos na semana da prova em veículo de referência.",
        },
        { kind: "h", text: "Saúde e regulação" },
        {
          kind: "p",
          text: "A Constituição trata a saúde como direito e dever do Estado (art. 196) e organiza o SUS. A União tem piso mínimo de aplicação em saúde, tradicionalmente ligado à receita. Assistência farmacêutica, rastreio de medicamento, combate à falsificação e o trabalho dos conselhos profissionais entram nesse guarda-chuva. Um texto bom não transforma o CRF em hospital: o conselho fiscaliza o exercício e o estabelecimento, não presta a assistência no lugar do SUS.",
        },
        { kind: "h", text: "Economia e gasto público" },
        {
          kind: "p",
          text: "No fim de 2026 o debate fiscal voltou a tocar despesas obrigatórias: pisos de saúde e de educação e emendas de execução obrigatória, dentro do limite de crescimento do gasto da União. O ponto de prova não é apostar se uma PEC “vai passar”. É explicar o conflito: piso protege a área; teto ou limite protege a solvência; os dois são escolhas constitucionais que o Congresso precisa conciliar. Para a educação, o piso federal clássico é parcela da receita de impostos; para a saúde, parcela da receita corrente líquida. Confira o percentual vigente no texto constitucional antes de citar número.",
        },
        { kind: "h", text: "Tecnologia e energia" },
        {
          kind: "ul",
          items: [
            "Serviços digitais do Estado (identidade, peticionamento, teletrabalho) aumentam o alcance e concentram risco: indisponibilidade, vazamento e exclusão de quem não tem conectividade.",
            "Inteligência artificial em serviço público pede responsabilidade sobre o dado de treinamento, o viés e a decisão que continua sendo de um agente público, não “do sistema”.",
            "Data center consome energia e água de resfriamento. Digitalização não é automaticamente sustentável. Eficiência, descarte de eletrônico e vida útil do equipamento são a ponte com a ecologia do edital.",
          ],
        },
        { kind: "h", text: "Ambiente, água, segurança, mobilidade" },
        {
          kind: "p",
          text: "Queimadas, crise hídrica e eventos extremos ligam ecologia a saúde (respiratório, vetor, medicamento sensível à temperatura). Segurança pública e transporte aparecem quando o tema for desigualdade de acesso ao serviço — fila, deslocamento até uma seção do conselho, entrega de medicamento. Relações internacionais cabem em cadeia de suprimento de fármaco, princípio ativo importado e acordo sanitário. Não force o eixo se o comando da redação for outro.",
        },
        {
          kind: "note",
          tone: "dica",
          title: "Rotina de 20 minutos",
          text: "Três vezes por semana, leia uma reportagem longa de veículo com editoria (não um corte de rede social). Anote em quatro linhas: fato, quem decide, quem é afetado, qual o conflito de valores. Esse cartão vira parágrafo de desenvolvimento.",
        },
      ],
    },
    {
      id: "escrever",
      title: "Como escrever a discursiva",
      minutes: 14,
      edital: "Habilidade de síntese e avaliação, item 22.1",
      blocks: [
        {
          kind: "p",
          text: "Discursiva de concurso se perde mais por fuga ao tema e por texto genérico do que por uma vírgula. O comando (“disserte”, “proponha”, “comente o texto motivador”) manda no plano. Leia duas vezes antes de escrever.",
        },
        {
          kind: "ol",
          items: [
            "Sublinhe os verbos do comando e o recorte. Se pediu “desafios da digitalização no serviço público”, não entregue um texto só sobre história da internet.",
            "Faça um plano de cinco linhas no rascunho: tese, argumento 1, argumento 2, encaminhamento.",
            "Primeiro parágrafo: contexto mínimo + tese. Sem “desde os primórdios da humanidade”.",
            "Cada parágrafo do meio: uma frase-tópico, uma explicação, um exemplo ou consequência.",
            "Último parágrafo: retome a tese sem copiar e feche com medida possível (governança, capacitação, transparência, contingência), não com slogan.",
            "Reserve tempo para reler concordância, crase e repetição da mesma palavra três vezes na linha.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "O que zera ou derruba nota",
          text: "Fuga total ao tema, texto identificável (nome, assinatura, marca), desrespeito ao número de linhas, linguagem ofensiva, e cópia integral do texto motivador. Letra ilegível também custa, se a prova for manuscrita. Treine em folha, não só no teclado.",
        },
        {
          kind: "p",
          text: "Há um espaço de treino nesta apostila, na seção Discursiva, com temas prováveis e um roteiro para revelar depois que você escrever. Escrever primeiro e comparar depois vale mais do que ler modelo pronto.",
        },
      ],
    },
  ],
};
