import type { Subject } from "./types";

export const etica: Subject = {
  id: "etica",
  group: "especifico",
  title: "Ética e legislação",
  kicker: "Específico do cargo 202",
  icon: "scale",
  summary:
    "Ética do serviço público e cinco normas que a prova cita pelo número. O resumo não substitui a lei: serve para reconhecer o instituto e a pegadinha.",
  edital: [
    "Ética no setor público",
    "Lei nº 8.429/1992, com as alterações da Lei nº 14.230/2021",
    "Lei nº 12.527/2011 (acesso à informação)",
    "Lei nº 12.846/2013 (anticorrupção)",
    "Lei nº 9.784/1999 (processo administrativo federal)",
    "Resolução CFF nº 724/2022",
  ],
  lessons: [
    {
      id: "etica-publica",
      title: "Ética no setor público",
      minutes: 14,
      edital: "Item 1",
      blocks: [
        {
          kind: "p",
          text: "Moral é o conjunto de valores de um grupo num tempo. Ética é a reflexão sobre esses valores: o que deve ser feito e por quê. Direito é a norma imposta pelo Estado, com sanção. Nem tudo que é legal é ético, e a prova gosta de separar os três. No serviço público a distância encolhe, porque a Constituição já transforma moralidade em princípio jurídico.",
        },
        {
          kind: "p",
          text: "O art. 37 da Constituição exige da administração pública direta e indireta de todos os Poderes e esferas o respeito à legalidade, impessoalidade, moralidade, publicidade e eficiência. É a sigla LIMPE. O CRF-MG, como conselho profissional, integra a administração indireta federal na forma de autarquia de fiscalização. O técnico não “está fora” desses princípios por ser celetista ou estatutário: quem gere bem público e dado de terceiro responde a eles no que couber ao vínculo.",
        },
        {
          kind: "ul",
          items: [
            "**Legalidade:** só se faz o que a lei permite. O particular pode fazer o que a lei não proíbe; o agente público, não.",
            "**Impessoalidade:** o ato é do órgão, não do agente. Vedado usar o cargo para promover pessoa ou para perseguir desafeto.",
            "**Moralidade:** honestidade de propósito. Não basta o formato legal se a finalidade foi privada.",
            "**Publicidade:** o ato é conhecível, salvo sigilo legal. Publicidade não é marketing pessoal.",
            "**Eficiência:** bom uso do recurso e do tempo. Retrabalho evitável e chamado parado sem registro ferem esse princípio no dia a dia da TI.",
          ],
        },
        {
          kind: "p",
          text: "O Decreto nº 1.171/1994 aprova o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal. Continua sendo a referência clássica de prova no tema “ética no serviço público”, ao lado dos princípios constitucionais. Deveres que sempre caem: exercer a função com dignidade e zelo; atender com presteza; tratar as pessoas com urbanidade; não retardar o encaminhamento; manter sigilo sobre assunto da repartição; resistir a pressão de interesse particular; comunicar ilegalidade de que tiver ciência.",
        },
        {
          kind: "note",
          tone: "prova",
          title: "Vedações que viram questão",
          text: "Usar o cargo para proveito pessoal ou de parentes; aceitar presente que possa influir no ato; alterar ou deturpar o teor de documento; facilitar a fiscalização em troca de favor; discriminar; retirar bem ou documento sem autorização. No helpdesk, “ver o e-mail do usuário por curiosidade” é quebra de sigilo, não curiosidade inofensiva.",
        },
        {
          kind: "p",
          text: "Conflito de interesses aparece quando o julgamento do agente pode ser afetado por ganho próprio, de familiar ou de quem lhe oferece vantagem. A saída ética é declarar o impedimento e não participar do ato. Não se “compensa” o conflito sendo mais rigoroso com a outra parte.",
        },
      ],
    },
    {
      id: "improbidade",
      title: "Improbidade administrativa — Lei 8.429/1992",
      minutes: 16,
      edital: "Item 2",
      blocks: [
        {
          kind: "p",
          text: "A Lei nº 8.429/1992 pune o ato de improbidade administrativa. A Lei nº 14.230/2021 reescreveu pontos centrais. Prova recente cobra a lei já reformada. Quem estuda material antigo erra o dolo e o art. 11.",
        },
        {
          kind: "note",
          tone: "lei",
          title: "Dolo passou a ser exigido",
          text: "Depois da Lei 14.230/2021, a improbidade exige dolo: vontade livre e consciente de alcançar o resultado ilícito. Não basta a voluntariedade genérica de praticar o ato, e não se pune a modalidade culposa. Mera irregularidade, inabilidade ou divergência de interpretação da lei, sem fim ilícito, não caracterizam improbidade.",
        },
        {
          kind: "table",
          caption: "Três tipos — os artigos não mudaram de número",
          headers: ["Artigo", "Tipo", "Núcleo"],
          rows: [
            ["9º", "Enriquecimento ilícito", "Auferir vantagem patrimonial indevida em razão do cargo"],
            ["10", "Prejuízo ao erário", "Causar perda patrimonial, desvio, apropriação ou dilapidação de bens públicos — agora só a título de dolo"],
            ["11", "Atentado a princípios", "Violar dever de honestidade, imparcialidade, legalidade ou lealdade, no rol da lei"],
          ],
        },
        {
          kind: "p",
          text: "O art. 11 deixou de ser uma lista solta de exemplos. Após a reforma, o enquadramento depende de uma das condutas descritas no artigo. Não se condena por “ofensa genérica a princípio” sem o tipo legal. Nepotismo e outras figuras continuam no artigo, nos incisos que a reforma manteve ou reescreveu. Na dúvida da alternativa, desconfie da que diz “o art. 11 é meramente exemplificativo”.",
        },
        {
          kind: "ul",
          items: [
            "Sujeito ativo: agente público, e o terceiro que induz, concorre ou se beneficia, quando a lei alcança.",
            "A ação de improbidade é proposta pelo Ministério Público. Não confunda com processo administrativo disciplinar, que corre dentro do órgão e tem rito próprio.",
            "Sanções, dosadas conforme a gravidade (art. 12), incluem perda de bens acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos, multa e proibição de contratar com o poder público ou de receber incentivo. Ressarcimento do dano não se confunde com a multa: um devolve o que se perdeu; a outra pune.",
            "A reforma reforçou a dosimetria e limitou o bis in idem: sanções da mesma natureza já aplicadas em outras esferas devem ser compensadas, para não punir duas vezes pelo mesmo fato com o mesmo tipo de pena.",
            "Cabe acordo de não persecução civil, nos termos da lei reformada. Não é “anistia automática”: depende de requisitos e de homologação.",
            "A prescrição foi reescrita. O prazo geral cobrado em prova depois da reforma é de 8 anos, com causas de interrupção e de suspensão. Não use o prazo antigo de 5 anos como se ainda fosse a regra única.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Improbidade não é todo erro",
          text: "Errar um procedimento, divergir de interpretação razoável ou praticar ato sem dolo de resultado ilícito pode gerar correção administrativa, anulação ou até responsabilidade civil. Não vira, por si, ato de improbidade. A alternativa que chama qualquer ilegalidade de improbidade está errada depois de 2021.",
        },
      ],
    },
    {
      id: "lai",
      title: "Acesso à informação — Lei 12.527/2011",
      minutes: 14,
      edital: "Item 3",
      blocks: [
        {
          kind: "p",
          text: "A Lei de Acesso à Informação regulamenta o direito de receber dos órgãos públicos informação de interesse particular ou coletivo, previsto na Constituição. A regra é a publicidade. O sigilo é exceção e precisa caber na lei.",
        },
        {
          kind: "ul",
          items: [
            "**Transparência ativa:** o órgão publica sozinho (site, carta de serviços, dados abertos), sem esperar pedido.",
            "**Transparência passiva:** alguém pede. O pedido não precisa de motivo. Não se pode exigir que o requerente diga para que quer a informação de interesse público.",
            "O Serviço de Informações ao Cidadão (SIC) recebe o pedido. Pode ser balcão ou canal eletrônico.",
            "Se a informação estiver disponível, o acesso é imediato. Se não estiver, o prazo é de 20 dias, prorrogáveis por mais 10, com justificativa.",
            "Não cabe cobrar pelo teor da informação. Pode haver custo de reprodução (cópia), nos termos do regulamento, com isenções para quem não pode pagar.",
          ],
        },
        {
          kind: "table",
          caption: "Classificação do sigilo — prazos máximos",
          headers: ["Grau", "Prazo máximo", "Quem classifica, em linhas gerais"],
          rows: [
            ["Ultrassecreto", "25 anos", "Autoridades de cúpula previstas na lei (Presidência e equivalentes)"],
            ["Secreto", "15 anos", "Autoridades do escalão seguinte definido na lei"],
            ["Reservado", "5 anos", "Círculo mais largo de autoridades competentes"],
          ],
        },
        {
          kind: "p",
          text: "Informação pessoal relativa à intimidade, vida privada, honra e imagem tem acesso restrito pelo prazo máximo de 100 anos, independentemente de classificação de sigilo, com exceções da própria lei (consentimento, pesquisa que não identifique, ordem judicial, e hipóteses de interesse público previstas). Dado de profissional inscrito no CRF não é “público só porque está num sistema”: cadastro, processo ético e dado de saúde seguem regra própria.",
        },
        {
          kind: "ul",
          items: [
            "Não se classifica como sigilosa informação necessária à tutela judicial ou administrativa de direitos fundamentais, nem para ocultar irregularidade.",
            "Negativa de acesso tem de ser fundamentada e cabe recurso, subindo até as instâncias que a lei e o decreto preveem, incluindo controle pela CGU no Executivo federal.",
            "Servidor não pode ser responsabilizado por dar acesso a informação não sigilosa. Pode ser responsabilizado se esconder informação pública ou se vazar informação sigilosa.",
          ],
        },
        {
          kind: "note",
          tone: "dica",
          title: "No balcão da TI",
          text: "Pedido de “me manda a planilha de todos os inscritos com telefone e CPF” não se atende por educação. Encaminha-se a quem responde pela LAI no órgão. Extrair base inteira e enviar por e-mail é incidente, não atendimento.",
        },
      ],
    },
    {
      id: "anticorrupcao",
      title: "Lei Anticorrupção — 12.846/2013",
      minutes: 12,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "A Lei nº 12.846/2013 trata da responsabilidade de pessoas jurídicas por atos contra a administração pública, nacional ou estrangeira. O foco não é o servidor sozinho — esse continua sujeito a improbidade, penal e disciplinar. O foco é a empresa.",
        },
        {
          kind: "note",
          tone: "lei",
          title: "Responsabilidade objetiva",
          text: "Na esfera administrativa e civil, a pessoa jurídica responde sem precisar provar dolo ou culpa dela. Basta o ato lesivo praticado no seu interesse ou benefício. Isso não elimina a responsabilidade individual dos dirigentes e empregados que tiverem participado.",
        },
        {
          kind: "p",
          text: "Atos lesivos do art. 5º incluem prometer, oferecer ou dar vantagem indevida a agente público; financiar ou custear a prática; usar interposta pessoa para ocultar interesses; e, em licitação e contrato, fraudar o caráter competitivo, impedir a licitação, afastar licitante, fraudar contrato ou criar pessoa jurídica para participar. Também entra dificultar a apuração.",
        },
        {
          kind: "ul",
          items: [
            "Sanção administrativa principal: multa de 0,1% a 20% do faturamento bruto do exercício anterior ao da instauração, nunca inferior à vantagem auferida, quando for possível estimá-la. Se não der para usar o faturamento, a multa fica entre R$ 6 mil e R$ 60 milhões.",
            "Publicação extraordinária da decisão condenatória também é sanção.",
            "Dissolução compulsória, perda de bens e proibição de receber incentivo são sanções judiciais, não “multa que o gerente aplica na terça”.",
            "Programa de integridade (compliance) entra como circunstância que atenua a multa, nos critérios da lei e do regulamento. Não apaga o ato já praticado.",
            "Acordo de leniência, celebrado com quem colabora de forma efetiva, pode reduzir sanção se a empresa for a primeira a manifestar interesse, cessar o ato, admitir a participação e cooperar. Há regras de quem pode firmar o acordo no âmbito federal.",
            "A condenação administrativa gera inscrição no Cadastro Nacional de Empresas Punidas (CNEP).",
          ],
        },
        {
          kind: "p",
          text: "Para o técnico, o ponto prático é a licitação de equipamento e o contato com fornecedor de manutenção. Sugerir especificação dirigida para uma marca sem justificativa técnica, vazar proposta de concorrente ou aceitar “cortesia” da assistência técnica é terreno desta lei e da improbidade, não é jeitinho de compra.",
        },
      ],
    },
    {
      id: "processo",
      title: "Processo administrativo federal — Lei 9.784/1999",
      minutes: 14,
      edital: "Item 5",
      blocks: [
        {
          kind: "p",
          text: "A Lei nº 9.784/1999 regula o processo administrativo no âmbito da administração federal direta e indireta. Conselhos de fiscalização profissional, como o CRF, são autarquias federais e se submetem a ela quando não houver norma especial compatível. Processo administrativo não é processo judicial: corre dentro da administração para produzir ou revisar um ato.",
        },
        {
          kind: "p",
          text: "O art. 2º lista os princípios: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência. Motivação é o dever de explicar os fatos e o fundamento jurídico. Ato que nega, impõe dever ou decide recurso sem motivação é frágil.",
        },
        {
          kind: "ul",
          items: [
            "O processo pode começar de ofício ou a pedido do interessado.",
            "Interessado é quem inicia o processo, quem tem direito afetado, quem é atingido pela decisão e as organizações que representam interesses difusos, nos termos da lei.",
            "São direitos do administrado: ser tratado com respeito, ter ciência da tramitação, formular alegações, apresentar documentos, fazer-se assistir e, se cabível, ser representado.",
            "Há dever de impulsionar o processo de ofício, sem depender de cobrança do interessado a cada passo.",
            "O agente impedido ou suspeito deve comunicar o fato. Impedimento é mais grave e objetivo (interesse direto, parente na causa). Suspeição é amizade íntima ou inimizade notória, entre outras hipóteses da lei.",
          ],
        },
        {
          kind: "table",
          headers: ["Instituto", "Ideia", "Prazo de prova"],
          rows: [
            ["Recurso", "Leva a decisão a outra autoridade, em geral a superior", "10 dias, salvo lei específica (art. 59)"],
            ["Anulação", "Desfaz ato ilegal", "Pode ser de ofício; respeita o art. 54"],
            ["Revogação", "Desfaz ato válido por conveniência e oportunidade", "Não alcança direito já adquirido"],
            ["Decadência", "Perde-se o direito de anular ato que beneficie o interessado", "5 anos, salvo má-fé (art. 54)"],
          ],
        },
        {
          kind: "p",
          text: "Intimação faz o interessado saber do ato e, quando abre prazo, precisa ser clara quanto ao que se espera dele. Contam-se prazos em dias corridos, excluindo o dia do começo e incluindo o do vencimento, salvo disposição em contrário; prorrogam-se para o dia útil seguinte se caírem em dia sem expediente. A lei admite reconhecimento de firma dispensado quando o servidor puder confrontar a assinatura, e admite atos por meio eletrônico conforme a evolução normativa — o essencial é a ciência inequívoca.",
        },
        {
          kind: "note",
          tone: "dica",
          title: "O que isso tem a ver com chamado de TI",
          text: "Chamado de suporte não é processo da Lei 9.784. Vira tema da lei quando produz efeito jurídico sobre o usuário externo: indeferimento de acesso a sistema, eliminação de prazo, juntada de documento digital num processo do conselho. Aí há interessado, motivação e recurso. “O sistema não deixa” não substitui a motivação.",
        },
      ],
    },
    {
      id: "cff-724",
      title: "Resolução CFF nº 724/2022",
      minutes: 14,
      edital: "Item 6",
      blocks: [
        {
          kind: "p",
          text: "A Resolução CFF nº 724, de 29 de abril de 2022, publicada no Diário Oficial da União em 24 de maio de 2022, aprova três blocos num só ato: o Código de Ética da profissão farmacêutica, o Código de Processo Ético e as infrações com as regras de sanção ético-disciplinar. Revogou a disciplina anterior reunida na Resolução CFF nº 711/2021. Vale para farmacêuticos. O técnico de informática não é julgado por esse código como profissional da farmácia, mas trabalha no órgão que o aplica e a prova cobra o texto.",
        },
        {
          kind: "ul",
          items: [
            "O código parte do princípio de que o exercício farmacêutico tem dimensão ética, além da legal. A transgressão pode gerar processo ético mesmo quando também houver outras esferas (sanitária, penal, cível).",
            "Há deveres com o paciente e a sociedade (informação, sigilo, qualidade, recusa de prática que ponha a saúde em risco), deveres com a profissão e deveres perante os conselhos.",
            "Entre as proibições clássicas está exercer simultaneamente a Medicina, e produzir, manter ou dispensar produto sem identificação clara da substância, da quantidade e da rastreabilidade, fora das exceções legais (como regras próprias da dispensação hospitalar).",
            "Publicidade profissional não pode prometer resultado enganoso, sensacionalismo ou captação indevida. O técnico que mexe em site e rede do conselho não “inventa” peça de divulgação de farmacêutico.",
          ],
        },
        {
          kind: "table",
          caption: "Sanções ético-disciplinares — individualização obrigatória",
          headers: ["Sanção", "Observação de prova"],
          rows: [
            ["Advertência", "Sem publicidade; fica registrada no prontuário"],
            ["Advertência com a palavra censura", "Também sem publicidade; registro no prontuário"],
            ["Multa", "De 1 a 3 salários mínimos regionais; dobra na reincidência"],
            ["Suspensão do exercício", "De 3 a 12 meses; cabe em falta grave, pronúncia criminal ou prisão por sentença"],
            ["Eliminação", "Perda de requisito para integrar o CRF, nos termos da Lei nº 3.820/1960, inclusive hipóteses graves de conduta previstas na resolução"],
          ],
        },
        {
          kind: "p",
          text: "Falta grave, para fim de suspensão, inclui conduta que resulte em lesão corporal ou morte; dano coletivo ou ambiental, ainda que culposo; constrangimento de terceiro; e fato que corresponda a ilícito penal. A pena se individualiza com razoabilidade e proporcionalidade. Atenuantes usuais desse microssistema: ausência de antecedentes, reparação voluntária do dano, confissão espontânea relevante, caso fortuito ou força maior. Agravantes: dolo, dano comprovado, vantagem indevida, conluio, vítima especialmente vulnerável (criança, gestante, incapaz, pessoa idosa) e reincidência.",
        },
        {
          kind: "ul",
          items: [
            "O processo ético garante contraditório e ampla defesa. Corre no CRF e admite recurso ao CFF.",
            "A resolução autoriza atos eletrônicos, observadas as normas de assinatura e de identificação.",
            "A punibilidade prescreve em cinco anos, contados do conhecimento do fato pelo presidente do CRF, com causas de interrupção. Não confunda com os 8 anos da improbidade nem com os 5 anos de decadência da Lei 9.784.",
            "Sigilo do processo ético e dos dados do profissional é regra de trabalho para quem administra o sistema. Acesso “para aprender o software” com processo real é desvio.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Três prazos de cinco anos que não são o mesmo",
          text: "Decadência para anular ato administrativo favorável (Lei 9.784, art. 54): 5 anos. Prescrição ética da Resolução CFF 724: 5 anos do conhecimento pelo presidente do CRF. Prescrição da improbidade após a Lei 14.230: regra geral de 8 anos. Se a alternativa mistura os institutos, está errada.",
        },
      ],
    },
  ],
};
