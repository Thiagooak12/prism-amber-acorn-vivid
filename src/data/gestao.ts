import type { Subject } from "./types";

export const gestao: Subject = {
  id: "gestao",
  group: "especifico",
  title: "Nuvem, dados e serviços",
  kicker: "Específico do cargo 202",
  icon: "cloud",
  summary:
    "IaaS, PaaS e SaaS sem marketing; SQL suficiente para conferir um cadastro; e a língua da central de serviços: incidente, requisição, problema e mudança.",
  edital: [
    "IaaS, PaaS, SaaS e nuvem pública, privada e híbrida",
    "Banco relacional, chaves e consulta SQL de conferência",
    "Central de serviços, catálogo, SLA, incidente, requisição, problema e mudança",
  ],
  lessons: [
    {
      id: "nuvem",
      title: "Modelos de serviço e de implantação",
      minutes: 14,
      edital: "Item 1",
      blocks: [
        {
          kind: "p",
          text: "Nuvem é o uso de recurso de TI (servidor, disco, aplicação) como serviço, pela rede, em geral com cobrança pelo uso e com a operação pesada nas mãos de um provedor. O edital pede os três modelos de serviço e os três de implantação, mais o suporte ao usuário que acessa isso.",
        },
        {
          kind: "table",
          caption: "Quem administra o quê",
          headers: ["Modelo", "O provedor entrega", "O órgão ainda cuida", "Exemplo de cara"],
          rows: [
            ["IaaS", "Máquina, rede e disco virtuais", "Sistema operacional, patch, aplicação e dado", "Servidor virtual no provedor"],
            ["PaaS", "Plataforma para rodar aplicação", "A aplicação e os dados dela", "Ambiente de publicação de sistema"],
            ["SaaS", "O software pronto", "Conta, permissão e o uso correto", "E-mail e editor na nuvem, sistema oferecido como site"],
          ],
        },
        {
          kind: "p",
          text: "Responsabilidade compartilhada: quanto mais “pronto” o modelo, menos patch de sistema o órgão instala e mais a configuração da conta importa. No SaaS, a falha típica não é disco cheio no servidor — é licença, MFA, compartilhamento aberto e perfil sem permissão. No IaaS, a máquina virtual desatualizada é problema do órgão, não “culpa da nuvem”.",
        },
        {
          kind: "table",
          headers: ["Implantação", "Onde roda", "Quando faz sentido"],
          rows: [
            ["Pública", "Infraestrutura do provedor, compartilhada entre clientes", "E-mail, reunião, sistema que o contrato aceita fora de casa"],
            ["Privada", "Recurso dedicado ao órgão, no seu CPD ou num provedor exclusivo", "Dado e sistema que a regra manda ficar sob controle direto"],
            ["Híbrida", "As duas, ligadas", "Arquivo interno com autenticação no diretório, e correio na nuvem"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Suporte ao usuário de nuvem: conferir licença, redefinir MFA sem desligar o único fator sem procedimento, testar em outro navegador, distinguir “serviço fora do ar para todo mundo” de “só esta conta”. Página de status do provedor entra no chamado.",
            "Ambiente de desenvolvimento, teste, homologação e produção, citados no edital, não compartilham base. Homologação é onde o usuário confere antes de ir para a produção. Testar direto em produção é como ensaiar a plenária no voto oficial.",
            "Dado na nuvem continua sendo dado do órgão. O contrato e a lei dizem onde ele pode morar. “Subi a planilha no meu Drive pessoal porque é mais rápido” tira o dado da governança.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Não troque as siglas",
          text: "SaaS não é “servidor como serviço”. Servidor virtual é IaaS. Plataforma para publicar código é PaaS. Aplicação pronta no navegador é SaaS. A alternativa inverte as três de propósito.",
        },
      ],
    },
    {
      id: "sql",
      title: "Banco relacional e SQL de conferência",
      minutes: 16,
      edital: "Item 2",
      blocks: [
        {
          kind: "p",
          text: "Banco relacional guarda dados em tabelas. Cada linha é um registro; cada coluna é um atributo. A chave primária identifica a linha sem repetir e sem ficar nula: o número de inscrição, o patrimônio, o id do chamado. A chave estrangeira é o valor, nesta tabela, que aponta para a primária de outra: o chamado guarda o id do equipamento.",
        },
        {
          kind: "code",
          text: "equipamento                    chamado\n-------------------------          --------------------------\nid_equip  PK  patrimonio          id_chamado PK\nmodelo                          id_equip   FK → equipamento\nsetor                           aberto_em\n                                    sintoma",
        },
        {
          kind: "p",
          text: "Relação um-para-muitos: um equipamento tem vários chamados; cada chamado aponta para um equipamento. Muitos-para-muitos (usuário e sistema, quando um usuário acessa vários e um sistema tem vários usuários) vira uma terceira tabela. A prova de noção raramente passa disso.",
        },
        { kind: "h", text: "Consultas que conferem dado" },
        {
          kind: "p",
          text: "SQL de conferência não é para alterar produção. SELECT lê. UPDATE, DELETE e DROP mudam ou destroem. No cargo, a rotina segura é ler, exportar o que a gerência pediu e deixar alteração para quem desenvolve o sistema, em ambiente adequado.",
        },
        {
          kind: "code",
          text: "-- chamados abertos de um setor, do mais novo ao mais antigo\nSELECT id_chamado, sintoma, aberto_em\nFROM chamado\nWHERE status = 'aberto' AND setor = 'Fiscalização'\nORDER BY aberto_em DESC;\n\n-- quantos equipamentos por setor\nSELECT setor, COUNT(*) AS total\nFROM equipamento\nGROUP BY setor;\n\n-- chamado com o modelo do equipamento (só os que têm equipamento)\nSELECT c.id_chamado, e.patrimonio, e.modelo\nFROM chamado c\nINNER JOIN equipamento e ON e.id_equip = c.id_equip;",
        },
        {
          kind: "ul",
          items: [
            "WHERE filtra linha antes de agrupar. HAVING filtra grupo depois do GROUP BY. “Setores com mais de 10 equipamentos” usa HAVING COUNT(*) > 10.",
            "INNER JOIN traz só o par que existe dos dois lados. Chamado sem equipamento fica de fora. LEFT JOIN mantém a tabela da esquerda mesmo sem par: serve para achar chamado órfão.",
            "COUNT(*) conta linhas. COUNT(coluna) ignora nulo nessa coluna. A diferença cai em prova.",
            "Aspas simples marcam texto. Número vai sem aspas. Data depende do banco; não invente formato se a ferramenta já mostra o campo.",
            "NULL não é zero e não é texto vazio. Comparação “= NULL” não funciona como se espera; usa-se IS NULL.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Consulta em produção",
          text: "Um SELECT mal escrito em tabela grande pode travar o sistema do expediente. Sem índice e sem filtro, “só vou olhar” vira incidente. Peça a visão ou o relatório pronto. Se for imperativo consultar, filtre pela chave, limite as linhas e faça fora do horário de pico, com ciência de quem administra o banco.",
        },
      ],
    },
    {
      id: "itsm",
      title: "Central de serviços e o ciclo do chamado",
      minutes: 14,
      edital: "Item 3",
      blocks: [
        {
          kind: "p",
          text: "Gestão de serviços de TI organiza o que a área entrega para a atividade-fim — no CRF, a fiscalização e o atendimento a profissionais, técnicos e estabelecimentos. O vocabulário abaixo é o que provas chamam de noção de ITIL, mesmo quando o edital não usa a sigla.",
        },
        {
          kind: "terms",
          items: [
            { t: "Central de serviços", d: "Ponto único de contato. O usuário não escolhe o técnico de corredor: registra, e a central distribui. Evita pedido perdido no chat pessoal." },
            { t: "Catálogo", d: "A lista do que pode ser pedido, com pré-requisito e prazo. “Instalar o editor padrão” está no catálogo. “Criar um sistema novo até sexta” não é item de catálogo." },
            { t: "SLA", d: "Acordo de nível de serviço: meta combinada, por exemplo tempo para iniciar um chamado crítico. Não é a mesma coisa que o tempo que o técnico acha razoável." },
            { t: "Incidente", d: "Interrupção ou degradação não planejada. A impressora do protocolo parou." },
            { t: "Requisição", d: "Pedido padrão de algo previsto. Um mouse novo, um acesso já catalogado, a instalação de um software homologado." },
            { t: "Problema", d: "A causa de um ou mais incidentes. Três quedas do mesmo switch na semana deixam de ser três azar e viram um problema com causa para eliminar." },
            { t: "Mudança", d: "Alteração controlada: trocar o switch de núcleo, atualizar o sistema do conselho, mudar uma regra de firewall permanente." },
          ],
        },
        {
          kind: "p",
          text: "Prioridade combina impacto e urgência. Alto impacto e alta urgência passam na frente. Muita urgência emocional com impacto mínimo não fura a fila de quem parou o atendimento ao público. O técnico explica a ordem; não discute no grito e não fura no silêncio.",
        },
        {
          kind: "table",
          headers: ["Situação", "Classifique como", "Por quê"],
          rows: [
            ["O sistema de inscrição está fora do ar", "Incidente", "Serviço que deveria funcionar degradou"],
            ["Novo farmacêutico pede acesso já previsto ao sistema", "Requisição", "Pedido padrão, não é falha"],
            ["O sistema cai toda segunda 8h", "Problema (além dos incidentes)", "Há causa repetida para investigar"],
            ["Atualizar esse sistema na sexta à noite", "Mudança", "Alteração planejada, com volta atrás"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Mudança padrão é pré-aprovada e de baixo risco (trocar toner homologado, talvez). Mudança normal passa por avaliação. Mudança emergencial existe para incidente grave e, ainda assim, se documenta depois.",
            "Plano de retorno: o que fazer se a mudança piorar. Sem retorno, a mudança não está pronta.",
            "Escalar não é confessar derrota. Escalar é levar a quem tem ferramenta ou alçada, com o histórico. Pular nível sem registro deixa dois técnicos na mesma máquina.",
            "Encerrar com confirmação do usuário. Solução de contorno (workaround) devolve o trabalho enquanto o problema de fundo segue aberto. Não se fecha o problema só porque hoje voltou a imprimir com a impressora emprestada.",
            "Relatório operacional que a gerência pede — volume de chamados, tempo, reincidência, equipamento que mais falha — sai dessa base. Sem registro não há relatório; há opinião.",
          ],
        },
        {
          kind: "note",
          tone: "dica",
          title: "O cargo no meio do fluxo",
          text: "O edital mistura ajuda de desenvolvimento (ambientes de teste e homologação, suporte aos sistemas feitos pela gerência) com operação. O técnico prepara o ambiente, reproduz o erro com passo claro e devolve fato. Não altera código de produção “para ajudar” nem publica versão porque o usuário pediu na recepção.",
        },
      ],
    },
  ],
};
