import type { Subject } from "./types";

export const suporte: Subject = {
  id: "suporte",
  group: "especifico",
  title: "Suporte e manutenção",
  kicker: "Específico do cargo 202",
  icon: "wrench",
  summary:
    "A rotina do cargo: diagnosticar, trocar peça com método, registrar o chamado, etiquetar o patrimônio e deixar a sala de reunião funcionando.",
  edital: [
    "Componentes e suas funções",
    "Instalação e manutenção de computadores, impressoras, scanners e periféricos",
    "Diagnóstico de falhas, troca de componente e driver",
    "Atendimento, chamado e documentação",
    "Inventário e controle de equipamentos",
    "Áudio, vídeo e videoconferência",
  ],
  lessons: [
    {
      id: "componentes",
      title: "Componentes e como eles conversam",
      minutes: 16,
      edital: "Item 1",
      blocks: [
        {
          kind: "p",
          text: "Um microcomputador é um conjunto de barramentos. A placa-mãe distribui energia, clock e dados. Se a peça nova não fala o mesmo padrão da placa, ela não “entra no parafuso”: soquete de processador, geração de memória e formato de disco são incompatibilidades físicas, não falta de boa vontade.",
        },
        {
          kind: "table",
          headers: ["Peça", "O que observar na troca", "Erro comum"],
          rows: [
            ["Processador", "Soquete, chipset, TDP e BIOS que reconheça o modelo", "CPU nova em placa com BIOS antiga não dá vídeo"],
            ["Memória", "DDR4 não entra em DDR5; notebook usa SODIMM; desktop, DIMM", "Frequências diferentes: o conjunto desce para a mais lenta, ou não posta"],
            ["SSD / HD", "SATA versus NVMe (M.2). Há M.2 que é só SATA", "Formatar sem backup; confundir falha de cabo SATA com disco morto"],
            ["Placa-mãe", "Troca puxa CPU, cooler e, às vezes, o gabinete (ATX, mATX)", "Esquecer o espaçador e fechar curto na carcaça"],
            ["Fonte", "Potência real e conectores de 8 pinos da CPU e da GPU", "Fonte fraca imita defeito de placa e de memória"],
            ["Placa de rede", "Onboard costuma bastar; offboard quando a porta queima", "Driver genérico sobe o link e cai a cada hora"],
          ],
        },
        {
          kind: "ul",
          items: [
            "**POST:** assim que liga, a placa testa CPU, memória e vídeo. Sem vídeo e com apito, consulte o código da placa. Sem apito e sem ventoinha, pense em energia antes de pensar em Windows.",
            "**UEFI** substitui o BIOS clássico na prática atual, mas a prova ainda fala BIOS/UEFI como o firmware de inicialização. Boot seguro e ordem de boot ficam ali. A pilha da placa (CMOS) segura relógio e algumas configurações; pilha gasta volta a data para um ano antigo e pode perder a ordem de boot.",
            "**HD** é mecânico: cai, esquenta e avisa com barulho. **SSD** não tem prato; falha de outro jeito e o acesso continua rápido até perto do fim. **NVMe** usa a via PCIe e é o mais rápido dos três. SMART é o autoteste que o disco expõe; setor realocado crescendo é motivo para trocar e copiar os dados, não para “esperar”.",
            "Interfaces que o técnico nomeia sem hesitar: USB-A e USB-C (a versão 2.0, 3.x muda a velocidade, não só o plugue), HDMI, DisplayPort, VGA (legado), RJ-45, áudio P2. Adaptador de vídeo não cria saída que a GPU não tem: um conversor passivo HDMI–VGA falha o tempo todo.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Energia e eletricidade estática",
          text: "Desligue da tomada e segure o botão de power por alguns segundos antes de mexer na fonte. Não abra fonte: o capacitor guarda carga. Toque na carcaça metálica aterrada antes de pegar placa. Pulseira é o ideal; aterrar o corpo na lata serve em campo se não houver pulseira. Parafuso no lugar certo vale mais que força.",
        },
      ],
    },
    {
      id: "manutencao",
      title: "Preventiva, corretiva e diagnóstico",
      minutes: 16,
      edital: "Itens 2 e 3",
      blocks: [
        {
          kind: "p",
          text: "Manutenção preventiva reduz falha: limpeza, atualização, conferência de backup, aperto de conexão, troca de peça no fim da vida útil. Corretiva é o conserto depois da falha. As duas pedem registro. “Abri, limpei e não anotei” não existe para a gerência.",
        },
        { kind: "h", text: "Ordem que economiza peça" },
        {
          kind: "ol",
          items: [
            "Reproduza o sintoma. “Não funciona” não é sintoma. “Não liga”, “liga e não dá vídeo”, “dá vídeo e não entra no Windows”, “entra e a rede cai” são sintomas diferentes.",
            "Pergunte o que mudou: queda de energia, atualização, queda do equipamento, pen drive, impressora nova.",
            "Troque uma variável por vez. Se mexer em cabo, memória e Windows juntos, você não sabe o que curou.",
            "Comece pelo barato e externo: tomada, régua, cabo de vídeo, cabo de rede, brilho do monitor, entrada errada (HDMI2).",
            "Só então abra: assento da memória, cabo SATA, poeira no cooler, pasta térmica se a CPU esgota em minutos.",
            "Software antes de condenar hardware quando o equipamento liga: modo de segurança, outro usuário, visualizador de eventos, verificação de disco, driver.",
          ],
        },
        {
          kind: "table",
          headers: ["Sintoma", "Hipótese primeira", "Não conclua ainda"],
          rows: [
            ["Nada liga", "Régua, cabo de força, botão do gabinete, fonte", "“Placa-mãe queimada”"],
            ["Liga, sem vídeo", "Cabo e entrada do monitor, memória mal encaixada, vídeo onboard desabilitado", "“Processador morto”"],
            ["Reinicia em carga", "Superaquecimento ou fonte no limite", "“Vírus” como única causa"],
            ["Lento só num perfil", "Perfil inchado, inicialização, disco cheio", "“Precisa de SSD novo” sem medir"],
            ["Imprime página em branco", "Toner, cilindro, fila de impressão, driver", "Troca da impressora inteira"],
          ],
        },
        { kind: "h", text: "Impressora e scanner" },
        {
          kind: "ul",
          items: [
            "Jato de tinta: cabeçote e tinta. Laser: toner, cilindro (drum), fusor e rolos de papel. Atolamento recorrente é rolo gasto ou papel úmido, não “Windows”.",
            "Fila travada: serviço de spooler. Cancelar documento e reiniciar o serviço resolve mais do que reinstalar o driver às cegas.",
            "Impressora de rede tem IP. IP que muda (DHCP sem reserva) faz o compartilhamento “sumir” na segunda-feira. Reserve o endereço ou use nome que o DNS resolva.",
            "Scanner entra por driver WIA ou TWAIN. O software da multifuncional e o scanner do Windows são caminhos diferentes. Teste os dois antes de trocar o USB.",
            "Driver genérico imprime texto e falha em bandeja, frente e verso e gramatura. Use o pacote do fabricante, na arquitetura certa (64 bits).",
          ],
        },
        {
          kind: "p",
          text: "Limpeza periódica faz parte da descrição do cargo: ar seco ou soprador no fluxo certo, sem girar a ventoinha com ar comprimido a ponto de gerar tensão, pano levemente úmido só na carcaça desligada, nada de solvente no plástico. Não se aspira pó de toner com aspirador doméstico comum: o pó é fino e passa do filtro. Kit do fabricante ou assistência.",
        },
      ],
    },
    {
      id: "chamados",
      title: "Chamado, prioridade e registro",
      minutes: 14,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Atender não é só consertar. É receber, classificar, priorizar, resolver ou encaminhar, e deixar rastro. O próximo técnico, a gerência e o próprio usuário dependem do texto do chamado. Memória de corredor não conta.",
        },
        {
          kind: "ol",
          items: [
            "**Registrar:** quem pediu, setor, ramal, equipamento (patrimônio), sintoma nas palavras do usuário e o que você observou.",
            "**Classificar:** incidente (algo quebrou ou degradou) ou requisição (pedido de algo novo: acesso, mouse, instalação prevista).",
            "**Priorizar:** impacto (quantas pessoas, se para o atendimento ao público) vezes urgência (quanto tempo até o prejuízo crescer). Plenário sem som na hora da sessão passa na frente de teclado que falha uma tecla.",
            "**Encaminhar:** o que não é seu nível vai com o que já foi testado. “Não sei, vê aí” obriga o outro a repetir tudo.",
            "**Resolver e confirmar:** a solução nas palavras de quem executou, e a ciência de quem pediu. Fechar sem o usuário é como a prova descreve mau atendimento.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Linguagem do chamado",
          text: "Escreva o que foi feito, não o humor. “Usuário leigo” não é diagnóstico. “Usuária informa que, após a atualização de ontem, o Outlook pede senha em loop. Testei outro perfil na mesma estação: o loop não ocorre. Encaminhado para rever a conta.” Isso é registro útil.",
        },
        {
          kind: "ul",
          items: [
            "Base de conhecimento guarda a solução que se repete: “certificado de e-mail”, “impressora do 3º andar”, “VPN do home office”. Um chamado bem fechado vira artigo. Um artigo evita o quinto diagnóstico igual.",
            "Prazo combinado se cumpre ou se renegocia antes de estourar. Silêncio não é gestão.",
            "Fornecedor externo entra quando a garantia ou o contrato manda. O técnico abre a ordem, descreve o teste já feito, acompanha a visita e só encerra quando o equipamento volta ao usuário. “A empresa veio” sem teste de aceite é chamado aberto.",
          ],
        },
      ],
    },
    {
      id: "inventario",
      title: "Patrimônio e etiqueta",
      minutes: 10,
      edital: "Item 5",
      blocks: [
        {
          kind: "p",
          text: "Cada equipamento do conselho é bem público. Identificar e etiquetar é parte do cargo, não tarefa menor. Sem etiqueta, o chamado não acha a máquina, a garantia não se prova e o sumiço não se percebe.",
        },
        {
          kind: "ul",
          items: [
            "Campos mínimos: número de patrimônio, número de série, modelo, local, usuário responsável, data de entrada e situação (em uso, reserva, manutenção, baixado).",
            "Etiqueta na tampa ou na base, legível, sem cobrir grade de ventilação nem número de série de fábrica. Em monitor, não cole na tela.",
            "Mudou de sala, mudou o registro no mesmo dia. Equipamento emprestado para evento volta para o mesmo controle; “sumiu na plenária” começa no dia em que ninguém lançou a saída.",
            "Peça substituída (HD, memória) também se controla. Disco retirado de computador com dado de inscrito não vai para o lixo comum nem para doação sem destruição lógica ou física, conforme a regra do órgão.",
            "Suprimento (toner, cabo, mouse) tem estoque mínimo. O apoio ao controle de suprimento, previsto no edital, é avisar antes de zerar, não comprar por fora.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Baixa",
          text: "Quem declara um bem inservível é o patrimônio, com apoio técnico. O técnico descreve o defeito e o custo de conserto. Não desmonta para “aproveitar peça” sem autorização: isso é desfazimento irregular de bem público.",
        },
      ],
    },
    {
      id: "av",
      title: "Sala, áudio, vídeo e videoconferência",
      minutes: 12,
      edital: "Item 6 e atividades de plenária",
      blocks: [
        {
          kind: "p",
          text: "O edital repete suporte a reuniões, plenárias e videoconferência dentro e fora da sede. Isso é preparação, não improviso na hora em que o conselho senta.",
        },
        {
          kind: "ol",
          items: [
            "Visite a sala antes. Conte tomada, teste projetor ou painel, escolha a entrada certa e leve o adaptador que aquela sala exige (HDMI, USB-C).",
            "Rede cabeada para o computador da reunião. Wi-Fi de corredor derruba vídeo no meio do voto.",
            "Áudio: uma fonte só fala. Microfone do notebook e caixa de som juntos geram microfonia. Prefira o equipamento da sala, com teste de fala a dois metros.",
            "Câmera na altura dos olhos, luz de frente, janela atrás estoura a imagem. Enquadramento mostra quem fala, não o teto.",
            "Plataforma (a que o órgão usar): entre com a conta institucional, não com a pessoal. Sala de espera e senha evitam intruso. Grave só se houver autorização. Arquivo de gravação é documento, não arquivo solto na área de trabalho.",
            "Tenha plano B: segundo notebook, convite já enviado, telefone da secretaria. Fora da sede, confirme com o local quem opera o projetor e se o firewall de lá libera a reunião.",
          ],
        },
        {
          kind: "p",
          text: "Depois do evento, desmonte, confira a lista de equipamentos que saíram, recolha cabo e registre o que falhou (lâmpada, controle, cabo intermitente) para a próxima, não para a memória.",
        },
      ],
    },
  ],
};
