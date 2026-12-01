import type { Subject } from "./types";

export const infoBasica: Subject = {
  id: "info-basica",
  group: "basico",
  title: "Noções de Informática",
  kicker: "Conhecimentos básicos — todos os cargos",
  icon: "monitor",
  summary:
    "O bloco comum a todos os cargos. É mais raso que a parte específica do técnico, mas cai hardware, Windows, segurança, dados e as suítes de escritório.",
  edital: [
    "Hardware e software: funcionamento e componentes",
    "Redes: conceitos básicos",
    "Windows 10 e 11",
    "Segurança da informação e malware",
    "Dados: conceitos, atributos, métricas, transformação",
    "Ciência de dados e governança da informação",
    "Power BI, Office, LibreOffice e Google Workspace",
  ],
  lessons: [
    {
      id: "hw-sw",
      title: "Hardware, software e o que cada um faz",
      minutes: 14,
      edital: "Item 1",
      blocks: [
        {
          kind: "p",
          text: "Hardware é a parte física. Software é a parte lógica: instruções. Sozinhos, os dois não entregam serviço. O firmware (BIOS/UEFI) é o programa gravado na placa que acorda a máquina antes do sistema operacional.",
        },
        {
          kind: "table",
          headers: ["Componente", "Função", "Sinal de defeito comum"],
          rows: [
            ["Processador", "Executa instruções", "Desliga sob carga, superaquecimento"],
            ["Memória RAM", "Guarda o que está em uso; perde conteúdo sem energia", "Tela azul, falha ao abrir vários programas"],
            ["Armazenamento", "Guarda dados com a máquina desligada (HD, SSD)", "Arquivo que não abre, boot lento, clique no HD"],
            ["Placa-mãe", "Interliga CPU, memória, armazenamento e portas", "Não liga, sem vídeo, portas mortas"],
            ["Fonte", "Converte a rede elétrica nas tensões da máquina", "Não liga, reinício aleatório"],
            ["GPU", "Gera a imagem; pode estar no processador", "Sem sinal no monitor, artefato na tela"],
          ],
        },
        {
          kind: "ul",
          items: [
            "**Software de sistema:** o sistema operacional. Administra hardware e oferece base aos programas.",
            "**Software de aplicação:** editor de texto, navegador, sistema do conselho.",
            "**Driver:** tradutor entre o sistema e um hardware específico. Sem o driver certo, a impressora “existe” e não imprime.",
            "**Software livre** pode ser usado, estudado, modificado e redistribuído, nos termos da licença. Gratuito não é sinônimo de livre: há grátis que não se pode alterar, e há livre que se cobra pelo suporte.",
          ],
        },
        {
          kind: "note",
          tone: "dica",
          title: "Memória que a prova troca",
          text: "RAM é volátil e rápida. HD/SSD é não volátil e maior. Cache fica no processador e é ainda mais rápido que a RAM. ROM/firmware não se apaga no desligar comum. “Aumentar a RAM acelera o disco” é frase errada: são peças de papéis diferentes.",
        },
      ],
    },
    {
      id: "redes-nocao",
      title: "Redes em uma página",
      minutes: 12,
      edital: "Item 2",
      blocks: [
        {
          kind: "p",
          text: "Rede é um conjunto de equipamentos que trocam dados. LAN é a rede local (o prédio). WAN liga redes distantes; a Internet é a WAN pública mundial. Intranet usa os mesmos protocolos da Internet, mas fica restrita à organização. Extranet abre um pedaço da intranet a parceiros.",
        },
        {
          kind: "terms",
          items: [
            { t: "IP", d: "Endereço lógico da máquina na rede. IPv4 tem o formato 192.168.0.10." },
            { t: "MAC", d: "Endereço físico da placa de rede, gravado de fábrica. O switch usa o MAC; o roteador encaminha pelo IP." },
            { t: "DNS", d: "Traduz nome (crfmg.org.br) em IP. Se o DNS falha, o site “não existe” mesmo com o cabo bom." },
            { t: "DHCP", d: "Entrega IP automaticamente. Sem DHCP e sem IP manual, a estação fica sem endereço útil." },
            { t: "Gateway", d: "A porta de saída da rede local, em geral o roteador." },
          ],
        },
        {
          kind: "p",
          text: "Switch liga equipamentos na rede local e encaminha pelo endereço MAC. Roteador liga redes diferentes e escolhe caminho pelo IP. Ponto de acesso oferece Wi-Fi. Modem converte o sinal do provedor. Numa caixa só de “roteador Wi-Fi doméstico” esses papéis vêm juntos; na prova, separam-se.",
        },
        {
          kind: "note",
          tone: "prova",
          title: "Cabo versus velocidade",
          text: "Para o bloco básico basta saber: rede cabeada é mais estável para servidor, videoconferência e impressora fixa; rede sem fio ganha mobilidade e perde previsibilidade (interferência, distância, senha fraca).",
        },
      ],
    },
    {
      id: "windows-nocao",
      title: "Windows 10 e 11 no dia a dia",
      minutes: 14,
      edital: "Item 3",
      blocks: [
        {
          kind: "p",
          text: "Windows 10 e 11 são a mesma família. O 11 exige TPM 2.0, boot seguro e processador da lista da Microsoft, e muda a barra de tarefas e o menu Iniciar para o centro. Para a prova básica, o que importa é achar configuração, arquivo, usuário e atualização.",
        },
        {
          kind: "ul",
          items: [
            "**Conta local** existe só naquele computador. **Conta Microsoft** sincroniza alguns ajustes na nuvem. **Conta de domínio** (Active Directory) é a do órgão: a senha vale nas estações ingressadas.",
            "Explorador de Arquivos: Este Computador, pastas de usuário, unidades de rede. Extensão (.docx, .pdf) diz o tipo; ocultá-la esconde vírus que se disfarça de documento.",
            "Atalhos de prova: Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola, Ctrl+Z desfaz, Ctrl+Shift+Esc abre o Gerenciador de Tarefas, Windows+L bloqueia, Alt+F4 fecha a janela, Windows+I abre Configurações.",
            "Windows Update instala correções de segurança. Adiar para sempre é risco, não economia.",
            "Lixeira guarda exclusão local até esvaziar. Arquivo em pen drive ou em alguns comandos some direto. Shift+Delete pula a lixeira.",
            "Área de transferência guarda um item por vez no comportamento clássico; versões recentes têm histórico (Windows+V).",
          ],
        },
        {
          kind: "p",
          text: "Permissão de arquivo não é o mesmo que senha de login. Dá para entrar no Windows e ainda assim o sistema negar uma pasta. Isso é controle de acesso, não “computador quebrado”.",
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Configurações e Painel de Controle",
          text: "Os dois convivem. Configurações é a interface nova; várias ferramentas de técnico (dispositivos, contas avançadas, programas antigos) ainda abrem pelo Painel de Controle ou por um console .msc. Não existe “o Painel foi extinto” como resposta absoluta no Windows 10/11.",
        },
      ],
    },
    {
      id: "seguranca-nocao",
      title: "Segurança para todos os cargos",
      minutes: 12,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Segurança da informação protege a confidencialidade (só quem deve ver), a integridade (o dado não foi alterado sem autorização) e a disponibilidade (o dado está lá quando precisa). Um backup que ninguém testa falha na disponibilidade no dia da pane.",
        },
        {
          kind: "table",
          headers: ["Ameaça", "Como chega", "O que fazer"],
          rows: [
            ["Vírus", "Arquivo executado", "Não abrir anexo inesperado; antivírus atualizado"],
            ["Worm", "Sozinho, pela rede", "Atualizar o sistema; não expor serviço sem necessidade"],
            ["Cavalo de Troia", "Programa que parece útil", "Baixar só de fonte oficial"],
            ["Ransomware", "Cifra os arquivos e pede resgate", "Backup separado da máquina; não pagar por conta própria"],
            ["Phishing", "Mensagem falsa pedindo senha ou clique", "Conferir o endereço real; o órgão não pede senha por e-mail"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Senha não se compartilha, não se anota no monitor e não se reutiliza em site pessoal.",
            "Cadeado do navegador (HTTPS) cifra o caminho. Não garante que o site seja honesto: um golpe também pode ter cadeado.",
            "Pendrive achado não se conecta no computador do trabalho.",
            "Atualização fecha falha conhecida. Antivírus sem atualização olha para ameaça velha.",
          ],
        },
      ],
    },
    {
      id: "dados",
      title: "Dados, métricas e governança",
      minutes: 14,
      edital: "Itens 5 e 6",
      blocks: [
        {
          kind: "p",
          text: "Dado é o registro bruto: um número de inscrição, uma data, um “sim”. Informação é o dado em contexto, que muda uma decisão. “47” é dado; “47 chamados de impressora nesta semana, o dobro da anterior” é informação.",
        },
        {
          kind: "terms",
          items: [
            { t: "Atributo", d: "Característica medida. No chamado: número, data, categoria, status, técnico." },
            { t: "Qualitativo", d: "Categoria: tipo de equipamento, setor, prioridade." },
            { t: "Quantitativo", d: "Número com conta possível: tempo de atendimento, quantidade de falhas." },
            { t: "Métrica", d: "Medida combinada para gestão. Exemplo: tempo médio de solução." },
            { t: "Indicador", d: "Métrica comparada a uma meta. “Tempo médio abaixo de 8 horas”." },
          ],
        },
        { kind: "h", text: "Transformar dado" },
        {
          kind: "ul",
          items: [
            "**Limpeza:** tirar duplicata, corrigir “CRFMG / CRF-MG / crf mg”, padronizar data.",
            "**Classificação:** agrupar chamados em hardware, software, rede, acesso.",
            "**Agregação:** somar, contar, tirar média por setor ou por mês.",
            "**Filtro:** só o que importa para a pergunta. Dado a mais esconde o padrão.",
            "**Integração:** juntar planilha de patrimônio com planilha de chamados pela etiqueta do equipamento.",
          ],
        },
        {
          kind: "p",
          text: "Ciência de dados, no nível deste edital, não é programar modelo. É o ciclo: pergunta clara, dado confiável, tratamento, leitura e decisão. Governança da informação define quem é dono do dado, quem pode alterar, por quanto tempo se guarda, qual é a fonte oficial e como se mede a qualidade (completude, exatidão, atualidade, consistência).",
        },
        {
          kind: "note",
          tone: "prova",
          title: "Fonte da verdade",
          text: "Se o patrimônio diz uma coisa e a planilha pessoal do técnico diz outra, a governança manda seguir a base oficial. Relatório sem dono e sem data de extração não serve para a gerência.",
        },
      ],
    },
    {
      id: "escritorio",
      title: "Office, LibreOffice, Google Workspace e Power BI",
      minutes: 16,
      edital: "Item 7",
      blocks: [
        {
          kind: "p",
          text: "As três suítes cobrem o mesmo trabalho: texto, planilha, apresentação e, em graus diferentes, arquivo na nuvem. A prova troca o nome do comando, não o conceito.",
        },
        {
          kind: "table",
          headers: ["Tarefa", "Microsoft 365 / Office", "LibreOffice", "Google Workspace"],
          rows: [
            ["Texto", "Word", "Writer", "Documentos"],
            ["Planilha", "Excel", "Calc", "Planilhas"],
            ["Apresentação", "PowerPoint", "Impress", "Apresentações"],
            ["Correio", "Outlook", "—", "Gmail"],
            ["Arquivo compartilhado", "OneDrive / SharePoint", "arquivos locais ou nuvem de terceiros", "Drive"],
            ["Reunião", "Teams", "—", "Meet"],
          ],
        },
        { kind: "h", text: "O que cai na planilha" },
        {
          kind: "ul",
          items: [
            "Célula, linha, coluna, intervalo. Referência A1 é relativa; $A$1 é absoluta e não “anda” ao copiar a fórmula. A$1 trava a linha; $A1 trava a coluna.",
            "Soma, Média, Cont.Valores, Cont.Se, SomaSe, Se, E, Ou, Procv / Procx (Excel) para buscar um valor noutra tabela. No Calc a ideia é a mesma, com nomes equivalentes (PROCV existe).",
            "Gráfico serve para comparar ou mostrar tendência. Pizza com dezenas de fatias atrapalha. Eixo sem zero pode exagerar diferença pequena — isso é leitura crítica, não só estética.",
            "Filtro e classificação não alteram o dado; ordenar só uma coluna sem a tabela inteira destrói a linha. Esse é um erro clássico de suporte.",
          ],
        },
        { kind: "h", text: "Texto e apresentação" },
        {
          kind: "ul",
          items: [
            "Estilo de parágrafo (Título 1, Corpo) vale mais que negrito solto. Facilita sumário e acessibilidade.",
            "Mala direta junta um texto-modelo a uma lista (certificados, etiquetas).",
            "Quebra de página e seção separam capa de miolo e mudam numeração.",
            "Slide não é apostila. Uma ideia por tela, pouco texto, contraste suficiente para projetor.",
          ],
        },
        { kind: "h", text: "Power BI no nível do edital" },
        {
          kind: "p",
          text: "Power BI é ferramenta de análise e painel da Microsoft. Importa dados (planilha, banco, serviço), relaciona tabelas, cria medidas e publica um painel. Não substitui o sistema de origem: lê os dados para mostrar indicador. Atualizar o painel não corrige o cadastro errado no sistema do conselho.",
        },
        {
          kind: "ul",
          items: [
            "**Relatório:** páginas com visuais, para quem analisa.",
            "**Painel (dashboard):** visão resumida, em geral de indicadores.",
            "**Medida:** cálculo (total de chamados, tempo médio) que reage ao filtro.",
            "**Filtro:** recorta período, setor ou categoria sem apagar a base.",
          ],
        },
        {
          kind: "note",
          tone: "dica",
          title: "Compartilhar não é enviar anexo para sempre",
          text: "No Drive e no OneDrive, “qualquer pessoa com o link pode editar” publica o arquivo além do órgão. Para dado de profissional ou de processo, o padrão é pessoa nomeada, só leitura, e link que expira quando a ferramenta permitir.",
        },
      ],
    },
  ],
};
