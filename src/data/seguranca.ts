import type { Subject } from "./types";

export const seguranca: Subject = {
  id: "seguranca",
  group: "especifico",
  title: "Segurança e operação",
  kicker: "Específico do cargo 202",
  icon: "shield",
  summary:
    "CIA, acesso, incidente, firewall, VPN, backup de verdade e o CPD: rack, energia, temperatura e o que se anota quando o ar-condicionado para.",
  edital: [
    "Confidencialidade, integridade e disponibilidade",
    "Controle de acesso, permissão, MFA e menor privilégio",
    "Malware, ransomware, phishing e atualização",
    "Firewall, VPN e proteção em trânsito e em repouso",
    "Backup completo, incremental e diferencial",
    "Monitoramento, evento e alerta",
    "Rack, cabeamento, energia, temperatura e umidade",
  ],
  lessons: [
    {
      id: "cia-acesso",
      title: "CIA, acesso e menor privilégio",
      minutes: 14,
      edital: "Itens 1 e 2",
      blocks: [
        {
          kind: "p",
          text: "Os três objetivos cabem em qualquer questão de segurança. Confidencialidade: só quem tem legitimidade lê. Integridade: o dado e o sistema não são alterados sem autorização, e dá para perceber se foram. Disponibilidade: o serviço está utilizável quando o órgão precisa. Cifrar o disco e perder a única chave protege a confidencialidade e destrói a disponibilidade.",
        },
        {
          kind: "table",
          headers: ["Ideia", "Pergunta prática", "Exemplo no CRF"],
          rows: [
            ["Confidencialidade", "Quem mais viu isso?", "Processo ético aberto na tela de quem não é da comissão"],
            ["Integridade", "Alguém alterou sem deixar rastro?", "Planilha de frequência editada por cima, sem versão"],
            ["Disponibilidade", "Se queimar hoje, volta quando?", "Servidor de arquivos sem backup testado"],
          ],
        },
        {
          kind: "terms",
          items: [
            { t: "Autenticação", d: "Provar quem você é. Senha, certificado, biometria." },
            { t: "Autorização", d: "O que esse alguém pode fazer depois de autenticado. São passos diferentes. Entrar no domínio não autoriza o módulo financeiro." },
            { t: "MFA", d: "Dois fatores de naturezas diferentes: algo que se sabe (senha), algo que se tem (celular, token) e algo que se é (biometria). Duas senhas não são MFA." },
            { t: "Menor privilégio", d: "O mínimo de acesso para a tarefa, pelo mínimo de tempo. Administrador permanente na estação de atendimento fere o princípio." },
          ],
        },
        {
          kind: "ul",
          items: [
            "Conta nominal. Conta compartilhada “recepcao01” não diz quem agiu e não se desliga quando alguém sai do setor.",
            "Desligue o acesso no mesmo dia da saída. Conta órfã é o achado mais comum de auditoria.",
            "Revisão periódica: grupo que a pessoa acumulou em três setores e nunca perdeu.",
            "Senha longa vale mais que troca frenética que empurra o usuário para o papel colado no monitor. A política do órgão é a que se aplica; o técnico não inventa exceção “só desta vez”.",
          ],
        },
      ],
    },
    {
      id: "incidente",
      title: "Malware, phishing e o primeiro atendimento",
      minutes: 14,
      edital: "Item 3",
      blocks: [
        {
          kind: "table",
          headers: ["Nome", "Comportamento", "Primeiro cuidado"],
          rows: [
            ["Vírus", "Gruda num arquivo e depende de alguém executar", "Não abrir o anexo de novo “para confirmar”"],
            ["Worm", "Espalha sozinho pela rede", "Isolar a máquina da rede"],
            ["Trojan", "Entra disfarçado de programa útil", "Fonte do instalador"],
            ["Ransomware", "Cifra arquivos e pede resgate", "Desligar da rede na hora; não pagar por conta própria"],
            ["Spyware", "Observa e envia hábito ou senha", "Trocar senha a partir de outra máquina"],
            ["Rootkit", "Esconde-se no sistema, às vezes abaixo do antivírus", "Pode exigir reinstalar a partir de imagem limpa"],
          ],
        },
        {
          kind: "p",
          text: "Phishing é a mensagem que imita o órgão, o banco ou a gerência para roubar senha ou induzir um pagamento. Spear phishing é a versão mirando uma pessoa, com dado verdadeiro no meio. Vishing é o mesmo por telefone. O texto pode estar certo em português. O erro está no endereço do link, na pressa e no pedido de exceção ao procedimento.",
        },
        {
          kind: "ol",
          items: [
            "Isolar: tire o cabo ou desligue o Wi-Fi. Não desligue a energia às cegas se a gerência ou o procedimento pedirem para preservar evidência — mas, em ransomware ativo cifrando arquivo de rede, cortar a rede é prioridade.",
            "Não se autentica em outros sistemas a partir da máquina suspeita.",
            "Avisa a gerência de TI no canal definido, não num grupo aberto com print de senha.",
            "Registra hora, o que foi clicado, o que se desconectou e quem foi avisado.",
            "Estação se recupera de imagem ou de reinstalação, com atualização em dia, não “porque o antivírus disse que removeu” e pronto, se o caso foi ransomware.",
            "Senhas que passaram por aquela máquina são redefinidas.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Resgate",
          text: "Pagar não garante a chave, financia o crime e pode ter consequência legal. A decisão não é do técnico sozinho. Backup íntegro e separado da rede é o que devolve o órgão ao trabalho.",
        },
        {
          kind: "p",
          text: "Prevenção que o cargo executa: atualizar sistema e suíte, antivírus ou EDR ligado, usuário sem administrador local, macro desabilitada por padrão, e orientação curta — o edital pede orientar o usuário. Uma frase concreta vale mais que cartilha: “o CRF não pede senha por telefone nem por e-mail”.",
        },
      ],
    },
    {
      id: "firewall-vpn",
      title: "Firewall, VPN e cifra",
      minutes: 12,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Firewall filtra tráfego segundo regras. A regra saudável é negar o que não foi permitido. Ordem importa: a primeira regra que casa decide, nos filtros clássicos. Uma liberação larga no topo anula as negações de baixo. O edital fala em regras básicas conforme orientação da gerência: o técnico aplica e documenta a regra pedida; não abre “qualquer” para testar e esquece.",
        },
        {
          kind: "ul",
          items: [
            "Firewall de borda protege a rede do órgão. Firewall da estação protege aquele Windows. Os dois podem bloquear um chamado de “o sistema não abre” sem que o servidor esteja fora.",
            "Liberar porta não é liberar aplicação. Abrir 3389 (área de trabalho remota) para a Internet inteira é incidente esperando acontecer.",
            "Registro da regra: quem pediu, o quê, de qual origem para qual destino, por quanto tempo. Regra temporária tem data para morrer.",
          ],
        },
        {
          kind: "p",
          text: "VPN cria um túnel cifrado entre o equipamento remoto e a rede do órgão, ou entre duas sedes. O usuário passa a “estar dentro” para o que a VPN encaminhar. VPN não substitui senha boa nem antivírus: ela protege o caminho. Split tunnel manda só o tráfego interno pelo túnel; full tunnel manda tudo. Se o sistema interno não abre, confira se a VPN subiu e se aquele destino está no túnel.",
        },
        {
          kind: "table",
          headers: ["Estado do dado", "O que protege", "Exemplo"],
          rows: [
            ["Em trânsito", "TLS (HTTPS, IMAPS) e VPN", "Consulta ao sistema fora da sede"],
            ["Em repouso", "BitLocker, cifra de backup, disco cifrado de servidor", "Notebook furtado na plenária externa"],
          ],
        },
        {
          kind: "p",
          text: "Cifrar não dispensa controle de acesso. Arquivo cifrado que todo mundo abre com a mesma senha colada no chamado está protegido só no papel.",
        },
      ],
    },
    {
      id: "backup",
      title: "Backup que se consegue restaurar",
      minutes: 14,
      edital: "Item 5",
      blocks: [
        {
          kind: "table",
          caption: "Os três tipos do edital",
          headers: ["Tipo", "O que copia", "Restauração", "Uso típico"],
          rows: [
            ["Completo", "Tudo o que está marcado", "Só ele", "Base da semana; demora e ocupa espaço"],
            ["Incremental", "O que mudou desde o último backup, completo ou incremental", "Completo + cada incremental, na ordem", "Janela curta no meio da semana"],
            ["Diferencial", "O que mudou desde o último completo", "Completo + o último diferencial", "Meio-termo de tempo e de espaço"],
          ],
        },
        {
          kind: "code",
          text: "Domingo: completo.\nSegunda a quinta: incremental.\nNa sexta o disco morre.\nRestaura-se o completo de domingo e, em ordem, os incrementais de segunda, terça, quarta e quinta.\nSe o meio da semana fosse diferencial, bastariam o domingo e o diferencial de quinta.",
        },
        {
          kind: "ul",
          items: [
            "Backup no mesmo disco dos dados não é backup. Ransomware que vê a letra da unidade vê a cópia.",
            "Regra 3-2-1, útil mesmo sem estar no edital com esse nome: 3 cópias, 2 mídias diferentes, 1 fora do local. A cópia de fora resolve incêndio e sequestro da sala.",
            "Integridade: conferir log, checksum quando a ferramenta oferecer, e restaurar um arquivo de teste em periodicidade definida. Backup que nunca foi restaurado é hipótese, não cópia.",
            "Mídia se etiqueta: sistema, data, tipo (completo/incremental), responsável e prazo de retenção. Mídia sem etiqueta é mídia perdida.",
            "Retenção não é “guardar para sempre” nem “apagar amanhã”. Segue a tabela do órgão, porque processo e dado funcional têm prazo legal.",
            "Antes de manutenção corretiva em disco, confirme que há cópia. O edital cita expressamente cópia, verificação de integridade e controle de mídia.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Incremental versus diferencial",
          text: "A pegadinha troca a referência. Incremental olha o último backup de qualquer tipo. Diferencial olha só o último completo. Por isso o diferencial cresce ao longo da semana e o incremental tende a ser menor a cada dia. Na restauração, o incremental exige a cadeia inteira; um elo corrompido quebra os seguintes.",
        },
      ],
    },
    {
      id: "cpd",
      title: "Monitorar, registrar e cuidar do CPD",
      minutes: 14,
      edital: "Itens 6 e 7",
      blocks: [
        {
          kind: "p",
          text: "Monitorar, no nível deste cargo, é olhar o que a ferramenta e os sentidos mostram e registrar o desvio: serviço parado, disco enchendo, link da operadora instável, nobreak em bateria, sala quente. Alerta sem registro e sem dono é barulho. Registro sem ação também é. O chamado ou o livro de ocorrência fecha o ciclo.",
        },
        {
          kind: "ul",
          items: [
            "Evento do Windows (Sistema, Aplicativo, Segurança) explica serviço que não sobe e tentativa de logon. Anote o código e a hora, não só “deu erro”.",
            "Painel de nobreak e de ar-condicionado faz parte da ronda. Alarme silenciado sem conserto é a próxima parada.",
            "Capacidade: disco de servidor acima de 85–90% pede ação antes do apagão. Isso é acompanhamento, não alarmismo.",
          ],
        },
        { kind: "h", text: "Sala técnica" },
        {
          kind: "ul",
          items: [
            "Rack organizado: equipamento identificado, cabo com folga e com etiqueta nas duas pontas, fluxo de ar na frente e saída atrás. Cabo cruzando a ventoinha é defeito, não detalhe.",
            "Energia: circuito próprio, nobreak dimensionado para desligar com segurança, não para “aguentar o dia”. Tomada de corredor com béquer de café não alimenta switch de núcleo.",
            "Aterramento existe para o surto ir embora. Adaptador que derruba o terceiro pino anula isso.",
            "Temperatura e umidade se medem e se anotam. Faixa usual de referência para sala de TI fica em torno de 18 °C a 27 °C, com umidade relativa por volta de 40% a 60%. Calor constante mata disco e fonte; umidade muito baixa aumenta estática; muito alta condensa. O número oficial é o que a gerência e o fabricante do equipamento adotarem — o dever do cargo é perceber o desvio e registrar.",
            "Acesso físico: porta fechada, lista de quem entra, visitante acompanhado. Segurança lógica não compensa sala aberta.",
            "Nada de papelão, combustível e estoque de toner fechando a saída de ar. Incêndio de CPD começa em coisa que “ficou ali só hoje”.",
          ],
        },
        {
          kind: "p",
          text: "Organizar o CPD, previsto no edital, inclui a disposição: o que é produção não se mistura com equipamento aguardando baixa. Bancada de manutenção não compartilha a tomada do storage. Quando o ar-condicionado falha fora do expediente, o procedimento escrito diz a quem ligar. Se não houver procedimento, o registro do técnico é o começo dele — e a gerência precisa ver o registro.",
        },
      ],
    },
  ],
};
