import type { Question } from "./types";

export const questoes: Question[] = [
  {
    id: "q-port-1",
    subjectId: "portugues",
    stem: "No trecho “O link caiu porque o certificado venceu”, a forma “porque” está correta. Assinale a reescrita em que a grafia também está correta.",
    options: [
      "Não se sabe o porquê da queda.",
      "Por quê o certificado venceu?",
      "O motivo porque o link caiu não foi registrado.",
      "O link caiu por que o certificado venceu.",
    ],
    answer: 0,
    explain:
      "“Porquê” é substantivo e aceita artigo: o porquê. A pergunta direta no início é “Por que”. A explicação é “porque”. “O motivo pelo qual” ou “o motivo por que” pedem a forma separada sem acento, não “porque”.",
  },
  {
    id: "q-port-2",
    subjectId: "portugues",
    stem: "Qual alternativa mantém o sentido e a norma culta ao reescrever “Não se deve abrir o anexo suspeito”?",
    options: [
      "Não deve-se abrir o anexo suspeito.",
      "O anexo suspeito não deve ser aberto.",
      "Não abre-se o anexo suspeito.",
      "Se não deve abrir o anexo suspeito.",
    ],
    answer: 1,
    explain:
      "A negação atrai o pronome: “não se deve”. Começar ou manter “deve-se” depois de “não” quebra a próclise. A voz passiva analítica (“não deve ser aberto”) conserva o sentido e a norma.",
  },
  {
    id: "q-port-3",
    subjectId: "portugues",
    stem: "Segundo a 3ª edição do Manual de Redação da Presidência da República, aviso, ofício e memorando",
    options: [
      "permanecem como três expedientes, e só muda a fonte para Calibri.",
      "foram unificados: usa-se o ofício, no padrão ofício, nas três hipóteses.",
      "foram substituídos pelo memorando eletrônico, único expediente válido.",
      "continuam distintos, mas o memorando passou a chamar-se e-mail.",
    ],
    answer: 1,
    explain:
      "A 3ª edição extinguiu a distinção entre aviso, ofício e memorando. Todos seguem o padrão ofício e recebem o nome de ofício. O e-mail ganhou seção própria, mas não tomou o lugar do nome memorando.",
  },
  {
    id: "q-port-4",
    subjectId: "portugues",
    stem: "No fecho de um ofício dirigido a autoridade de hierarquia superior, o manual indica",
    options: [
      "Atenciosamente.",
      "Respeitosamente.",
      "Cordialmente, por ser mais impessoal.",
      "Sem fecho, porque o fecho foi abolido na 3ª edição.",
    ],
    answer: 1,
    explain:
      "Respeitosamente é o fecho para hierarquia superior. Atenciosamente serve para a mesma hierarquia ou inferior. O fecho não foi abolido.",
  },
  {
    id: "q-info-1",
    subjectId: "info-basica",
    stem: "A memória RAM e o SSD distinguem-se, entre outros pontos, porque a RAM",
    options: [
      "guarda os dados permanentemente e o SSD só funciona com o computador ligado.",
      "é volátil e armazena o que está em uso; o SSD conserva os dados sem energia.",
      "substitui a função da placa-mãe quando o SSD falha.",
      "é mais lenta que o SSD, por isso serve apenas de cache de vídeo.",
    ],
    answer: 1,
    explain:
      "RAM perde o conteúdo ao desligar. SSD (e HD) são armazenamento não volátil. RAM não substitui placa-mãe e é mais rápida que o SSD, não mais lenta.",
  },
  {
    id: "q-info-2",
    subjectId: "info-basica",
    stem: "Um colega de outro setor montou um painel no Power BI a partir da planilha de chamados. O painel mostra tempo médio de solução menor que o sistema oficial. A leitura mais adequada é:",
    options: [
      "o Power BI corrige automaticamente o dado de origem, e o painel passa a ser a fonte oficial.",
      "o painel é só visualização: é preciso conferir filtro, período e a qualidade da planilha antes de trocar a fonte oficial.",
      "ferramentas de painel não leem planilha, logo o número está certo por vir de outro método.",
      "média jamais pode ser indicador, então o painel deve ser apagado.",
    ],
    answer: 1,
    explain:
      "Power BI não substitui a governança da base de origem. Diferença de número costuma ser filtro, período, duplicata ou planilha desatualizada. A fonte oficial continua sendo a definida pela área.",
  },
  {
    id: "q-info-3",
    subjectId: "info-basica",
    stem: "Na planilha, a fórmula =A1*$B$1 foi copiada da célula C1 para a célula C2. O resultado em C2 usa",
    options: [
      "A2 e B2.",
      "A2 e B1.",
      "A1 e B1.",
      "A1 e B2.",
    ],
    answer: 1,
    explain:
      "A1 é referência relativa e desce para A2. $B$1 é absoluta e permanece em B1.",
  },
  {
    id: "q-info-4",
    subjectId: "info-basica",
    stem: "O cadeado do navegador (HTTPS) garante que",
    options: [
      "o site é oficial do governo e o conteúdo é verdadeiro.",
      "o tráfego entre o navegador e aquele site está cifrado, se o certificado for válido para o nome acessado.",
      "o computador está livre de vírus.",
      "não há phishing, porque golpe não consegue certificado.",
    ],
    answer: 1,
    explain:
      "HTTPS protege o canal. Não atesta honestidade do conteúdo. Site falso também pode ter certificado válido para o domínio falso que ele registrou.",
  },
  {
    id: "q-rac-1",
    subjectId: "raciocinio",
    stem: "A negação lógica de “Se o nobreak está em bateria, então o aviso sonoro dispara” é",
    options: [
      "Se o nobreak está em bateria, então o aviso sonoro não dispara.",
      "Se o aviso sonoro não dispara, então o nobreak não está em bateria.",
      "O nobreak está em bateria e o aviso sonoro não dispara.",
      "O nobreak não está em bateria ou o aviso sonoro dispara.",
    ],
    answer: 2,
    explain:
      "A negação de P → Q é P ∧ ¬Q. A alternativa “se não Q então não P” é a contrapositiva, que equivale à condicional original, e não a nega. ¬P ∨ Q também equivale à condicional.",
  },
  {
    id: "q-rac-2",
    subjectId: "raciocinio",
    stem: "Num universo de chamados, 40 são de rede, 25 de impressora e 10 são dos dois tipos ao mesmo tempo. Quantos chamados distintos existem nessa união?",
    options: ["75", "65", "55", "50"],
    answer: 2,
    explain: "|A ∪ B| = 40 + 25 − 10 = 55. Os 10 foram contados duas vezes na soma simples.",
  },
  {
    id: "q-rac-3",
    subjectId: "raciocinio",
    stem: "Há 4 cabos bons e 2 defeituosos numa caixa. Retira-se um cabo ao acaso e não se devolve. Sabendo que o primeiro saiu defeituoso, a probabilidade de o segundo ser bom é",
    options: ["4/6", "4/5", "2/5", "1/3"],
    answer: 1,
    explain:
      "Sem reposição, restam 4 bons e 1 defeituoso, total 5. P = 4/5. 4/6 seria a chance inicial, antes da informação.",
  },
  {
    id: "q-rac-4",
    subjectId: "raciocinio",
    stem: "“Todo estagiário usa crachá de visitante. Algum usuário do sistema financeiro usa crachá de visitante.” A conclusão válida é",
    options: [
      "Algum estagiário é usuário do sistema financeiro.",
      "Todo usuário do sistema financeiro é estagiário.",
      "Nenhum estagiário acessa o sistema financeiro.",
      "Não é possível concluir relação entre estagiário e usuário do sistema financeiro.",
    ],
    answer: 3,
    explain:
      "Os dois grupos apenas se encontram com o conjunto dos crachás de visitante. Não há premissa que ligue estagiário ao sistema financeiro. “Algum” não atravessa.",
  },
  {
    id: "q-atu-1",
    subjectId: "atualidades",
    stem: "Na prova deste cargo, o bloco de atualidades deve ser usado principalmente para",
    options: [
      "a prova objetiva de múltipla escolha, no lugar de redes.",
      "a prova discursiva do nível médio, com argumento e não só manchete.",
      "substituir o estudo da Lei de Acesso à Informação.",
      "decorar cifras de qualquer blog na véspera, mesmo sem fonte.",
    ],
    answer: 1,
    explain:
      "O edital restringe atualidades à discursiva dos cargos de nível médio. O texto pede relação de ideias, dado confiável e encaminhamento, não lista de notícias.",
  },
  {
    id: "q-atu-2",
    subjectId: "atualidades",
    stem: "Um parágrafo de discursiva sobre digitalização do serviço público fica mais consistente se",
    options: [
      "afirmar que todo sistema em nuvem elimina o risco de vazamento.",
      "relacionar ganho de acesso a um risco concreto, como indisponibilidade ou exposição de dado pessoal, e indicar uma medida de governança.",
      "começar por “desde os primórdios da humanidade a tecnologia evolui”.",
      "citar percentual preciso de vazamentos mesmo sem lembrar a fonte.",
    ],
    answer: 1,
    explain:
      "A banca avalia síntese e juízo. Digitalização não é risco zero nem milagre. Número inventado derruba a credibilidade do parágrafo.",
  },
  {
    id: "q-etu-1",
    subjectId: "etica",
    stem: "Depois da Lei nº 14.230/2021, o ato de improbidade administrativa",
    options: [
      "volta a punir conduta meramente culposa que cause prejuízo ao erário.",
      "exige dolo, entendido como vontade livre e consciente de alcançar o resultado ilícito, e não se contenta com a mera irregularidade.",
      "dispensa dolo no art. 11, que permanece como lista exemplificativa de qualquer ofensa a princípio.",
      "passou a ser julgado apenas em processo administrativo, pelo chefe imediato.",
    ],
    answer: 1,
    explain:
      "A reforma exige dolo nos três tipos e afasta a culpa. O art. 11 não autoriza condenação genérica por “ofensa a princípio” fora das hipóteses legais. A ação de improbidade é judicial, proposta pelo Ministério Público.",
  },
  {
    id: "q-etu-2",
    subjectId: "etica",
    stem: "Pelo regime da Lei de Acesso à Informação, um pedido de informação pública disponível deve ser atendido",
    options: [
      "em até 20 dias, prorrogáveis por 10, mesmo que o documento já esteja pronto no balcão.",
      "de imediato, se a informação estiver disponível; o prazo de 20 dias, prorrogável por mais 10, vale quando não estiver.",
      "somente se o requerente justificar o motivo do pedido.",
      "depois de classificação automática como reservada, pelo prazo de 5 anos.",
    ],
    answer: 1,
    explain:
      "Informação disponível se entrega na hora. O prazo de 20 + 10 é para a que precisa ser reunida. Motivo do pedido não é exigível. Classificação é exceção, não passo automático.",
  },
  {
    id: "q-etu-3",
    subjectId: "etica",
    stem: "A Lei nº 12.846/2013 impõe à pessoa jurídica, na esfera administrativa,",
    options: [
      "responsabilidade objetiva por atos lesivos praticados em seu interesse ou benefício, sem afastar a responsabilidade individual de quem concorreu.",
      "responsabilidade apenas se ficar provado o dolo do diretor presidente.",
      "multa fixa de 20% do faturamento, sem atenuante.",
      "imunidade, se existir programa de integridade.",
    ],
    answer: 0,
    explain:
      "A responsabilidade administrativa e civil da pessoa jurídica é objetiva. Pessoas físicas continuam responsáveis pelo que tiverem feito. Compliance atenua, não apaga. A multa varia de 0,1% a 20%, com piso ligado à vantagem, não é alíquota única.",
  },
  {
    id: "q-etu-4",
    subjectId: "etica",
    stem: "Na Resolução CFF nº 724/2022, a sanção de suspensão do exercício profissional",
    options: [
      "vai de 3 a 12 meses e cabe, entre outras hipóteses, em falta grave.",
      "é sinônimo de advertência sem registro.",
      "só pode ser aplicada pelo técnico de informática que opera o sistema ético.",
      "prescreve em 8 anos, no mesmo prazo da improbidade administrativa.",
    ],
    answer: 0,
    explain:
      "Suspensão de 3 a 12 meses está entre as sanções da resolução, para falta grave, pronúncia criminal ou prisão decorrente de sentença. A prescrição ética é de 5 anos a contar do conhecimento do fato pelo presidente do CRF. Quem julga é o conselho, no processo ético, não a TI.",
  },
  {
    id: "q-etu-5",
    subjectId: "etica",
    stem: "A administração federal constata que um ato seu, favorável ao interessado de boa-fé, é ilegal. Pela Lei nº 9.784/1999, o prazo decadencial para anulá-lo é de",
    options: [
      "10 dias, o mesmo do recurso administrativo.",
      "1 ano, contado da publicação.",
      "5 anos, salvo comprovada má-fé.",
      "8 anos, por aplicação subsidiária da Lei de Improbidade.",
    ],
    answer: 2,
    explain:
      "O art. 54 da Lei 9.784/1999 fixa 5 anos para anular atos de que decorram efeitos favoráveis, salvo má-fé. Os 10 dias são o prazo ordinário de recurso, outro instituto.",
  },
  {
    id: "q-sup-1",
    subjectId: "suporte",
    stem: "A estação não dá vídeo. Ventoinha gira e o monitor funciona em outro computador. O primeiro passo mais econômico, entre os abaixo, é",
    options: [
      "substituir a placa-mãe.",
      "reinstalar o Windows.",
      "conferir cabo de vídeo, entrada selecionada no monitor e assentamento dos módulos de memória.",
      "trocar o processador, porque ausência de vídeo sempre indica CPU queimada.",
    ],
    answer: 2,
    explain:
      "Sem vídeo nem se chegou ao Windows, então reinstalar não é o primeiro ato. Cabo, entrada e memória mal encaixada são causas frequentes e baratas. Trocar placa ou CPU sem esse teste queima peça boa e tempo.",
  },
  {
    id: "q-sup-2",
    subjectId: "suporte",
    stem: "Uma impressora de rede imprime numa semana e “some” na outra, embora esteja ligada. A causa mais plausível no cenário descrito é",
    options: [
      "o DHCP entregou outro IP e o compartilhamento ainda aponta para o endereço antigo.",
      "o toner laser é incompatível com cabo de rede categoria 6.",
      "NTFS não permite impressão em equipamento com endereço MAC.",
      "IMAP bloqueia a porta de impressão toda segunda-feira.",
    ],
    answer: 0,
    explain:
      "Impressora com IP dinâmico muda de endereço e o cliente continua apontando para o antigo. A correção é reserva DHCP ou nome estável. As outras alternativas misturam camadas que não se relacionam assim.",
  },
  {
    id: "q-sup-3",
    subjectId: "suporte",
    stem: "Dois chamados chegam juntos: a plenária perde o projetor faltando dez minutos para a sessão, e uma tecla de um teclado falha numa sala administrativa vazia. A priorização correta considera",
    options: [
      "a ordem de chegada, sempre.",
      "o impacto e a urgência: a sessão colegiada parada vem na frente da tecla.",
      "somente o cargo de quem gritou mais alto.",
      "que teclado é hardware e, por isso, sempre precede problema de vídeo.",
    ],
    answer: 1,
    explain:
      "Prioridade é impacto vezes urgência, não ordem cega nem volume da voz. Parar uma sessão afeta muita gente agora; a tecla pode esperar o retorno.",
  },
  {
    id: "q-sup-4",
    subjectId: "suporte",
    stem: "Antes de uma videoconferência de plenário, a preparação mais adequada é",
    options: [
      "usar a conta pessoal do técnico, para não depender da conta do órgão.",
      "preferir o Wi-Fi de visitantes e testar o áudio só quando todos já estiverem na sala.",
      "testar antes imagem, áudio com uma fonte só, rede cabeada e o acesso com a conta institucional.",
      "gravar a sessão por padrão e deixar o arquivo na área de trabalho, para agilizar.",
    ],
    answer: 2,
    explain:
      "Conta institucional, teste prévio, cabo e uma fonte de áudio evitam microfonia e surpresa. Gravação depende de autorização e o arquivo não fica solto na estação.",
  },
  {
    id: "q-sis-1",
    subjectId: "sistemas",
    stem: "Pela rede, uma pasta está compartilhada com permissão de alteração, mas o NTFS da pasta concede só leitura a esse grupo. O usuário, ao acessar pela rede, consegue",
    options: [
      "alterar, porque o compartilhamento prevalece sempre.",
      "apenas ler, porque vale a permissão mais restritiva entre share e NTFS.",
      "controle total, porque NTFS não se aplica a acesso remoto.",
      "apagar a pasta, porque negação implícita não existe.",
    ],
    answer: 1,
    explain:
      "No acesso pela rede, a permissão efetiva é a mais restritiva entre compartilhamento e NTFS. Aqui o NTFS segura em leitura.",
  },
  {
    id: "q-sis-2",
    subjectId: "sistemas",
    stem: "Para dar acesso a uma pasta de setor no padrão recomendado do Active Directory, o técnico deve",
    options: [
      "colocar a permissão NTFS em cada usuário, nominalmente, e evitar grupos.",
      "usar um grupo de distribuição do e-mail como permissão NTFS.",
      "incluir o usuário num grupo de segurança e conceder a permissão da pasta a esse grupo.",
      "mover o usuário de OU e considerar que a OU, sozinha, libera a pasta.",
    ],
    answer: 2,
    explain:
      "Permissão fica no grupo de segurança; a conta entra no grupo. Grupo de distribuição não controla arquivo. OU serve para política e delegação, não concede NTFS por si.",
  },
  {
    id: "q-sis-3",
    subjectId: "sistemas",
    stem: "A usuária afirma que a senha “está errada”, mas diz tê-la digitado certo várias vezes seguidas. No domínio, a hipótese que deve ser verificada antes de redefinir a senha é",
    options: [
      "bloqueio da conta pela política, depois de tentativas inválidas.",
      "falha de cabo HDMI.",
      "máscara de sub-rede /26.",
      "ausência de chave primária no Windows.",
    ],
    answer: 0,
    explain:
      "Bloqueio apresenta sintoma parecido com senha errada. Desbloquear é diferente de redefinir. Redefinir sem necessidade derruba sessões e o celular. HDMI e máscara não explicam esse sintoma.",
  },
  {
    id: "q-sis-4",
    subjectId: "sistemas",
    stem: "IMAP, em comparação com o uso antigo e típico do POP3, é preferível quando a pessoa lê o e-mail no computador e no celular porque o IMAP",
    options: [
      "apaga a caixa do servidor assim que o primeiro dispositivo baixa as mensagens.",
      "mantém as pastas no servidor e sincroniza os dispositivos.",
      "substitui o DNS e o gateway.",
      "cifra o disco local com BitLocker.",
    ],
    answer: 1,
    explain:
      "IMAP deixa a mensagem no servidor. POP3, no comportamento clássico, baixa e remove. IMAP não tem relação com DNS nem com cifra de disco.",
  },
  {
    id: "q-red-1",
    subjectId: "redes",
    stem: "A estação está com endereço 169.254.12.8 e máscara 255.255.0.0. Isso indica, com maior probabilidade, que",
    options: [
      "o DHCP não entregou configuração e a pilha usou um endereço de link local (APIPA).",
      "a estação recebeu um IPv6 global corretamente convertido.",
      "o cabo está ótimo e só falta o registro MX.",
      "a VLAN de visitantes foi convertida em /24 público.",
    ],
    answer: 0,
    explain:
      "169.254.0.0/16 é APIPA: autoconfiguração quando o DHCP não responde. Não é endereço útil de Internet nem “prova de cabo bom”.",
  },
  {
    id: "q-red-2",
    subjectId: "redes",
    stem: "O ping no gateway e o ping no endereço 1.1.1.1 funcionam, mas o navegador não abre a intranet pelo nome. O próximo teste mais lógico é",
    options: [
      "trocar a placa-mãe.",
      "verificar a resolução de nomes (DNS), por exemplo com nslookup.",
      "concluir que o TCP foi abolido nessa rede.",
      "crimpar o cabo em T568A de um lado e T568B do outro, obrigatoriamente.",
    ],
    answer: 1,
    explain:
      "Caminho IP está bom. Falha só de nome aponta para DNS (ou proxy/VPN, a investigar em seguida). Trocar hardware nesse quadro é desperdício.",
  },
  {
    id: "q-red-3",
    subjectId: "redes",
    stem: "Uma VLAN separa estações e câmeras no mesmo switch. Para que uma estação acesse uma câmera em outra VLAN, é necessário",
    options: [
      "apenas repetir o SSID.",
      "roteamento entre as VLANs (ou switch de camada 3); a VLAN sozinha não faz esse salto.",
      "converter as duas portas em trunk até o computador do usuário.",
      "usar SMTP como protocolo de roteamento.",
    ],
    answer: 1,
    explain:
      "VLAN isola domínio de broadcast. Comunicação entre VLANs exige roteamento. Trunk no PC do usuário não é o desenho correto, e SMTP é correio.",
  },
  {
    id: "q-red-4",
    subjectId: "redes",
    stem: "Sobre os protocolos citados no edital, assinale a afirmação correta.",
    options: [
      "UDP confirma cada pacote e por isso é o transporte do HTTPS.",
      "SMTP é o protocolo típico de envio de e-mail; IMAP é o de acesso à caixa mantida no servidor.",
      "HTTPS usa a porta 25 e SMTP a porta 443.",
      "DHCP usa TCP na porta 443.",
    ],
    answer: 1,
    explain:
      "SMTP envia; IMAP acessa e sincroniza. HTTPS é TCP/443. DHCP é UDP 67/68. UDP não confirma entrega como o TCP.",
  },
  {
    id: "q-red-5",
    subjectId: "redes",
    stem: "Numa rede 192.168.10.0/24, qual endereço pode ser atribuído a uma estação?",
    options: ["192.168.10.0", "192.168.10.255", "192.168.10.20", "192.168.11.20"],
    answer: 2,
    explain:
      "No /24, .0 é o endereço da rede e .255 é o broadcast. 192.168.11.20 pertence a outra rede. 192.168.10.20 é um host válido.",
  },
  {
    id: "q-seg-1",
    subjectId: "seguranca",
    stem: "Dois fatores de autenticação, no sentido de MFA, estão corretamente exemplificados em",
    options: [
      "senha do domínio e senha do e-mail, ambas decoradas.",
      "senha e um código gerado no celular cadastrado.",
      "duas perguntas de segurança cadastradas no mesmo site.",
      "o nome da mãe e a data de nascimento.",
    ],
    answer: 1,
    explain:
      "MFA combina categorias diferentes: conhecimento e posse, neste caso. Duas senhas ou dois dados que se sabem continuam no mesmo fator.",
  },
  {
    id: "q-seg-2",
    subjectId: "seguranca",
    stem: "Há backup completo no domingo e incrementais de segunda, terça e quarta. O disco falha na quinta de manhã, antes do backup desse dia. A restauração correta usa",
    options: [
      "somente o incremental de quarta.",
      "o completo de domingo e, em ordem, os incrementais de segunda, terça e quarta.",
      "somente o completo, porque o incremental já contém o completo.",
      "o incremental de segunda e o de quarta, pulando a terça para ganhar tempo.",
    ],
    answer: 1,
    explain:
      "Incremental depende da cadeia desde o completo. Pular um elo perde o estado intermediário. O incremental de quarta não embute os anteriores.",
  },
  {
    id: "q-seg-3",
    subjectId: "seguranca",
    stem: "Backup diferencial, em relação ao incremental,",
    options: [
      "copia o que mudou desde o último backup de qualquer tipo.",
      "copia o que mudou desde o último backup completo e, na restauração, exige o completo mais o último diferencial.",
      "dispensa o backup completo.",
      "é sinônimo de cópia no mesmo disco dos dados.",
    ],
    answer: 1,
    explain:
      "Diferencial sempre compara com o último completo. Restaura-se esse completo e o diferencial mais recente. A referência “desde o último de qualquer tipo” é a do incremental.",
  },
  {
    id: "q-seg-4",
    subjectId: "seguranca",
    stem: "Uma estação começa a cifrar arquivos da pasta de rede e exibe mensagem de resgate. A primeira medida do técnico, no atendimento inicial, é",
    options: [
      "pagar o resgate com o cartão de suprimentos, para liberar a plenária.",
      "isolar a máquina da rede e acionar a gerência pelo canal definido, registrando o horário.",
      "encaminhar o e-mail de resgate a todos os usuários, para que votem se pagam.",
      "autenticar-se no sistema financeiro nessa mesma máquina, a fim de verificar se a senha ainda vale.",
    ],
    answer: 1,
    explain:
      "Isolar contém o dano. Pagar não é decisão do técnico e não garante a chave. Usar a máquina suspeita para entrar em outro sistema espalha credencial. O aviso interno segue o canal da gerência, sem espalhar o artefato.",
  },
  {
    id: "q-seg-5",
    subjectId: "seguranca",
    stem: "BitLocker no disco do notebook e HTTPS no sistema interno protegem, respectivamente,",
    options: [
      "dado em repouso e dado em trânsito.",
      "dado em trânsito e dado em repouso.",
      "apenas a disponibilidade, nos dois casos.",
      "a VLAN e o DHCP.",
    ],
    answer: 0,
    explain:
      "Cifra de disco protege o dado parado, se o equipamento for levado. TLS no HTTPS protege o caminho. Nenhuma das duas, sozinha, resolve disponibilidade nem segmentação de rede.",
  },
  {
    id: "q-ges-1",
    subjectId: "gestao",
    stem: "O órgão usa um editor de texto acessado só pelo navegador, com licença por usuário, sem instalar servidor. Esse modelo é",
    options: ["IaaS", "PaaS", "SaaS", "uma VLAN pública"],
    answer: 2,
    explain:
      "Aplicação pronta, operada pelo provedor, é software como serviço. IaaS entregaria máquina virtual. PaaS entregaria plataforma para publicar aplicação própria.",
  },
  {
    id: "q-ges-2",
    subjectId: "gestao",
    stem: "Numa tabela de chamados, id_equip repete várias linhas e aponta para id_equip da tabela de equipamentos, onde o valor não se repete. id_equip na tabela de chamados é",
    options: [
      "chave primária da tabela de chamados.",
      "chave estrangeira.",
      "máscara de sub-rede.",
      "um índice VLAN.",
    ],
    answer: 1,
    explain:
      "Chave estrangeira referencia a primária de outra tabela. A primária do chamado é outro campo, que não se repete. Vários chamados podem apontar para o mesmo equipamento.",
  },
  {
    id: "q-ges-3",
    subjectId: "gestao",
    stem: "A consulta que apenas lê dados, adequada a uma conferência, é a que começa por",
    options: ["DROP TABLE", "DELETE FROM sem WHERE", "SELECT", "UPDATE em todas as linhas"],
    answer: 2,
    explain:
      "SELECT não altera a base. DROP apaga a tabela. DELETE e UPDATE modificam dados e não são “conferência”, sobretudo sem filtro.",
  },
  {
    id: "q-ges-4",
    subjectId: "gestao",
    stem: "O sistema de inscrição fica fora do ar durante o expediente. Três quedas iguais ocorreram na última quinzena e a gerência pede a causa. Há, ao mesmo tempo,",
    options: [
      "apenas uma requisição de serviço, porque o usuário pediu ajuda.",
      "um incidente agora e um problema a investigar, relativo à causa das quedas repetidas.",
      "somente uma mudança emergencial, sem necessidade de registro.",
      "um backup diferencial, pois o serviço variou em relação à segunda-feira.",
    ],
    answer: 1,
    explain:
      "Queda não planejada é incidente. Recorrência com causa desconhecida é problema. Mudança seria a alteração planejada para corrigir, e também se registra. Não é requisição padrão nem backup.",
  },
  {
    id: "q-ges-5",
    subjectId: "gestao",
    stem: "INNER JOIN entre chamado e equipamento, pela chave do equipamento, deixa de fora",
    options: [
      "chamados cujo equipamento existe na outra tabela.",
      "chamados sem equipamento correspondente.",
      "todas as linhas das duas tabelas, sempre.",
      "apenas as colunas numéricas.",
    ],
    answer: 1,
    explain:
      "INNER JOIN só devolve pares que casam. Chamado órfão, sem equipamento, não aparece. Para vê-lo usa-se LEFT JOIN a partir de chamado e procura-se NULL no lado do equipamento.",
  },
  {
    id: "q-sup-5",
    subjectId: "suporte",
    stem: "Um HD retirado de um computador do conselho, com documentos de inscritos, será substituído. O procedimento compatível com o cargo é",
    options: [
      "levar o disco para casa, para aproveitar em uso pessoal depois de apagar a lixeira.",
      "identificar o disco, não doá-lo com dado ainda recuperável e seguir a regra do órgão para destruição ou guarda.",
      "colar a etiqueta do disco novo no antigo e lançar baixa sem comunicar o patrimônio.",
      "publicar o número de série e o conteúdo numa pasta com link aberto, para a gerência conferir.",
    ],
    answer: 1,
    explain:
      "Disco com dado funcional não é sobra. Apagar a lixeira não elimina o arquivo. Baixa de patrimônio tem rito. Link aberto viola confidencialidade.",
  },
  {
    id: "q-port-5",
    subjectId: "portugues",
    stem: "“Vossa Senhoria deverá designar seu substituto.” Quanto à concordância e ao possessivo exigidos no padrão oficial, a frase está",
    options: [
      "errada, porque o verbo deveria ir para a segunda pessoa: “devereis designar vosso substituto”.",
      "certa: o verbo fica na terceira pessoa e o possessivo é “seu”, não “vosso”.",
      "errada, porque Vossa Senhoria foi abolida pelo Manual de Redação.",
      "certa apenas se a destinatária for mulher; se for homem, usa-se “vossa”.",
    ],
    answer: 1,
    explain:
      "Pronome de tratamento pede verbo na terceira pessoa e possessivo seu/sua. “Vosso” é o erro clássico. Vossa Senhoria continua prevista para as autoridades que não recebem Vossa Excelência.",
  },
  {
    id: "q-sis-5",
    subjectId: "sistemas",
    stem: "A estação não ingressa no domínio. O relógio do BIOS está cinco horas atrasado por pilha gasta. O efeito mais coerente com esse fato é",
    options: [
      "o Kerberos pode recusar a autenticação por diferença de horário.",
      "o IMAP passa a usar a porta 53.",
      "a máscara /24 se converte em /8 automaticamente.",
      "a VLAN de acesso vira trunk sem configuração.",
    ],
    answer: 0,
    explain:
      "Diferença grande de relógio entre estação e controlador de domínio faz a autenticação Kerberos falhar. É falha típica depois que a pilha da placa morre. As demais alternativas não têm esse nexo.",
  },
];
