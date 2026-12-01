import type { Subject } from "./types";

export const portugues: Subject = {
  id: "portugues",
  group: "basico",
  title: "Língua Portuguesa",
  kicker: "Conhecimentos básicos",
  icon: "languages",
  summary:
    "Interpretação, gramática de uso e redação oficial. A banca cobra o texto pronto: o que se infere, o que se reescreve e o que o Manual da Presidência manda.",
  edital: [
    "Compreensão e interpretação de textos de gêneros variados",
    "Tipos e gêneros textuais",
    "Ortografia oficial",
    "Coesão: referenciação, substituição, conectores, tempos e modos verbais",
    "Morfossintaxe, coordenação, subordinação e pontuação",
    "Concordância, regência, crase e colocação pronominal",
    "Reescrita, significação e níveis de formalidade",
    "Redação oficial e Manual de Redação da Presidência da República",
  ],
  lessons: [
    {
      id: "leitura",
      title: "Leitura que a prova pede",
      minutes: 18,
      edital: "Itens 1, 2 e 6",
      blocks: [
        {
          kind: "p",
          text: "Em concurso, compreender não é repetir o texto com outras palavras soltas. É localizar a tese, separar fato de opinião e marcar o limite entre o que está escrito e o que você só acha plausível.",
        },
        { kind: "h", text: "Três operações" },
        {
          kind: "ul",
          items: [
            "**Localizar:** a resposta está explícita. Volte ao parágrafo e sublinhe o trecho.",
            "**Inferir:** a resposta não está escrita, mas decorre do que está. Exige pista no texto.",
            "**Extrapolação:** a alternativa acrescenta dados, juízo ou consequência que o texto não autoriza. Quase sempre é a errada mais bonita.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Como eliminar",
          text: "Palavras absolutas (sempre, nunca, somente, todos, prova cabalmente) costumam trair a alternativa. Se o texto diz “pode contribuir”, a opção “garante a solução” está errada.",
        },
        { kind: "h", text: "Tipo, gênero e objetivo" },
        {
          kind: "p",
          text: "Tipo é o modo de organizar: narrar (fatos no tempo), descrever (traços de um ser ou cena), expor (explicar um conceito), argumentar (defender um ponto) e injungir (orientar uma ação: manuais, editais, protocolos). Gênero é a forma social: notícia, editorial, artigo, charge, ofício, e-mail funcional, relatório, bula, ata.",
        },
        {
          kind: "table",
          caption: "O que cada gênero costuma cobrar",
          headers: ["Gênero", "Pista", "Pegadinha"],
          rows: [
            ["Notícia", "Lead com o quê, quem, quando, onde", "Tratar o título opinativo como fato"],
            ["Editorial / artigo", "Tese e argumentos", "Achar que é texto neutro"],
            ["Texto injuntivo", "Verbos no imperativo ou infinitivo", "Confundir com narrativa"],
            ["Charge", "Texto + imagem; ironia", "Ler só a legenda ao pé da letra"],
          ],
        },
        {
          kind: "p",
          text: "Intertextualidade é diálogo com outro texto: citação, paráfrase, paródia, referência. A questão pergunta o efeito (reforçar, ironizar, contestar), não só “há outro texto”.",
        },
        { kind: "h", text: "Significação na reescrita" },
        {
          kind: "ul",
          items: [
            "**Denotação** é o sentido do dicionário; **conotação** é o sentido de contexto, figura, ironia.",
            "Sinônimo perfeito quase não existe. “Barato” não substitui “acessível” num texto sobre política pública.",
            "Ambiguidade nasce de pronome sem antecedente claro, de adjunto mal colocado ou de verbo com dois sujeitos possíveis.",
            "Nominalização (“realizar a instalação” em vez de “instalar”) deixa o texto mais formal e mais pesado. Em redação oficial, use com medida.",
          ],
        },
      ],
    },
    {
      id: "ortografia-coesao",
      title: "Ortografia e coesão",
      minutes: 16,
      edital: "Itens 3 e 4",
      blocks: [
        { kind: "h", text: "Os quatro porquês" },
        {
          kind: "table",
          headers: ["Forma", "Quando", "Exemplo"],
          rows: [
            ["por que", "Pergunta, ou “pelo qual”", "Por que o link caiu? / a razão por que o link caiu"],
            ["porque", "Resposta, explicação", "Caiu porque o cabo soltou."],
            ["por quê", "Fim de pergunta, antes de pausa", "O cabo soltou por quê?"],
            ["porquê", "Substantivo: o motivo", "Não acharam o porquê da queda."],
          ],
        },
        {
          kind: "ul",
          items: [
            "Mal (oposto de bem) e mau (oposto de bom). “Mal configurado”, “usuário mau-humorado” não: mau-humor é com hífen no adjetivo mau-humorado; “está mal-humorado”.",
            "Há (verbo haver = existe / tempo decorrido), a (preposição ou artigo), à (crase).",
            "Onde é lugar físico. Em ideia, texto ou situação abstrata, use em que. “O parágrafo onde…” está errado; “o parágrafo em que…”.",
            "Acento diferencial que ainda importa em prova: pôr (verbo) e por (preposição); porquê (substantivo já visto).",
            "Trema sumiu das palavras portuguesas. Permanece só em nome estrangeiro e derivados que o conservem, como Müller.",
          ],
        },
        {
          kind: "note",
          tone: "dica",
          title: "Hífen que ainda cai",
          text: "Usa-se hífen quando o prefixo termina na mesma vogal que inicia o segundo elemento (anti-inflamatório, micro-ondas) e com prefixos antes de h (anti-higiênico). Não se usa quando as vogais são diferentes (autoescola, infraestrutura, extraoficial) nem em paraquedas e mandachuva, formas já aglutinadas que a banca adora.",
        },
        { kind: "h", text: "Amarração do texto" },
        {
          kind: "p",
          text: "Coesão é o costura visível. Coerência é o sentido que não se contradiz. Dá para um texto estar gramaticamente colado e ainda assim incoerente.",
        },
        {
          kind: "terms",
          items: [
            { t: "Referenciação", d: "Pronome, sinônimo ou elipse retomam um termo. “O switch travou. Ele foi substituído.” Ele = switch." },
            { t: "Substituição", d: "Uma palavra vale por outra já dita: “o equipamento”, “o problema”, “isso”." },
            { t: "Repetição", d: "Às vezes é recurso (ênfase). Em prova, repetição desnecessária piora a reescrita." },
            { t: "Conector", d: "Mas, porém, portanto, pois, embora, caso, a fim de. Trocar o conector muda a relação lógica — é a questão clássica." },
          ],
        },
        {
          kind: "table",
          caption: "Conector errado, relação errada",
          headers: ["Relação", "Exemplos", "Não confunda com"],
          rows: [
            ["Oposição", "mas, porém, contudo, todavia, entretanto", "pois explicativo"],
            ["Conclusão", "logo, portanto, por isso, assim", "adversativa"],
            ["Causa", "porque, já que, visto que, uma vez que", "finalidade"],
            ["Finalidade", "para, a fim de, com o objetivo de", "causa"],
            ["Concessão", "embora, ainda que, mesmo que", "condição (se, caso)"],
            ["Condição", "se, caso, desde que, contanto que", "tempo"],
          ],
        },
        {
          kind: "p",
          text: "Tempos verbais: narração de chamado antigo pede pretérito (registrou, substituiu). Procedimento e regra permanente pedem presente (o backup ocorre à noite; configura-se o usuário). Não misture os dois no mesmo parágrafo sem motivo. “Se o cabo soltar, o link cai” (futuro do subjuntivo + presente) é a correlação certa de condição possível. “Se o cabo soltasse, o link cairia” é hipótese mais distante.",
        },
      ],
    },
    {
      id: "morfossintaxe",
      title: "Classes, período e pontuação",
      minutes: 18,
      edital: "Item 5, até 5.4",
      blocks: [
        {
          kind: "p",
          text: "A banca não pede o nome da classe por vaidade. Pede porque a classe muda a regência, a concordância e a vírgula.",
        },
        {
          kind: "table",
          headers: ["Classe", "Função na prova", "Exemplo de armadilha"],
          rows: [
            ["Substantivo", "Núcleo do sujeito e do objeto", "Nominalização esconde quem pratica a ação"],
            ["Adjetivo", "Concordância nominal", "“Meio-dia e meio” (meio concorda: meia hora)"],
            ["Artigo", "Define e marca gênero para a crase", "“a” artigo + “a” preposição"],
            ["Pronome", "Retoma ou substitui; colocação", "“o qual” versus “cujo”"],
            ["Verbo", "Núcleo do predicado; tempo e voz", "Sujeito depois do verbo"],
            ["Advérbio", "Modifica verbo, adjetivo ou outro advérbio", "“não” atrai próclise"],
            ["Preposição", "Liga e rege", "Regência verbal"],
            ["Conjunção", "Liga orações", "Coordenação ou subordinação"],
          ],
        },
        { kind: "h", text: "Coordenação e subordinação" },
        {
          kind: "p",
          text: "Orações coordenadas são independentes na sintaxe: “O chamado foi aberto e o técnico compareceu.” Subordinadas dependem de outra: “O chamado foi aberto porque o link caiu” (causal); “Quando o link cair, abra o chamado” (temporal); “É preciso que o backup feche” (subjetiva); “Peço que o usuário reinicie” (objetiva); “O switch que travou foi trocado” (adjetiva); “Chegou tão tarde que o plantão já tinha saído” (consecutiva).",
        },
        {
          kind: "note",
          tone: "prova",
          title: "Cujo",
          text: "Cujo equivale a “do qual” e concorda com o que vem depois, nunca com o antecedente: “o usuário cujo chamado está aberto” (chamado é masculino). Não se diz “cujo o” nem “cujo seu”. Entre o cujo e o substantivo seguinte não entra artigo.",
        },
        { kind: "h", text: "Vírgula que reprova" },
        {
          kind: "ul",
          items: [
            "Não se separa sujeito e verbo com vírgula. “O técnico de plantão, substituiu o cabo” está errado.",
            "Não se separa verbo e objeto direto. “Registrou, o chamado” está errado.",
            "Vírgula obrigatória no vocativo: “Senhor usuário, reinicie a sessão.”",
            "Aposto explicativo vai entre vírgulas: “O Active Directory, serviço de diretório da Microsoft, guarda as contas.”",
            "Adjunto adverbial longo deslocado para o início aceita vírgula: “Após o fechamento do expediente, o backup é disparado.” Curto, a vírgula é facultativa.",
            "Orações adjetivas explicativas (comentário, entre vírgulas) não restringem. Restritivas não levam vírgula e limitam: “Usuários que não trocaram a senha serão bloqueados” (só esses).",
            "Enumeração: vírgula entre itens; não há vírgula antes de “e” se ele apenas fecha a série, salvo se houver ênfase ou sujeitos diferentes.",
          ],
        },
      ],
    },
    {
      id: "concordancia-crase",
      title: "Concordância, regência, crase e pronomes",
      minutes: 20,
      edital: "Itens 5.5 a 5.8",
      blocks: [
        { kind: "h", text: "Concordância verbal que cai" },
        {
          kind: "ul",
          items: [
            "Sujeito composto antes do verbo: plural. “O cabo e a porta falharam.”",
            "Sujeito depois do verbo: pode concordar com o mais próximo ou ir ao plural. “Falhou o cabo e a porta” ou “Falharam o cabo e a porta”. As duas estão aceitas; a banca explora isso em reescrita.",
            "Porcentagem: o verbo pode ir com o número ou com o termo especificador. “1% dos chamados ficou / ficaram sem solução.” Se o número estiver determinado (os 30%, esses 30%), prevalece o plural quando o sentido é plural.",
            "Haver no sentido de existir ou de tempo é impessoal: “Havia falhas.” “Há dois dias o link oscila.” Nunca “haviam falhas”.",
            "Fazer indicando tempo é impessoal: “Faz três dias que o certificado venceu.”",
            "Partícula “se”: se for apassivadora com verbo transitivo direto, o verbo concorda com o sujeito paciente. “Vendem-se licenças.” “Precisa-se de cabos” (indeterminado, singular, porque o verbo é transitivo indireto).",
            "Coletivo: singular se estiver sozinho (“A equipe chegou”); plural se a ênfase for nos membros especificados (“A equipe de técnicos chegaram” é evitada na norma culta; o seguro em prova é singular, ou plural com o substantivo no plural: “Os técnicos da equipe chegaram”).",
          ],
        },
        { kind: "h", text: "Concordância nominal" },
        {
          kind: "ul",
          items: [
            "Adjetivo depois de dois substantivos de gêneros diferentes vai, de preferência, ao masculino plural: “cabo e porta danificados”. Ou concorda com o mais próximo: “cabo e porta danificada”.",
            "“Anexo”, “incluso” e “quite” variam: “as notas vão anexas”. “Em anexo” é invariável.",
            "“Meio” no sentido de “um pouco” é invariável: “a sala está meio quente”. No sentido de metade, concorda: “meia hora”.",
            "“Bastante” antes de adjetivo é invariável (“salas bastante quentes”); antes de substantivo, varia (“bastantes chamados”).",
          ],
        },
        { kind: "h", text: "Regência — o verbo pede preposição" },
        {
          kind: "table",
          headers: ["Verbo", "Regência cobrada", "Evite"],
          rows: [
            ["Assistir", "Assistir ao filme (ver). Assistir o doente (ajudar).", "“Assistir o filme” no sentido de ver"],
            ["Aspirar", "Aspirar ao cargo (desejar). Aspirar o pó (sugar).", "“Aspirar o cargo”"],
            ["Visar", "Visar ao resultado (almejar). Visar o cheque (rubricar).", "“Visar o resultado”"],
            ["Preferir", "Preferir A a B. Sem “mais” e sem “do que”.", "“Preferir mais A do que B”"],
            ["Implicar", "Implicar atraso (acarretar, sem preposição).", "“Implicar em atraso” na norma estrita"],
            ["Esquecer / lembrar", "Esquecer o fato, ou esquecer-se do fato.", "“Esquecer do fato” sem o pronome"],
            ["Chegar / ir", "Chegar a, ir a. Não “chegar em” na norma culta.", "“Chegou em Belo Horizonte”"],
            ["Obedecer / desobedecer", "Tradicionalmente “obedecer a alguém”; a prova ainda vê transitivo indireto.", "Tratar como se não houvesse preposição"],
          ],
        },
        {
          kind: "p",
          text: "Quem e que também pedem a preposição do verbo. “O cargo a que ele aspira.” “A ferramenta de que precisamos.” “O usuário a quem entreguei o equipamento.” Se a preposição some, a regência quebrou.",
        },
        { kind: "h", text: "Crase em cinco testes" },
        {
          kind: "ol",
          items: [
            "Troque o feminino por um masculino. Se aparecer “ao”, há crase. “Entreguei o relatório à gerência” (ao setor). “Entreguei o relatório a alguém” (a alguém, sem artigo: não há crase).",
            "Antes de palavra masculina, verbo ou a maioria dos pronomes indefinidos, não há crase: “a prazo”, “a partir de”, “a quem”, “a uma colega” (artigo indefinido bloqueia).",
            "Há crase em locuções femininas: à noite, às vezes, à medida que, às pressas. Cuidado: “a princípio” (no início) não tem crase; “em princípio” é outra expressão.",
            "Horas determinadas: “às 8 horas”, “à uma hora”. “Após as 18h” não usa crase porque já há “as”.",
            "“Àquele, àquela, àquilo” quando o “a” é preposição: “Refiro-me àquele chamado.”",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Casa, terra, distância",
          text: "“Voltou a casa” (a própria) não tem crase. “Voltou à casa dos pais” tem. “Veio à terra” (o chão, oposição a bordo) tem; “voltou a terra natal” no sentido de país de origem, a tradição de prova é sem crase quando “terra” está indeterminada, e com crase se especificada: “voltou à terra dos avós”. Distância indeterminada: “à distância”. Determinada: “a uma distância de 3 m”, sem crase.",
        },
        { kind: "h", text: "Colocação do pronome átono" },
        {
          kind: "ul",
          items: [
            "**Próclise** (pronome antes): palavra negativa, pronome relativo, conjunção subordinativa, advérbio sem vírgula, pronome indefinido. “Não se abre o rack.” “O cabo que se soltou.” “Quando se reinicia o serviço…”",
            "**Ênclise** (pronome depois): início de frase e imperativo afirmativo. “Abriu-se o chamado.” Nunca comece com “Se abriu”.",
            "**Mesóclise:** futuro do presente e do pretérito, se nada atrair próclise. “Reinstalar-se-á o driver.” “Entregar-lhe-ia o equipamento.” Com “não”, volta a próclise: “Não se reinstalará”.",
            "Locução verbal: o pronome pode ir antes do verbo auxiliar (“não se pode abrir”) ou depois do principal (“pode abrir-se”), conforme a atração. Não se coloca pronome no meio solto de jeito “pode se abrir” na norma rígida de prova antiga — muitas bancas ainda marcam isso como errado em texto formal. No padrão escrito de concurso, prefira “não se pode abrir” ou “pode-se abrir”.",
          ],
        },
      ],
    },
    {
      id: "redacao-oficial",
      title: "Redação oficial — Manual da Presidência",
      minutes: 18,
      edital: "Item 7 e 7.1",
      blocks: [
        {
          kind: "p",
          text: "A referência do edital é o Manual de Redação da Presidência da República. A edição cobrada é a 3ª, de 2018. Ela simplificou os expedientes e trocou a fonte.",
        },
        {
          kind: "note",
          tone: "lei",
          title: "O que deixou de existir",
          text: "Até a 2ª edição havia três expedientes parecidos: aviso (entre ministros), ofício (demais autoridades) e memorando (dentro do mesmo órgão). Na 3ª edição essa distinção acabou. Os três casos passam a se chamar ofício e seguem o padrão ofício. Telegrama e fax saíram. O e-mail ganhou tratamento de documento oficial.",
        },
        { kind: "h", text: "Atributos" },
        {
          kind: "p",
          text: "A redação oficial se caracteriza por clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma padrão da língua portuguesa. Impessoalidade não é frieza: é não escrever opinião pessoal nem “eu acho”. O texto fala em nome do órgão.",
        },
        { kind: "h", text: "Forma do padrão ofício" },
        {
          kind: "ul",
          items: [
            "Fonte Calibri ou Carlito, corpo 12 no texto. Citações longas em corpo menor (11) e notas de rodapé em 10.",
            "Papel A4. Margens usuais do manual: 3 cm à esquerda, 1,5 cm à direita, 2 cm acima e abaixo.",
            "Cabeçalho só na primeira página, com o brasão e o nome do órgão.",
            "Identificação do expediente à esquerda: tipo, número, ano e sigla. Exemplo: Ofício nº 12/2026/GTI.",
            "Local e data à direita, por extenso, mês em minúscula, sem zero à esquerda, com ponto: Belo Horizonte, 1º de dezembro de 2026.",
            "Vocativo, não o pronome de tratamento solto. “Senhor Gerente,” — e não “Digníssimo” nem “Ilustríssimo”, formas abolidas.",
            "Texto alinhado de modo justificado, espaçamento simples. Com três ou mais parágrafos, numeram-se.",
            "Fecho: Respeitosamente para autoridade de hierarquia superior; Atenciosamente para a mesma hierarquia ou inferior.",
            "Nome do signatário em maiúsculas, com o cargo logo abaixo. Quem assina por substituição ou interinidade deve deixar isso claro.",
          ],
        },
        { kind: "h", text: "Pronomes de tratamento" },
        {
          kind: "table",
          headers: ["Destinatário", "Tratamento", "Vocativo"],
          rows: [
            ["Chefes de Poder", "Vossa Excelência", "Excelentíssimo Senhor … (forma excepcional)"],
            ["Ministros, governadores, prefeitos, secretários e altas autoridades", "Vossa Excelência", "Senhor Ministro, / Senhora Governadora,"],
            ["Demais autoridades e particulares", "Vossa Senhoria", "Senhor Gerente, / Senhora Coordenadora,"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Excelentíssimo fica restrito aos chefes de Poder. Não se distribui a qualquer autoridade.",
            "O verbo fica na 3ª pessoa: “Vossa Senhoria autoriza”, nunca “autorizais”.",
            "O possessivo é seu/sua, não vosso: “Vossa Senhoria deve indicar seu substituto.”",
            "Adjetivos concordam com a pessoa real: “Vossa Senhoria está convocada” se a destinatária for mulher.",
            "“Doutor” não se usa de forma automática. O tratamento Senhor já é formal.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "E-mail oficial",
          text: "O manual trata o correio eletrônico como comunicação oficial. Vale o mesmo padrão de língua: assunto claro, impessoalidade, fecho adequado, sem abreviações de chat e sem emoticon. Anexo citado no corpo. Informações de sigilo não vão em e-mail comum.",
        },
        {
          kind: "p",
          text: "No CRF-MG, o técnico escreve chamados, relatórios operacionais e mensagens a usuários e fornecedores. A prova pode pedir para reescrever um parágrafo informal (“a gente resetou a senha dele e ficou de boa”) no padrão culto e impessoal: “A senha foi redefinida e o acesso foi testado com o usuário.”",
        },
      ],
    },
  ],
};
