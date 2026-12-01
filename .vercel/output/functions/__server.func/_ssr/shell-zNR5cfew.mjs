import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as PenLine, i as Search, o as Menu, r as Timer, s as BookOpen, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-zNR5cfew.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var atualidades = {
	id: "atualidades",
	group: "basico",
	title: "Atualidades",
	kicker: "Somente a prova discursiva do nível médio",
	icon: "newspaper",
	summary: "Não cai como decoreba de manchete na objetiva deste cargo. Cai na redação: um tema contemporâneo, um ponto de vista e um texto impessoal e bem encadeado.",
	edital: ["Tópicos atuais de recursos hídricos, segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia", "Uso restrito à prova discursiva dos cargos de nível médio"],
	lessons: [
		{
			id: "o-que-cai",
			title: "O que a discursiva faz com a atualidade",
			minutes: 12,
			edital: "Cabeçalho do bloco de atualidades",
			blocks: [
				{
					kind: "p",
					text: "O edital limita atualidades à prova discursiva dos cargos de nível médio. Técnico em Informática está nesse grupo. A objetiva cobra o conteúdo listado nas outras matérias; a redação pode cruzar um fato contemporâneo com um problema de administração, de tecnologia ou de serviço público."
				},
				{
					kind: "ul",
					items: [
						"A banca não premia a manchete decorada. Premia relação de causa, um dado compreendido e uma conclusão compatível com o serviço público.",
						"Opinião cabe, desde que argumentada e impessoal. “Eu acho um absurdo” não é argumento. “A medida tensiona o piso constitucional de saúde porque…” é.",
						"Não invente número. Se não tiver certeza do percentual, descreva a tendência e a fonte de tipo (“órgãos de controle”, “piso constitucional”), sem cifra falsa.",
						"Fuja de partido e de ataque a pessoa. O texto avalia forma e raciocínio, não militância."
					]
				},
				{
					kind: "note",
					tone: "prova",
					title: "Estrutura que cabe em qualquer tema",
					text: "1) Apresente o problema em 4 ou 5 linhas, com o recorte. 2) Desenvolva dois parágrafos de causas ou efeitos, cada um com uma ideia só. 3) Feche com um encaminhamento concreto, compatível com a legalidade e com o papel do Estado — não com uma solução mágica."
				}
			]
		},
		{
			id: "eixos",
			title: "Eixos que conversam com o CRF-MG",
			minutes: 16,
			edital: "Lista de áreas do item 1",
			blocks: [
				{
					kind: "p",
					text: "O cargo é numa autarquia de fiscalização da farmácia. Um tema genérico de tecnologia fica mais forte se você mostrar o efeito sobre saúde, dado pessoal, serviço público ou uso de recurso. Estes eixos são estáveis; os exemplos de conjuntura precisam ser revistos na semana da prova em veículo de referência."
				},
				{
					kind: "h",
					text: "Saúde e regulação"
				},
				{
					kind: "p",
					text: "A Constituição trata a saúde como direito e dever do Estado (art. 196) e organiza o SUS. A União tem piso mínimo de aplicação em saúde, tradicionalmente ligado à receita. Assistência farmacêutica, rastreio de medicamento, combate à falsificação e o trabalho dos conselhos profissionais entram nesse guarda-chuva. Um texto bom não transforma o CRF em hospital: o conselho fiscaliza o exercício e o estabelecimento, não presta a assistência no lugar do SUS."
				},
				{
					kind: "h",
					text: "Economia e gasto público"
				},
				{
					kind: "p",
					text: "No fim de 2026 o debate fiscal voltou a tocar despesas obrigatórias: pisos de saúde e de educação e emendas de execução obrigatória, dentro do limite de crescimento do gasto da União. O ponto de prova não é apostar se uma PEC “vai passar”. É explicar o conflito: piso protege a área; teto ou limite protege a solvência; os dois são escolhas constitucionais que o Congresso precisa conciliar. Para a educação, o piso federal clássico é parcela da receita de impostos; para a saúde, parcela da receita corrente líquida. Confira o percentual vigente no texto constitucional antes de citar número."
				},
				{
					kind: "h",
					text: "Tecnologia e energia"
				},
				{
					kind: "ul",
					items: [
						"Serviços digitais do Estado (identidade, peticionamento, teletrabalho) aumentam o alcance e concentram risco: indisponibilidade, vazamento e exclusão de quem não tem conectividade.",
						"Inteligência artificial em serviço público pede responsabilidade sobre o dado de treinamento, o viés e a decisão que continua sendo de um agente público, não “do sistema”.",
						"Data center consome energia e água de resfriamento. Digitalização não é automaticamente sustentável. Eficiência, descarte de eletrônico e vida útil do equipamento são a ponte com a ecologia do edital."
					]
				},
				{
					kind: "h",
					text: "Ambiente, água, segurança, mobilidade"
				},
				{
					kind: "p",
					text: "Queimadas, crise hídrica e eventos extremos ligam ecologia a saúde (respiratório, vetor, medicamento sensível à temperatura). Segurança pública e transporte aparecem quando o tema for desigualdade de acesso ao serviço — fila, deslocamento até uma seção do conselho, entrega de medicamento. Relações internacionais cabem em cadeia de suprimento de fármaco, princípio ativo importado e acordo sanitário. Não force o eixo se o comando da redação for outro."
				},
				{
					kind: "note",
					tone: "dica",
					title: "Rotina de 20 minutos",
					text: "Três vezes por semana, leia uma reportagem longa de veículo com editoria (não um corte de rede social). Anote em quatro linhas: fato, quem decide, quem é afetado, qual o conflito de valores. Esse cartão vira parágrafo de desenvolvimento."
				}
			]
		},
		{
			id: "escrever",
			title: "Como escrever a discursiva",
			minutes: 14,
			edital: "Habilidade de síntese e avaliação, item 22.1",
			blocks: [
				{
					kind: "p",
					text: "Discursiva de concurso se perde mais por fuga ao tema e por texto genérico do que por uma vírgula. O comando (“disserte”, “proponha”, “comente o texto motivador”) manda no plano. Leia duas vezes antes de escrever."
				},
				{
					kind: "ol",
					items: [
						"Sublinhe os verbos do comando e o recorte. Se pediu “desafios da digitalização no serviço público”, não entregue um texto só sobre história da internet.",
						"Faça um plano de cinco linhas no rascunho: tese, argumento 1, argumento 2, encaminhamento.",
						"Primeiro parágrafo: contexto mínimo + tese. Sem “desde os primórdios da humanidade”.",
						"Cada parágrafo do meio: uma frase-tópico, uma explicação, um exemplo ou consequência.",
						"Último parágrafo: retome a tese sem copiar e feche com medida possível (governança, capacitação, transparência, contingência), não com slogan.",
						"Reserve tempo para reler concordância, crase e repetição da mesma palavra três vezes na linha."
					]
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "O que zera ou derruba nota",
					text: "Fuga total ao tema, texto identificável (nome, assinatura, marca), desrespeito ao número de linhas, linguagem ofensiva, e cópia integral do texto motivador. Letra ilegível também custa, se a prova for manuscrita. Treine em folha, não só no teclado."
				},
				{
					kind: "p",
					text: "Há um espaço de treino nesta apostila, na seção Discursiva, com temas prováveis e um roteiro para revelar depois que você escrever. Escrever primeiro e comparar depois vale mais do que ler modelo pronto."
				}
			]
		}
	]
};
var etica = {
	id: "etica",
	group: "especifico",
	title: "Ética e legislação",
	kicker: "Específico do cargo 202",
	icon: "scale",
	summary: "Ética do serviço público e cinco normas que a prova cita pelo número. O resumo não substitui a lei: serve para reconhecer o instituto e a pegadinha.",
	edital: [
		"Ética no setor público",
		"Lei nº 8.429/1992, com as alterações da Lei nº 14.230/2021",
		"Lei nº 12.527/2011 (acesso à informação)",
		"Lei nº 12.846/2013 (anticorrupção)",
		"Lei nº 9.784/1999 (processo administrativo federal)",
		"Resolução CFF nº 724/2022"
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
					text: "Moral é o conjunto de valores de um grupo num tempo. Ética é a reflexão sobre esses valores: o que deve ser feito e por quê. Direito é a norma imposta pelo Estado, com sanção. Nem tudo que é legal é ético, e a prova gosta de separar os três. No serviço público a distância encolhe, porque a Constituição já transforma moralidade em princípio jurídico."
				},
				{
					kind: "p",
					text: "O art. 37 da Constituição exige da administração pública direta e indireta de todos os Poderes e esferas o respeito à legalidade, impessoalidade, moralidade, publicidade e eficiência. É a sigla LIMPE. O CRF-MG, como conselho profissional, integra a administração indireta federal na forma de autarquia de fiscalização. O técnico não “está fora” desses princípios por ser celetista ou estatutário: quem gere bem público e dado de terceiro responde a eles no que couber ao vínculo."
				},
				{
					kind: "ul",
					items: [
						"**Legalidade:** só se faz o que a lei permite. O particular pode fazer o que a lei não proíbe; o agente público, não.",
						"**Impessoalidade:** o ato é do órgão, não do agente. Vedado usar o cargo para promover pessoa ou para perseguir desafeto.",
						"**Moralidade:** honestidade de propósito. Não basta o formato legal se a finalidade foi privada.",
						"**Publicidade:** o ato é conhecível, salvo sigilo legal. Publicidade não é marketing pessoal.",
						"**Eficiência:** bom uso do recurso e do tempo. Retrabalho evitável e chamado parado sem registro ferem esse princípio no dia a dia da TI."
					]
				},
				{
					kind: "p",
					text: "O Decreto nº 1.171/1994 aprova o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal. Continua sendo a referência clássica de prova no tema “ética no serviço público”, ao lado dos princípios constitucionais. Deveres que sempre caem: exercer a função com dignidade e zelo; atender com presteza; tratar as pessoas com urbanidade; não retardar o encaminhamento; manter sigilo sobre assunto da repartição; resistir a pressão de interesse particular; comunicar ilegalidade de que tiver ciência."
				},
				{
					kind: "note",
					tone: "prova",
					title: "Vedações que viram questão",
					text: "Usar o cargo para proveito pessoal ou de parentes; aceitar presente que possa influir no ato; alterar ou deturpar o teor de documento; facilitar a fiscalização em troca de favor; discriminar; retirar bem ou documento sem autorização. No helpdesk, “ver o e-mail do usuário por curiosidade” é quebra de sigilo, não curiosidade inofensiva."
				},
				{
					kind: "p",
					text: "Conflito de interesses aparece quando o julgamento do agente pode ser afetado por ganho próprio, de familiar ou de quem lhe oferece vantagem. A saída ética é declarar o impedimento e não participar do ato. Não se “compensa” o conflito sendo mais rigoroso com a outra parte."
				}
			]
		},
		{
			id: "improbidade",
			title: "Improbidade administrativa — Lei 8.429/1992",
			minutes: 16,
			edital: "Item 2",
			blocks: [
				{
					kind: "p",
					text: "A Lei nº 8.429/1992 pune o ato de improbidade administrativa. A Lei nº 14.230/2021 reescreveu pontos centrais. Prova recente cobra a lei já reformada. Quem estuda material antigo erra o dolo e o art. 11."
				},
				{
					kind: "note",
					tone: "lei",
					title: "Dolo passou a ser exigido",
					text: "Depois da Lei 14.230/2021, a improbidade exige dolo: vontade livre e consciente de alcançar o resultado ilícito. Não basta a voluntariedade genérica de praticar o ato, e não se pune a modalidade culposa. Mera irregularidade, inabilidade ou divergência de interpretação da lei, sem fim ilícito, não caracterizam improbidade."
				},
				{
					kind: "table",
					caption: "Três tipos — os artigos não mudaram de número",
					headers: [
						"Artigo",
						"Tipo",
						"Núcleo"
					],
					rows: [
						[
							"9º",
							"Enriquecimento ilícito",
							"Auferir vantagem patrimonial indevida em razão do cargo"
						],
						[
							"10",
							"Prejuízo ao erário",
							"Causar perda patrimonial, desvio, apropriação ou dilapidação de bens públicos — agora só a título de dolo"
						],
						[
							"11",
							"Atentado a princípios",
							"Violar dever de honestidade, imparcialidade, legalidade ou lealdade, no rol da lei"
						]
					]
				},
				{
					kind: "p",
					text: "O art. 11 deixou de ser uma lista solta de exemplos. Após a reforma, o enquadramento depende de uma das condutas descritas no artigo. Não se condena por “ofensa genérica a princípio” sem o tipo legal. Nepotismo e outras figuras continuam no artigo, nos incisos que a reforma manteve ou reescreveu. Na dúvida da alternativa, desconfie da que diz “o art. 11 é meramente exemplificativo”."
				},
				{
					kind: "ul",
					items: [
						"Sujeito ativo: agente público, e o terceiro que induz, concorre ou se beneficia, quando a lei alcança.",
						"A ação de improbidade é proposta pelo Ministério Público. Não confunda com processo administrativo disciplinar, que corre dentro do órgão e tem rito próprio.",
						"Sanções, dosadas conforme a gravidade (art. 12), incluem perda de bens acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos, multa e proibição de contratar com o poder público ou de receber incentivo. Ressarcimento do dano não se confunde com a multa: um devolve o que se perdeu; a outra pune.",
						"A reforma reforçou a dosimetria e limitou o bis in idem: sanções da mesma natureza já aplicadas em outras esferas devem ser compensadas, para não punir duas vezes pelo mesmo fato com o mesmo tipo de pena.",
						"Cabe acordo de não persecução civil, nos termos da lei reformada. Não é “anistia automática”: depende de requisitos e de homologação.",
						"A prescrição foi reescrita. O prazo geral cobrado em prova depois da reforma é de 8 anos, com causas de interrupção e de suspensão. Não use o prazo antigo de 5 anos como se ainda fosse a regra única."
					]
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "Improbidade não é todo erro",
					text: "Errar um procedimento, divergir de interpretação razoável ou praticar ato sem dolo de resultado ilícito pode gerar correção administrativa, anulação ou até responsabilidade civil. Não vira, por si, ato de improbidade. A alternativa que chama qualquer ilegalidade de improbidade está errada depois de 2021."
				}
			]
		},
		{
			id: "lai",
			title: "Acesso à informação — Lei 12.527/2011",
			minutes: 14,
			edital: "Item 3",
			blocks: [
				{
					kind: "p",
					text: "A Lei de Acesso à Informação regulamenta o direito de receber dos órgãos públicos informação de interesse particular ou coletivo, previsto na Constituição. A regra é a publicidade. O sigilo é exceção e precisa caber na lei."
				},
				{
					kind: "ul",
					items: [
						"**Transparência ativa:** o órgão publica sozinho (site, carta de serviços, dados abertos), sem esperar pedido.",
						"**Transparência passiva:** alguém pede. O pedido não precisa de motivo. Não se pode exigir que o requerente diga para que quer a informação de interesse público.",
						"O Serviço de Informações ao Cidadão (SIC) recebe o pedido. Pode ser balcão ou canal eletrônico.",
						"Se a informação estiver disponível, o acesso é imediato. Se não estiver, o prazo é de 20 dias, prorrogáveis por mais 10, com justificativa.",
						"Não cabe cobrar pelo teor da informação. Pode haver custo de reprodução (cópia), nos termos do regulamento, com isenções para quem não pode pagar."
					]
				},
				{
					kind: "table",
					caption: "Classificação do sigilo — prazos máximos",
					headers: [
						"Grau",
						"Prazo máximo",
						"Quem classifica, em linhas gerais"
					],
					rows: [
						[
							"Ultrassecreto",
							"25 anos",
							"Autoridades de cúpula previstas na lei (Presidência e equivalentes)"
						],
						[
							"Secreto",
							"15 anos",
							"Autoridades do escalão seguinte definido na lei"
						],
						[
							"Reservado",
							"5 anos",
							"Círculo mais largo de autoridades competentes"
						]
					]
				},
				{
					kind: "p",
					text: "Informação pessoal relativa à intimidade, vida privada, honra e imagem tem acesso restrito pelo prazo máximo de 100 anos, independentemente de classificação de sigilo, com exceções da própria lei (consentimento, pesquisa que não identifique, ordem judicial, e hipóteses de interesse público previstas). Dado de profissional inscrito no CRF não é “público só porque está num sistema”: cadastro, processo ético e dado de saúde seguem regra própria."
				},
				{
					kind: "ul",
					items: [
						"Não se classifica como sigilosa informação necessária à tutela judicial ou administrativa de direitos fundamentais, nem para ocultar irregularidade.",
						"Negativa de acesso tem de ser fundamentada e cabe recurso, subindo até as instâncias que a lei e o decreto preveem, incluindo controle pela CGU no Executivo federal.",
						"Servidor não pode ser responsabilizado por dar acesso a informação não sigilosa. Pode ser responsabilizado se esconder informação pública ou se vazar informação sigilosa."
					]
				},
				{
					kind: "note",
					tone: "dica",
					title: "No balcão da TI",
					text: "Pedido de “me manda a planilha de todos os inscritos com telefone e CPF” não se atende por educação. Encaminha-se a quem responde pela LAI no órgão. Extrair base inteira e enviar por e-mail é incidente, não atendimento."
				}
			]
		},
		{
			id: "anticorrupcao",
			title: "Lei Anticorrupção — 12.846/2013",
			minutes: 12,
			edital: "Item 4",
			blocks: [
				{
					kind: "p",
					text: "A Lei nº 12.846/2013 trata da responsabilidade de pessoas jurídicas por atos contra a administração pública, nacional ou estrangeira. O foco não é o servidor sozinho — esse continua sujeito a improbidade, penal e disciplinar. O foco é a empresa."
				},
				{
					kind: "note",
					tone: "lei",
					title: "Responsabilidade objetiva",
					text: "Na esfera administrativa e civil, a pessoa jurídica responde sem precisar provar dolo ou culpa dela. Basta o ato lesivo praticado no seu interesse ou benefício. Isso não elimina a responsabilidade individual dos dirigentes e empregados que tiverem participado."
				},
				{
					kind: "p",
					text: "Atos lesivos do art. 5º incluem prometer, oferecer ou dar vantagem indevida a agente público; financiar ou custear a prática; usar interposta pessoa para ocultar interesses; e, em licitação e contrato, fraudar o caráter competitivo, impedir a licitação, afastar licitante, fraudar contrato ou criar pessoa jurídica para participar. Também entra dificultar a apuração."
				},
				{
					kind: "ul",
					items: [
						"Sanção administrativa principal: multa de 0,1% a 20% do faturamento bruto do exercício anterior ao da instauração, nunca inferior à vantagem auferida, quando for possível estimá-la. Se não der para usar o faturamento, a multa fica entre R$ 6 mil e R$ 60 milhões.",
						"Publicação extraordinária da decisão condenatória também é sanção.",
						"Dissolução compulsória, perda de bens e proibição de receber incentivo são sanções judiciais, não “multa que o gerente aplica na terça”.",
						"Programa de integridade (compliance) entra como circunstância que atenua a multa, nos critérios da lei e do regulamento. Não apaga o ato já praticado.",
						"Acordo de leniência, celebrado com quem colabora de forma efetiva, pode reduzir sanção se a empresa for a primeira a manifestar interesse, cessar o ato, admitir a participação e cooperar. Há regras de quem pode firmar o acordo no âmbito federal.",
						"A condenação administrativa gera inscrição no Cadastro Nacional de Empresas Punidas (CNEP)."
					]
				},
				{
					kind: "p",
					text: "Para o técnico, o ponto prático é a licitação de equipamento e o contato com fornecedor de manutenção. Sugerir especificação dirigida para uma marca sem justificativa técnica, vazar proposta de concorrente ou aceitar “cortesia” da assistência técnica é terreno desta lei e da improbidade, não é jeitinho de compra."
				}
			]
		},
		{
			id: "processo",
			title: "Processo administrativo federal — Lei 9.784/1999",
			minutes: 14,
			edital: "Item 5",
			blocks: [
				{
					kind: "p",
					text: "A Lei nº 9.784/1999 regula o processo administrativo no âmbito da administração federal direta e indireta. Conselhos de fiscalização profissional, como o CRF, são autarquias federais e se submetem a ela quando não houver norma especial compatível. Processo administrativo não é processo judicial: corre dentro da administração para produzir ou revisar um ato."
				},
				{
					kind: "p",
					text: "O art. 2º lista os princípios: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência. Motivação é o dever de explicar os fatos e o fundamento jurídico. Ato que nega, impõe dever ou decide recurso sem motivação é frágil."
				},
				{
					kind: "ul",
					items: [
						"O processo pode começar de ofício ou a pedido do interessado.",
						"Interessado é quem inicia o processo, quem tem direito afetado, quem é atingido pela decisão e as organizações que representam interesses difusos, nos termos da lei.",
						"São direitos do administrado: ser tratado com respeito, ter ciência da tramitação, formular alegações, apresentar documentos, fazer-se assistir e, se cabível, ser representado.",
						"Há dever de impulsionar o processo de ofício, sem depender de cobrança do interessado a cada passo.",
						"O agente impedido ou suspeito deve comunicar o fato. Impedimento é mais grave e objetivo (interesse direto, parente na causa). Suspeição é amizade íntima ou inimizade notória, entre outras hipóteses da lei."
					]
				},
				{
					kind: "table",
					headers: [
						"Instituto",
						"Ideia",
						"Prazo de prova"
					],
					rows: [
						[
							"Recurso",
							"Leva a decisão a outra autoridade, em geral a superior",
							"10 dias, salvo lei específica (art. 59)"
						],
						[
							"Anulação",
							"Desfaz ato ilegal",
							"Pode ser de ofício; respeita o art. 54"
						],
						[
							"Revogação",
							"Desfaz ato válido por conveniência e oportunidade",
							"Não alcança direito já adquirido"
						],
						[
							"Decadência",
							"Perde-se o direito de anular ato que beneficie o interessado",
							"5 anos, salvo má-fé (art. 54)"
						]
					]
				},
				{
					kind: "p",
					text: "Intimação faz o interessado saber do ato e, quando abre prazo, precisa ser clara quanto ao que se espera dele. Contam-se prazos em dias corridos, excluindo o dia do começo e incluindo o do vencimento, salvo disposição em contrário; prorrogam-se para o dia útil seguinte se caírem em dia sem expediente. A lei admite reconhecimento de firma dispensado quando o servidor puder confrontar a assinatura, e admite atos por meio eletrônico conforme a evolução normativa — o essencial é a ciência inequívoca."
				},
				{
					kind: "note",
					tone: "dica",
					title: "O que isso tem a ver com chamado de TI",
					text: "Chamado de suporte não é processo da Lei 9.784. Vira tema da lei quando produz efeito jurídico sobre o usuário externo: indeferimento de acesso a sistema, eliminação de prazo, juntada de documento digital num processo do conselho. Aí há interessado, motivação e recurso. “O sistema não deixa” não substitui a motivação."
				}
			]
		},
		{
			id: "cff-724",
			title: "Resolução CFF nº 724/2022",
			minutes: 14,
			edital: "Item 6",
			blocks: [
				{
					kind: "p",
					text: "A Resolução CFF nº 724, de 29 de abril de 2022, publicada no Diário Oficial da União em 24 de maio de 2022, aprova três blocos num só ato: o Código de Ética da profissão farmacêutica, o Código de Processo Ético e as infrações com as regras de sanção ético-disciplinar. Revogou a disciplina anterior reunida na Resolução CFF nº 711/2021. Vale para farmacêuticos. O técnico de informática não é julgado por esse código como profissional da farmácia, mas trabalha no órgão que o aplica e a prova cobra o texto."
				},
				{
					kind: "ul",
					items: [
						"O código parte do princípio de que o exercício farmacêutico tem dimensão ética, além da legal. A transgressão pode gerar processo ético mesmo quando também houver outras esferas (sanitária, penal, cível).",
						"Há deveres com o paciente e a sociedade (informação, sigilo, qualidade, recusa de prática que ponha a saúde em risco), deveres com a profissão e deveres perante os conselhos.",
						"Entre as proibições clássicas está exercer simultaneamente a Medicina, e produzir, manter ou dispensar produto sem identificação clara da substância, da quantidade e da rastreabilidade, fora das exceções legais (como regras próprias da dispensação hospitalar).",
						"Publicidade profissional não pode prometer resultado enganoso, sensacionalismo ou captação indevida. O técnico que mexe em site e rede do conselho não “inventa” peça de divulgação de farmacêutico."
					]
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
						["Eliminação", "Perda de requisito para integrar o CRF, nos termos da Lei nº 3.820/1960, inclusive hipóteses graves de conduta previstas na resolução"]
					]
				},
				{
					kind: "p",
					text: "Falta grave, para fim de suspensão, inclui conduta que resulte em lesão corporal ou morte; dano coletivo ou ambiental, ainda que culposo; constrangimento de terceiro; e fato que corresponda a ilícito penal. A pena se individualiza com razoabilidade e proporcionalidade. Atenuantes usuais desse microssistema: ausência de antecedentes, reparação voluntária do dano, confissão espontânea relevante, caso fortuito ou força maior. Agravantes: dolo, dano comprovado, vantagem indevida, conluio, vítima especialmente vulnerável (criança, gestante, incapaz, pessoa idosa) e reincidência."
				},
				{
					kind: "ul",
					items: [
						"O processo ético garante contraditório e ampla defesa. Corre no CRF e admite recurso ao CFF.",
						"A resolução autoriza atos eletrônicos, observadas as normas de assinatura e de identificação.",
						"A punibilidade prescreve em cinco anos, contados do conhecimento do fato pelo presidente do CRF, com causas de interrupção. Não confunda com os 8 anos da improbidade nem com os 5 anos de decadência da Lei 9.784.",
						"Sigilo do processo ético e dos dados do profissional é regra de trabalho para quem administra o sistema. Acesso “para aprender o software” com processo real é desvio."
					]
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "Três prazos de cinco anos que não são o mesmo",
					text: "Decadência para anular ato administrativo favorável (Lei 9.784, art. 54): 5 anos. Prescrição ética da Resolução CFF 724: 5 anos do conhecimento pelo presidente do CRF. Prescrição da improbidade após a Lei 14.230: regra geral de 8 anos. Se a alternativa mistura os institutos, está errada."
				}
			]
		}
	]
};
var gestao = {
	id: "gestao",
	group: "especifico",
	title: "Nuvem, dados e serviços",
	kicker: "Específico do cargo 202",
	icon: "cloud",
	summary: "IaaS, PaaS e SaaS sem marketing; SQL suficiente para conferir um cadastro; e a língua da central de serviços: incidente, requisição, problema e mudança.",
	edital: [
		"IaaS, PaaS, SaaS e nuvem pública, privada e híbrida",
		"Banco relacional, chaves e consulta SQL de conferência",
		"Central de serviços, catálogo, SLA, incidente, requisição, problema e mudança"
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
					text: "Nuvem é o uso de recurso de TI (servidor, disco, aplicação) como serviço, pela rede, em geral com cobrança pelo uso e com a operação pesada nas mãos de um provedor. O edital pede os três modelos de serviço e os três de implantação, mais o suporte ao usuário que acessa isso."
				},
				{
					kind: "table",
					caption: "Quem administra o quê",
					headers: [
						"Modelo",
						"O provedor entrega",
						"O órgão ainda cuida",
						"Exemplo de cara"
					],
					rows: [
						[
							"IaaS",
							"Máquina, rede e disco virtuais",
							"Sistema operacional, patch, aplicação e dado",
							"Servidor virtual no provedor"
						],
						[
							"PaaS",
							"Plataforma para rodar aplicação",
							"A aplicação e os dados dela",
							"Ambiente de publicação de sistema"
						],
						[
							"SaaS",
							"O software pronto",
							"Conta, permissão e o uso correto",
							"E-mail e editor na nuvem, sistema oferecido como site"
						]
					]
				},
				{
					kind: "p",
					text: "Responsabilidade compartilhada: quanto mais “pronto” o modelo, menos patch de sistema o órgão instala e mais a configuração da conta importa. No SaaS, a falha típica não é disco cheio no servidor — é licença, MFA, compartilhamento aberto e perfil sem permissão. No IaaS, a máquina virtual desatualizada é problema do órgão, não “culpa da nuvem”."
				},
				{
					kind: "table",
					headers: [
						"Implantação",
						"Onde roda",
						"Quando faz sentido"
					],
					rows: [
						[
							"Pública",
							"Infraestrutura do provedor, compartilhada entre clientes",
							"E-mail, reunião, sistema que o contrato aceita fora de casa"
						],
						[
							"Privada",
							"Recurso dedicado ao órgão, no seu CPD ou num provedor exclusivo",
							"Dado e sistema que a regra manda ficar sob controle direto"
						],
						[
							"Híbrida",
							"As duas, ligadas",
							"Arquivo interno com autenticação no diretório, e correio na nuvem"
						]
					]
				},
				{
					kind: "ul",
					items: [
						"Suporte ao usuário de nuvem: conferir licença, redefinir MFA sem desligar o único fator sem procedimento, testar em outro navegador, distinguir “serviço fora do ar para todo mundo” de “só esta conta”. Página de status do provedor entra no chamado.",
						"Ambiente de desenvolvimento, teste, homologação e produção, citados no edital, não compartilham base. Homologação é onde o usuário confere antes de ir para a produção. Testar direto em produção é como ensaiar a plenária no voto oficial.",
						"Dado na nuvem continua sendo dado do órgão. O contrato e a lei dizem onde ele pode morar. “Subi a planilha no meu Drive pessoal porque é mais rápido” tira o dado da governança."
					]
				},
				{
					kind: "note",
					tone: "prova",
					title: "Não troque as siglas",
					text: "SaaS não é “servidor como serviço”. Servidor virtual é IaaS. Plataforma para publicar código é PaaS. Aplicação pronta no navegador é SaaS. A alternativa inverte as três de propósito."
				}
			]
		},
		{
			id: "sql",
			title: "Banco relacional e SQL de conferência",
			minutes: 16,
			edital: "Item 2",
			blocks: [
				{
					kind: "p",
					text: "Banco relacional guarda dados em tabelas. Cada linha é um registro; cada coluna é um atributo. A chave primária identifica a linha sem repetir e sem ficar nula: o número de inscrição, o patrimônio, o id do chamado. A chave estrangeira é o valor, nesta tabela, que aponta para a primária de outra: o chamado guarda o id do equipamento."
				},
				{
					kind: "code",
					text: "equipamento                    chamado\n-------------------------          --------------------------\nid_equip  PK  patrimonio          id_chamado PK\nmodelo                          id_equip   FK → equipamento\nsetor                           aberto_em\n                                    sintoma"
				},
				{
					kind: "p",
					text: "Relação um-para-muitos: um equipamento tem vários chamados; cada chamado aponta para um equipamento. Muitos-para-muitos (usuário e sistema, quando um usuário acessa vários e um sistema tem vários usuários) vira uma terceira tabela. A prova de noção raramente passa disso."
				},
				{
					kind: "h",
					text: "Consultas que conferem dado"
				},
				{
					kind: "p",
					text: "SQL de conferência não é para alterar produção. SELECT lê. UPDATE, DELETE e DROP mudam ou destroem. No cargo, a rotina segura é ler, exportar o que a gerência pediu e deixar alteração para quem desenvolve o sistema, em ambiente adequado."
				},
				{
					kind: "code",
					text: "-- chamados abertos de um setor, do mais novo ao mais antigo\nSELECT id_chamado, sintoma, aberto_em\nFROM chamado\nWHERE status = 'aberto' AND setor = 'Fiscalização'\nORDER BY aberto_em DESC;\n\n-- quantos equipamentos por setor\nSELECT setor, COUNT(*) AS total\nFROM equipamento\nGROUP BY setor;\n\n-- chamado com o modelo do equipamento (só os que têm equipamento)\nSELECT c.id_chamado, e.patrimonio, e.modelo\nFROM chamado c\nINNER JOIN equipamento e ON e.id_equip = c.id_equip;"
				},
				{
					kind: "ul",
					items: [
						"WHERE filtra linha antes de agrupar. HAVING filtra grupo depois do GROUP BY. “Setores com mais de 10 equipamentos” usa HAVING COUNT(*) > 10.",
						"INNER JOIN traz só o par que existe dos dois lados. Chamado sem equipamento fica de fora. LEFT JOIN mantém a tabela da esquerda mesmo sem par: serve para achar chamado órfão.",
						"COUNT(*) conta linhas. COUNT(coluna) ignora nulo nessa coluna. A diferença cai em prova.",
						"Aspas simples marcam texto. Número vai sem aspas. Data depende do banco; não invente formato se a ferramenta já mostra o campo.",
						"NULL não é zero e não é texto vazio. Comparação “= NULL” não funciona como se espera; usa-se IS NULL."
					]
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "Consulta em produção",
					text: "Um SELECT mal escrito em tabela grande pode travar o sistema do expediente. Sem índice e sem filtro, “só vou olhar” vira incidente. Peça a visão ou o relatório pronto. Se for imperativo consultar, filtre pela chave, limite as linhas e faça fora do horário de pico, com ciência de quem administra o banco."
				}
			]
		},
		{
			id: "itsm",
			title: "Central de serviços e o ciclo do chamado",
			minutes: 14,
			edital: "Item 3",
			blocks: [
				{
					kind: "p",
					text: "Gestão de serviços de TI organiza o que a área entrega para a atividade-fim — no CRF, a fiscalização e o atendimento a profissionais, técnicos e estabelecimentos. O vocabulário abaixo é o que provas chamam de noção de ITIL, mesmo quando o edital não usa a sigla."
				},
				{
					kind: "terms",
					items: [
						{
							t: "Central de serviços",
							d: "Ponto único de contato. O usuário não escolhe o técnico de corredor: registra, e a central distribui. Evita pedido perdido no chat pessoal."
						},
						{
							t: "Catálogo",
							d: "A lista do que pode ser pedido, com pré-requisito e prazo. “Instalar o editor padrão” está no catálogo. “Criar um sistema novo até sexta” não é item de catálogo."
						},
						{
							t: "SLA",
							d: "Acordo de nível de serviço: meta combinada, por exemplo tempo para iniciar um chamado crítico. Não é a mesma coisa que o tempo que o técnico acha razoável."
						},
						{
							t: "Incidente",
							d: "Interrupção ou degradação não planejada. A impressora do protocolo parou."
						},
						{
							t: "Requisição",
							d: "Pedido padrão de algo previsto. Um mouse novo, um acesso já catalogado, a instalação de um software homologado."
						},
						{
							t: "Problema",
							d: "A causa de um ou mais incidentes. Três quedas do mesmo switch na semana deixam de ser três azar e viram um problema com causa para eliminar."
						},
						{
							t: "Mudança",
							d: "Alteração controlada: trocar o switch de núcleo, atualizar o sistema do conselho, mudar uma regra de firewall permanente."
						}
					]
				},
				{
					kind: "p",
					text: "Prioridade combina impacto e urgência. Alto impacto e alta urgência passam na frente. Muita urgência emocional com impacto mínimo não fura a fila de quem parou o atendimento ao público. O técnico explica a ordem; não discute no grito e não fura no silêncio."
				},
				{
					kind: "table",
					headers: [
						"Situação",
						"Classifique como",
						"Por quê"
					],
					rows: [
						[
							"O sistema de inscrição está fora do ar",
							"Incidente",
							"Serviço que deveria funcionar degradou"
						],
						[
							"Novo farmacêutico pede acesso já previsto ao sistema",
							"Requisição",
							"Pedido padrão, não é falha"
						],
						[
							"O sistema cai toda segunda 8h",
							"Problema (além dos incidentes)",
							"Há causa repetida para investigar"
						],
						[
							"Atualizar esse sistema na sexta à noite",
							"Mudança",
							"Alteração planejada, com volta atrás"
						]
					]
				},
				{
					kind: "ul",
					items: [
						"Mudança padrão é pré-aprovada e de baixo risco (trocar toner homologado, talvez). Mudança normal passa por avaliação. Mudança emergencial existe para incidente grave e, ainda assim, se documenta depois.",
						"Plano de retorno: o que fazer se a mudança piorar. Sem retorno, a mudança não está pronta.",
						"Escalar não é confessar derrota. Escalar é levar a quem tem ferramenta ou alçada, com o histórico. Pular nível sem registro deixa dois técnicos na mesma máquina.",
						"Encerrar com confirmação do usuário. Solução de contorno (workaround) devolve o trabalho enquanto o problema de fundo segue aberto. Não se fecha o problema só porque hoje voltou a imprimir com a impressora emprestada.",
						"Relatório operacional que a gerência pede — volume de chamados, tempo, reincidência, equipamento que mais falha — sai dessa base. Sem registro não há relatório; há opinião."
					]
				},
				{
					kind: "note",
					tone: "dica",
					title: "O cargo no meio do fluxo",
					text: "O edital mistura ajuda de desenvolvimento (ambientes de teste e homologação, suporte aos sistemas feitos pela gerência) com operação. O técnico prepara o ambiente, reproduz o erro com passo claro e devolve fato. Não altera código de produção “para ajudar” nem publica versão porque o usuário pediu na recepção."
				}
			]
		}
	]
};
var infoBasica = {
	id: "info-basica",
	group: "basico",
	title: "Noções de Informática",
	kicker: "Conhecimentos básicos — todos os cargos",
	icon: "monitor",
	summary: "O bloco comum a todos os cargos. É mais raso que a parte específica do técnico, mas cai hardware, Windows, segurança, dados e as suítes de escritório.",
	edital: [
		"Hardware e software: funcionamento e componentes",
		"Redes: conceitos básicos",
		"Windows 10 e 11",
		"Segurança da informação e malware",
		"Dados: conceitos, atributos, métricas, transformação",
		"Ciência de dados e governança da informação",
		"Power BI, Office, LibreOffice e Google Workspace"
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
					text: "Hardware é a parte física. Software é a parte lógica: instruções. Sozinhos, os dois não entregam serviço. O firmware (BIOS/UEFI) é o programa gravado na placa que acorda a máquina antes do sistema operacional."
				},
				{
					kind: "table",
					headers: [
						"Componente",
						"Função",
						"Sinal de defeito comum"
					],
					rows: [
						[
							"Processador",
							"Executa instruções",
							"Desliga sob carga, superaquecimento"
						],
						[
							"Memória RAM",
							"Guarda o que está em uso; perde conteúdo sem energia",
							"Tela azul, falha ao abrir vários programas"
						],
						[
							"Armazenamento",
							"Guarda dados com a máquina desligada (HD, SSD)",
							"Arquivo que não abre, boot lento, clique no HD"
						],
						[
							"Placa-mãe",
							"Interliga CPU, memória, armazenamento e portas",
							"Não liga, sem vídeo, portas mortas"
						],
						[
							"Fonte",
							"Converte a rede elétrica nas tensões da máquina",
							"Não liga, reinício aleatório"
						],
						[
							"GPU",
							"Gera a imagem; pode estar no processador",
							"Sem sinal no monitor, artefato na tela"
						]
					]
				},
				{
					kind: "ul",
					items: [
						"**Software de sistema:** o sistema operacional. Administra hardware e oferece base aos programas.",
						"**Software de aplicação:** editor de texto, navegador, sistema do conselho.",
						"**Driver:** tradutor entre o sistema e um hardware específico. Sem o driver certo, a impressora “existe” e não imprime.",
						"**Software livre** pode ser usado, estudado, modificado e redistribuído, nos termos da licença. Gratuito não é sinônimo de livre: há grátis que não se pode alterar, e há livre que se cobra pelo suporte."
					]
				},
				{
					kind: "note",
					tone: "dica",
					title: "Memória que a prova troca",
					text: "RAM é volátil e rápida. HD/SSD é não volátil e maior. Cache fica no processador e é ainda mais rápido que a RAM. ROM/firmware não se apaga no desligar comum. “Aumentar a RAM acelera o disco” é frase errada: são peças de papéis diferentes."
				}
			]
		},
		{
			id: "redes-nocao",
			title: "Redes em uma página",
			minutes: 12,
			edital: "Item 2",
			blocks: [
				{
					kind: "p",
					text: "Rede é um conjunto de equipamentos que trocam dados. LAN é a rede local (o prédio). WAN liga redes distantes; a Internet é a WAN pública mundial. Intranet usa os mesmos protocolos da Internet, mas fica restrita à organização. Extranet abre um pedaço da intranet a parceiros."
				},
				{
					kind: "terms",
					items: [
						{
							t: "IP",
							d: "Endereço lógico da máquina na rede. IPv4 tem o formato 192.168.0.10."
						},
						{
							t: "MAC",
							d: "Endereço físico da placa de rede, gravado de fábrica. O switch usa o MAC; o roteador encaminha pelo IP."
						},
						{
							t: "DNS",
							d: "Traduz nome (crfmg.org.br) em IP. Se o DNS falha, o site “não existe” mesmo com o cabo bom."
						},
						{
							t: "DHCP",
							d: "Entrega IP automaticamente. Sem DHCP e sem IP manual, a estação fica sem endereço útil."
						},
						{
							t: "Gateway",
							d: "A porta de saída da rede local, em geral o roteador."
						}
					]
				},
				{
					kind: "p",
					text: "Switch liga equipamentos na rede local e encaminha pelo endereço MAC. Roteador liga redes diferentes e escolhe caminho pelo IP. Ponto de acesso oferece Wi-Fi. Modem converte o sinal do provedor. Numa caixa só de “roteador Wi-Fi doméstico” esses papéis vêm juntos; na prova, separam-se."
				},
				{
					kind: "note",
					tone: "prova",
					title: "Cabo versus velocidade",
					text: "Para o bloco básico basta saber: rede cabeada é mais estável para servidor, videoconferência e impressora fixa; rede sem fio ganha mobilidade e perde previsibilidade (interferência, distância, senha fraca)."
				}
			]
		},
		{
			id: "windows-nocao",
			title: "Windows 10 e 11 no dia a dia",
			minutes: 14,
			edital: "Item 3",
			blocks: [
				{
					kind: "p",
					text: "Windows 10 e 11 são a mesma família. O 11 exige TPM 2.0, boot seguro e processador da lista da Microsoft, e muda a barra de tarefas e o menu Iniciar para o centro. Para a prova básica, o que importa é achar configuração, arquivo, usuário e atualização."
				},
				{
					kind: "ul",
					items: [
						"**Conta local** existe só naquele computador. **Conta Microsoft** sincroniza alguns ajustes na nuvem. **Conta de domínio** (Active Directory) é a do órgão: a senha vale nas estações ingressadas.",
						"Explorador de Arquivos: Este Computador, pastas de usuário, unidades de rede. Extensão (.docx, .pdf) diz o tipo; ocultá-la esconde vírus que se disfarça de documento.",
						"Atalhos de prova: Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola, Ctrl+Z desfaz, Ctrl+Shift+Esc abre o Gerenciador de Tarefas, Windows+L bloqueia, Alt+F4 fecha a janela, Windows+I abre Configurações.",
						"Windows Update instala correções de segurança. Adiar para sempre é risco, não economia.",
						"Lixeira guarda exclusão local até esvaziar. Arquivo em pen drive ou em alguns comandos some direto. Shift+Delete pula a lixeira.",
						"Área de transferência guarda um item por vez no comportamento clássico; versões recentes têm histórico (Windows+V)."
					]
				},
				{
					kind: "p",
					text: "Permissão de arquivo não é o mesmo que senha de login. Dá para entrar no Windows e ainda assim o sistema negar uma pasta. Isso é controle de acesso, não “computador quebrado”."
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "Configurações e Painel de Controle",
					text: "Os dois convivem. Configurações é a interface nova; várias ferramentas de técnico (dispositivos, contas avançadas, programas antigos) ainda abrem pelo Painel de Controle ou por um console .msc. Não existe “o Painel foi extinto” como resposta absoluta no Windows 10/11."
				}
			]
		},
		{
			id: "seguranca-nocao",
			title: "Segurança para todos os cargos",
			minutes: 12,
			edital: "Item 4",
			blocks: [
				{
					kind: "p",
					text: "Segurança da informação protege a confidencialidade (só quem deve ver), a integridade (o dado não foi alterado sem autorização) e a disponibilidade (o dado está lá quando precisa). Um backup que ninguém testa falha na disponibilidade no dia da pane."
				},
				{
					kind: "table",
					headers: [
						"Ameaça",
						"Como chega",
						"O que fazer"
					],
					rows: [
						[
							"Vírus",
							"Arquivo executado",
							"Não abrir anexo inesperado; antivírus atualizado"
						],
						[
							"Worm",
							"Sozinho, pela rede",
							"Atualizar o sistema; não expor serviço sem necessidade"
						],
						[
							"Cavalo de Troia",
							"Programa que parece útil",
							"Baixar só de fonte oficial"
						],
						[
							"Ransomware",
							"Cifra os arquivos e pede resgate",
							"Backup separado da máquina; não pagar por conta própria"
						],
						[
							"Phishing",
							"Mensagem falsa pedindo senha ou clique",
							"Conferir o endereço real; o órgão não pede senha por e-mail"
						]
					]
				},
				{
					kind: "ul",
					items: [
						"Senha não se compartilha, não se anota no monitor e não se reutiliza em site pessoal.",
						"Cadeado do navegador (HTTPS) cifra o caminho. Não garante que o site seja honesto: um golpe também pode ter cadeado.",
						"Pendrive achado não se conecta no computador do trabalho.",
						"Atualização fecha falha conhecida. Antivírus sem atualização olha para ameaça velha."
					]
				}
			]
		},
		{
			id: "dados",
			title: "Dados, métricas e governança",
			minutes: 14,
			edital: "Itens 5 e 6",
			blocks: [
				{
					kind: "p",
					text: "Dado é o registro bruto: um número de inscrição, uma data, um “sim”. Informação é o dado em contexto, que muda uma decisão. “47” é dado; “47 chamados de impressora nesta semana, o dobro da anterior” é informação."
				},
				{
					kind: "terms",
					items: [
						{
							t: "Atributo",
							d: "Característica medida. No chamado: número, data, categoria, status, técnico."
						},
						{
							t: "Qualitativo",
							d: "Categoria: tipo de equipamento, setor, prioridade."
						},
						{
							t: "Quantitativo",
							d: "Número com conta possível: tempo de atendimento, quantidade de falhas."
						},
						{
							t: "Métrica",
							d: "Medida combinada para gestão. Exemplo: tempo médio de solução."
						},
						{
							t: "Indicador",
							d: "Métrica comparada a uma meta. “Tempo médio abaixo de 8 horas”."
						}
					]
				},
				{
					kind: "h",
					text: "Transformar dado"
				},
				{
					kind: "ul",
					items: [
						"**Limpeza:** tirar duplicata, corrigir “CRFMG / CRF-MG / crf mg”, padronizar data.",
						"**Classificação:** agrupar chamados em hardware, software, rede, acesso.",
						"**Agregação:** somar, contar, tirar média por setor ou por mês.",
						"**Filtro:** só o que importa para a pergunta. Dado a mais esconde o padrão.",
						"**Integração:** juntar planilha de patrimônio com planilha de chamados pela etiqueta do equipamento."
					]
				},
				{
					kind: "p",
					text: "Ciência de dados, no nível deste edital, não é programar modelo. É o ciclo: pergunta clara, dado confiável, tratamento, leitura e decisão. Governança da informação define quem é dono do dado, quem pode alterar, por quanto tempo se guarda, qual é a fonte oficial e como se mede a qualidade (completude, exatidão, atualidade, consistência)."
				},
				{
					kind: "note",
					tone: "prova",
					title: "Fonte da verdade",
					text: "Se o patrimônio diz uma coisa e a planilha pessoal do técnico diz outra, a governança manda seguir a base oficial. Relatório sem dono e sem data de extração não serve para a gerência."
				}
			]
		},
		{
			id: "escritorio",
			title: "Office, LibreOffice, Google Workspace e Power BI",
			minutes: 16,
			edital: "Item 7",
			blocks: [
				{
					kind: "p",
					text: "As três suítes cobrem o mesmo trabalho: texto, planilha, apresentação e, em graus diferentes, arquivo na nuvem. A prova troca o nome do comando, não o conceito."
				},
				{
					kind: "table",
					headers: [
						"Tarefa",
						"Microsoft 365 / Office",
						"LibreOffice",
						"Google Workspace"
					],
					rows: [
						[
							"Texto",
							"Word",
							"Writer",
							"Documentos"
						],
						[
							"Planilha",
							"Excel",
							"Calc",
							"Planilhas"
						],
						[
							"Apresentação",
							"PowerPoint",
							"Impress",
							"Apresentações"
						],
						[
							"Correio",
							"Outlook",
							"—",
							"Gmail"
						],
						[
							"Arquivo compartilhado",
							"OneDrive / SharePoint",
							"arquivos locais ou nuvem de terceiros",
							"Drive"
						],
						[
							"Reunião",
							"Teams",
							"—",
							"Meet"
						]
					]
				},
				{
					kind: "h",
					text: "O que cai na planilha"
				},
				{
					kind: "ul",
					items: [
						"Célula, linha, coluna, intervalo. Referência A1 é relativa; $A$1 é absoluta e não “anda” ao copiar a fórmula. A$1 trava a linha; $A1 trava a coluna.",
						"Soma, Média, Cont.Valores, Cont.Se, SomaSe, Se, E, Ou, Procv / Procx (Excel) para buscar um valor noutra tabela. No Calc a ideia é a mesma, com nomes equivalentes (PROCV existe).",
						"Gráfico serve para comparar ou mostrar tendência. Pizza com dezenas de fatias atrapalha. Eixo sem zero pode exagerar diferença pequena — isso é leitura crítica, não só estética.",
						"Filtro e classificação não alteram o dado; ordenar só uma coluna sem a tabela inteira destrói a linha. Esse é um erro clássico de suporte."
					]
				},
				{
					kind: "h",
					text: "Texto e apresentação"
				},
				{
					kind: "ul",
					items: [
						"Estilo de parágrafo (Título 1, Corpo) vale mais que negrito solto. Facilita sumário e acessibilidade.",
						"Mala direta junta um texto-modelo a uma lista (certificados, etiquetas).",
						"Quebra de página e seção separam capa de miolo e mudam numeração.",
						"Slide não é apostila. Uma ideia por tela, pouco texto, contraste suficiente para projetor."
					]
				},
				{
					kind: "h",
					text: "Power BI no nível do edital"
				},
				{
					kind: "p",
					text: "Power BI é ferramenta de análise e painel da Microsoft. Importa dados (planilha, banco, serviço), relaciona tabelas, cria medidas e publica um painel. Não substitui o sistema de origem: lê os dados para mostrar indicador. Atualizar o painel não corrige o cadastro errado no sistema do conselho."
				},
				{
					kind: "ul",
					items: [
						"**Relatório:** páginas com visuais, para quem analisa.",
						"**Painel (dashboard):** visão resumida, em geral de indicadores.",
						"**Medida:** cálculo (total de chamados, tempo médio) que reage ao filtro.",
						"**Filtro:** recorta período, setor ou categoria sem apagar a base."
					]
				},
				{
					kind: "note",
					tone: "dica",
					title: "Compartilhar não é enviar anexo para sempre",
					text: "No Drive e no OneDrive, “qualquer pessoa com o link pode editar” publica o arquivo além do órgão. Para dado de profissional ou de processo, o padrão é pessoa nomeada, só leitura, e link que expira quando a ferramenta permitir."
				}
			]
		}
	]
};
var portugues = {
	id: "portugues",
	group: "basico",
	title: "Língua Portuguesa",
	kicker: "Conhecimentos básicos",
	icon: "languages",
	summary: "Interpretação, gramática de uso e redação oficial. A banca cobra o texto pronto: o que se infere, o que se reescreve e o que o Manual da Presidência manda.",
	edital: [
		"Compreensão e interpretação de textos de gêneros variados",
		"Tipos e gêneros textuais",
		"Ortografia oficial",
		"Coesão: referenciação, substituição, conectores, tempos e modos verbais",
		"Morfossintaxe, coordenação, subordinação e pontuação",
		"Concordância, regência, crase e colocação pronominal",
		"Reescrita, significação e níveis de formalidade",
		"Redação oficial e Manual de Redação da Presidência da República"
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
					text: "Em concurso, compreender não é repetir o texto com outras palavras soltas. É localizar a tese, separar fato de opinião e marcar o limite entre o que está escrito e o que você só acha plausível."
				},
				{
					kind: "h",
					text: "Três operações"
				},
				{
					kind: "ul",
					items: [
						"**Localizar:** a resposta está explícita. Volte ao parágrafo e sublinhe o trecho.",
						"**Inferir:** a resposta não está escrita, mas decorre do que está. Exige pista no texto.",
						"**Extrapolação:** a alternativa acrescenta dados, juízo ou consequência que o texto não autoriza. Quase sempre é a errada mais bonita."
					]
				},
				{
					kind: "note",
					tone: "prova",
					title: "Como eliminar",
					text: "Palavras absolutas (sempre, nunca, somente, todos, prova cabalmente) costumam trair a alternativa. Se o texto diz “pode contribuir”, a opção “garante a solução” está errada."
				},
				{
					kind: "h",
					text: "Tipo, gênero e objetivo"
				},
				{
					kind: "p",
					text: "Tipo é o modo de organizar: narrar (fatos no tempo), descrever (traços de um ser ou cena), expor (explicar um conceito), argumentar (defender um ponto) e injungir (orientar uma ação: manuais, editais, protocolos). Gênero é a forma social: notícia, editorial, artigo, charge, ofício, e-mail funcional, relatório, bula, ata."
				},
				{
					kind: "table",
					caption: "O que cada gênero costuma cobrar",
					headers: [
						"Gênero",
						"Pista",
						"Pegadinha"
					],
					rows: [
						[
							"Notícia",
							"Lead com o quê, quem, quando, onde",
							"Tratar o título opinativo como fato"
						],
						[
							"Editorial / artigo",
							"Tese e argumentos",
							"Achar que é texto neutro"
						],
						[
							"Texto injuntivo",
							"Verbos no imperativo ou infinitivo",
							"Confundir com narrativa"
						],
						[
							"Charge",
							"Texto + imagem; ironia",
							"Ler só a legenda ao pé da letra"
						]
					]
				},
				{
					kind: "p",
					text: "Intertextualidade é diálogo com outro texto: citação, paráfrase, paródia, referência. A questão pergunta o efeito (reforçar, ironizar, contestar), não só “há outro texto”."
				},
				{
					kind: "h",
					text: "Significação na reescrita"
				},
				{
					kind: "ul",
					items: [
						"**Denotação** é o sentido do dicionário; **conotação** é o sentido de contexto, figura, ironia.",
						"Sinônimo perfeito quase não existe. “Barato” não substitui “acessível” num texto sobre política pública.",
						"Ambiguidade nasce de pronome sem antecedente claro, de adjunto mal colocado ou de verbo com dois sujeitos possíveis.",
						"Nominalização (“realizar a instalação” em vez de “instalar”) deixa o texto mais formal e mais pesado. Em redação oficial, use com medida."
					]
				}
			]
		},
		{
			id: "ortografia-coesao",
			title: "Ortografia e coesão",
			minutes: 16,
			edital: "Itens 3 e 4",
			blocks: [
				{
					kind: "h",
					text: "Os quatro porquês"
				},
				{
					kind: "table",
					headers: [
						"Forma",
						"Quando",
						"Exemplo"
					],
					rows: [
						[
							"por que",
							"Pergunta, ou “pelo qual”",
							"Por que o link caiu? / a razão por que o link caiu"
						],
						[
							"porque",
							"Resposta, explicação",
							"Caiu porque o cabo soltou."
						],
						[
							"por quê",
							"Fim de pergunta, antes de pausa",
							"O cabo soltou por quê?"
						],
						[
							"porquê",
							"Substantivo: o motivo",
							"Não acharam o porquê da queda."
						]
					]
				},
				{
					kind: "ul",
					items: [
						"Mal (oposto de bem) e mau (oposto de bom). “Mal configurado”, “usuário mau-humorado” não: mau-humor é com hífen no adjetivo mau-humorado; “está mal-humorado”.",
						"Há (verbo haver = existe / tempo decorrido), a (preposição ou artigo), à (crase).",
						"Onde é lugar físico. Em ideia, texto ou situação abstrata, use em que. “O parágrafo onde…” está errado; “o parágrafo em que…”.",
						"Acento diferencial que ainda importa em prova: pôr (verbo) e por (preposição); porquê (substantivo já visto).",
						"Trema sumiu das palavras portuguesas. Permanece só em nome estrangeiro e derivados que o conservem, como Müller."
					]
				},
				{
					kind: "note",
					tone: "dica",
					title: "Hífen que ainda cai",
					text: "Usa-se hífen quando o prefixo termina na mesma vogal que inicia o segundo elemento (anti-inflamatório, micro-ondas) e com prefixos antes de h (anti-higiênico). Não se usa quando as vogais são diferentes (autoescola, infraestrutura, extraoficial) nem em paraquedas e mandachuva, formas já aglutinadas que a banca adora."
				},
				{
					kind: "h",
					text: "Amarração do texto"
				},
				{
					kind: "p",
					text: "Coesão é o costura visível. Coerência é o sentido que não se contradiz. Dá para um texto estar gramaticamente colado e ainda assim incoerente."
				},
				{
					kind: "terms",
					items: [
						{
							t: "Referenciação",
							d: "Pronome, sinônimo ou elipse retomam um termo. “O switch travou. Ele foi substituído.” Ele = switch."
						},
						{
							t: "Substituição",
							d: "Uma palavra vale por outra já dita: “o equipamento”, “o problema”, “isso”."
						},
						{
							t: "Repetição",
							d: "Às vezes é recurso (ênfase). Em prova, repetição desnecessária piora a reescrita."
						},
						{
							t: "Conector",
							d: "Mas, porém, portanto, pois, embora, caso, a fim de. Trocar o conector muda a relação lógica — é a questão clássica."
						}
					]
				},
				{
					kind: "table",
					caption: "Conector errado, relação errada",
					headers: [
						"Relação",
						"Exemplos",
						"Não confunda com"
					],
					rows: [
						[
							"Oposição",
							"mas, porém, contudo, todavia, entretanto",
							"pois explicativo"
						],
						[
							"Conclusão",
							"logo, portanto, por isso, assim",
							"adversativa"
						],
						[
							"Causa",
							"porque, já que, visto que, uma vez que",
							"finalidade"
						],
						[
							"Finalidade",
							"para, a fim de, com o objetivo de",
							"causa"
						],
						[
							"Concessão",
							"embora, ainda que, mesmo que",
							"condição (se, caso)"
						],
						[
							"Condição",
							"se, caso, desde que, contanto que",
							"tempo"
						]
					]
				},
				{
					kind: "p",
					text: "Tempos verbais: narração de chamado antigo pede pretérito (registrou, substituiu). Procedimento e regra permanente pedem presente (o backup ocorre à noite; configura-se o usuário). Não misture os dois no mesmo parágrafo sem motivo. “Se o cabo soltar, o link cai” (futuro do subjuntivo + presente) é a correlação certa de condição possível. “Se o cabo soltasse, o link cairia” é hipótese mais distante."
				}
			]
		},
		{
			id: "morfossintaxe",
			title: "Classes, período e pontuação",
			minutes: 18,
			edital: "Item 5, até 5.4",
			blocks: [
				{
					kind: "p",
					text: "A banca não pede o nome da classe por vaidade. Pede porque a classe muda a regência, a concordância e a vírgula."
				},
				{
					kind: "table",
					headers: [
						"Classe",
						"Função na prova",
						"Exemplo de armadilha"
					],
					rows: [
						[
							"Substantivo",
							"Núcleo do sujeito e do objeto",
							"Nominalização esconde quem pratica a ação"
						],
						[
							"Adjetivo",
							"Concordância nominal",
							"“Meio-dia e meio” (meio concorda: meia hora)"
						],
						[
							"Artigo",
							"Define e marca gênero para a crase",
							"“a” artigo + “a” preposição"
						],
						[
							"Pronome",
							"Retoma ou substitui; colocação",
							"“o qual” versus “cujo”"
						],
						[
							"Verbo",
							"Núcleo do predicado; tempo e voz",
							"Sujeito depois do verbo"
						],
						[
							"Advérbio",
							"Modifica verbo, adjetivo ou outro advérbio",
							"“não” atrai próclise"
						],
						[
							"Preposição",
							"Liga e rege",
							"Regência verbal"
						],
						[
							"Conjunção",
							"Liga orações",
							"Coordenação ou subordinação"
						]
					]
				},
				{
					kind: "h",
					text: "Coordenação e subordinação"
				},
				{
					kind: "p",
					text: "Orações coordenadas são independentes na sintaxe: “O chamado foi aberto e o técnico compareceu.” Subordinadas dependem de outra: “O chamado foi aberto porque o link caiu” (causal); “Quando o link cair, abra o chamado” (temporal); “É preciso que o backup feche” (subjetiva); “Peço que o usuário reinicie” (objetiva); “O switch que travou foi trocado” (adjetiva); “Chegou tão tarde que o plantão já tinha saído” (consecutiva)."
				},
				{
					kind: "note",
					tone: "prova",
					title: "Cujo",
					text: "Cujo equivale a “do qual” e concorda com o que vem depois, nunca com o antecedente: “o usuário cujo chamado está aberto” (chamado é masculino). Não se diz “cujo o” nem “cujo seu”. Entre o cujo e o substantivo seguinte não entra artigo."
				},
				{
					kind: "h",
					text: "Vírgula que reprova"
				},
				{
					kind: "ul",
					items: [
						"Não se separa sujeito e verbo com vírgula. “O técnico de plantão, substituiu o cabo” está errado.",
						"Não se separa verbo e objeto direto. “Registrou, o chamado” está errado.",
						"Vírgula obrigatória no vocativo: “Senhor usuário, reinicie a sessão.”",
						"Aposto explicativo vai entre vírgulas: “O Active Directory, serviço de diretório da Microsoft, guarda as contas.”",
						"Adjunto adverbial longo deslocado para o início aceita vírgula: “Após o fechamento do expediente, o backup é disparado.” Curto, a vírgula é facultativa.",
						"Orações adjetivas explicativas (comentário, entre vírgulas) não restringem. Restritivas não levam vírgula e limitam: “Usuários que não trocaram a senha serão bloqueados” (só esses).",
						"Enumeração: vírgula entre itens; não há vírgula antes de “e” se ele apenas fecha a série, salvo se houver ênfase ou sujeitos diferentes."
					]
				}
			]
		},
		{
			id: "concordancia-crase",
			title: "Concordância, regência, crase e pronomes",
			minutes: 20,
			edital: "Itens 5.5 a 5.8",
			blocks: [
				{
					kind: "h",
					text: "Concordância verbal que cai"
				},
				{
					kind: "ul",
					items: [
						"Sujeito composto antes do verbo: plural. “O cabo e a porta falharam.”",
						"Sujeito depois do verbo: pode concordar com o mais próximo ou ir ao plural. “Falhou o cabo e a porta” ou “Falharam o cabo e a porta”. As duas estão aceitas; a banca explora isso em reescrita.",
						"Porcentagem: o verbo pode ir com o número ou com o termo especificador. “1% dos chamados ficou / ficaram sem solução.” Se o número estiver determinado (os 30%, esses 30%), prevalece o plural quando o sentido é plural.",
						"Haver no sentido de existir ou de tempo é impessoal: “Havia falhas.” “Há dois dias o link oscila.” Nunca “haviam falhas”.",
						"Fazer indicando tempo é impessoal: “Faz três dias que o certificado venceu.”",
						"Partícula “se”: se for apassivadora com verbo transitivo direto, o verbo concorda com o sujeito paciente. “Vendem-se licenças.” “Precisa-se de cabos” (indeterminado, singular, porque o verbo é transitivo indireto).",
						"Coletivo: singular se estiver sozinho (“A equipe chegou”); plural se a ênfase for nos membros especificados (“A equipe de técnicos chegaram” é evitada na norma culta; o seguro em prova é singular, ou plural com o substantivo no plural: “Os técnicos da equipe chegaram”)."
					]
				},
				{
					kind: "h",
					text: "Concordância nominal"
				},
				{
					kind: "ul",
					items: [
						"Adjetivo depois de dois substantivos de gêneros diferentes vai, de preferência, ao masculino plural: “cabo e porta danificados”. Ou concorda com o mais próximo: “cabo e porta danificada”.",
						"“Anexo”, “incluso” e “quite” variam: “as notas vão anexas”. “Em anexo” é invariável.",
						"“Meio” no sentido de “um pouco” é invariável: “a sala está meio quente”. No sentido de metade, concorda: “meia hora”.",
						"“Bastante” antes de adjetivo é invariável (“salas bastante quentes”); antes de substantivo, varia (“bastantes chamados”)."
					]
				},
				{
					kind: "h",
					text: "Regência — o verbo pede preposição"
				},
				{
					kind: "table",
					headers: [
						"Verbo",
						"Regência cobrada",
						"Evite"
					],
					rows: [
						[
							"Assistir",
							"Assistir ao filme (ver). Assistir o doente (ajudar).",
							"“Assistir o filme” no sentido de ver"
						],
						[
							"Aspirar",
							"Aspirar ao cargo (desejar). Aspirar o pó (sugar).",
							"“Aspirar o cargo”"
						],
						[
							"Visar",
							"Visar ao resultado (almejar). Visar o cheque (rubricar).",
							"“Visar o resultado”"
						],
						[
							"Preferir",
							"Preferir A a B. Sem “mais” e sem “do que”.",
							"“Preferir mais A do que B”"
						],
						[
							"Implicar",
							"Implicar atraso (acarretar, sem preposição).",
							"“Implicar em atraso” na norma estrita"
						],
						[
							"Esquecer / lembrar",
							"Esquecer o fato, ou esquecer-se do fato.",
							"“Esquecer do fato” sem o pronome"
						],
						[
							"Chegar / ir",
							"Chegar a, ir a. Não “chegar em” na norma culta.",
							"“Chegou em Belo Horizonte”"
						],
						[
							"Obedecer / desobedecer",
							"Tradicionalmente “obedecer a alguém”; a prova ainda vê transitivo indireto.",
							"Tratar como se não houvesse preposição"
						]
					]
				},
				{
					kind: "p",
					text: "Quem e que também pedem a preposição do verbo. “O cargo a que ele aspira.” “A ferramenta de que precisamos.” “O usuário a quem entreguei o equipamento.” Se a preposição some, a regência quebrou."
				},
				{
					kind: "h",
					text: "Crase em cinco testes"
				},
				{
					kind: "ol",
					items: [
						"Troque o feminino por um masculino. Se aparecer “ao”, há crase. “Entreguei o relatório à gerência” (ao setor). “Entreguei o relatório a alguém” (a alguém, sem artigo: não há crase).",
						"Antes de palavra masculina, verbo ou a maioria dos pronomes indefinidos, não há crase: “a prazo”, “a partir de”, “a quem”, “a uma colega” (artigo indefinido bloqueia).",
						"Há crase em locuções femininas: à noite, às vezes, à medida que, às pressas. Cuidado: “a princípio” (no início) não tem crase; “em princípio” é outra expressão.",
						"Horas determinadas: “às 8 horas”, “à uma hora”. “Após as 18h” não usa crase porque já há “as”.",
						"“Àquele, àquela, àquilo” quando o “a” é preposição: “Refiro-me àquele chamado.”"
					]
				},
				{
					kind: "note",
					tone: "cuidado",
					title: "Casa, terra, distância",
					text: "“Voltou a casa” (a própria) não tem crase. “Voltou à casa dos pais” tem. “Veio à terra” (o chão, oposição a bordo) tem; “voltou a terra natal” no sentido de país de origem, a tradição de prova é sem crase quando “terra” está indeterminada, e com crase se especificada: “voltou à terra dos avós”. Distância indeterminada: “à distância”. Determinada: “a uma distância de 3 m”, sem crase."
				},
				{
					kind: "h",
					text: "Colocação do pronome átono"
				},
				{
					kind: "ul",
					items: [
						"**Próclise** (pronome antes): palavra negativa, pronome relativo, conjunção subordinativa, advérbio sem vírgula, pronome indefinido. “Não se abre o rack.” “O cabo que se soltou.” “Quando se reinicia o serviço…”",
						"**Ênclise** (pronome depois): início de frase e imperativo afirmativo. “Abriu-se o chamado.” Nunca comece com “Se abriu”.",
						"**Mesóclise:** futuro do presente e do pretérito, se nada atrair próclise. “Reinstalar-se-á o driver.” “Entregar-lhe-ia o equipamento.” Com “não”, volta a próclise: “Não se reinstalará”.",
						"Locução verbal: o pronome pode ir antes do verbo auxiliar (“não se pode abrir”) ou depois do principal (“pode abrir-se”), conforme a atração. Não se coloca pronome no meio solto de jeito “pode se abrir” na norma rígida de prova antiga — muitas bancas ainda marcam isso como errado em texto formal. No padrão escrito de concurso, prefira “não se pode abrir” ou “pode-se abrir”."
					]
				}
			]
		},
		{
			id: "redacao-oficial",
			title: "Redação oficial — Manual da Presidência",
			minutes: 18,
			edital: "Item 7 e 7.1",
			blocks: [
				{
					kind: "p",
					text: "A referência do edital é o Manual de Redação da Presidência da República. A edição cobrada é a 3ª, de 2018. Ela simplificou os expedientes e trocou a fonte."
				},
				{
					kind: "note",
					tone: "lei",
					title: "O que deixou de existir",
					text: "Até a 2ª edição havia três expedientes parecidos: aviso (entre ministros), ofício (demais autoridades) e memorando (dentro do mesmo órgão). Na 3ª edição essa distinção acabou. Os três casos passam a se chamar ofício e seguem o padrão ofício. Telegrama e fax saíram. O e-mail ganhou tratamento de documento oficial."
				},
				{
					kind: "h",
					text: "Atributos"
				},
				{
					kind: "p",
					text: "A redação oficial se caracteriza por clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma padrão da língua portuguesa. Impessoalidade não é frieza: é não escrever opinião pessoal nem “eu acho”. O texto fala em nome do órgão."
				},
				{
					kind: "h",
					text: "Forma do padrão ofício"
				},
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
						"Nome do signatário em maiúsculas, com o cargo logo abaixo. Quem assina por substituição ou interinidade deve deixar isso claro."
					]
				},
				{
					kind: "h",
					text: "Pronomes de tratamento"
				},
				{
					kind: "table",
					headers: [
						"Destinatário",
						"Tratamento",
						"Vocativo"
					],
					rows: [
						[
							"Chefes de Poder",
							"Vossa Excelência",
							"Excelentíssimo Senhor … (forma excepcional)"
						],
						[
							"Ministros, governadores, prefeitos, secretários e altas autoridades",
							"Vossa Excelência",
							"Senhor Ministro, / Senhora Governadora,"
						],
						[
							"Demais autoridades e particulares",
							"Vossa Senhoria",
							"Senhor Gerente, / Senhora Coordenadora,"
						]
					]
				},
				{
					kind: "ul",
					items: [
						"Excelentíssimo fica restrito aos chefes de Poder. Não se distribui a qualquer autoridade.",
						"O verbo fica na 3ª pessoa: “Vossa Senhoria autoriza”, nunca “autorizais”.",
						"O possessivo é seu/sua, não vosso: “Vossa Senhoria deve indicar seu substituto.”",
						"Adjetivos concordam com a pessoa real: “Vossa Senhoria está convocada” se a destinatária for mulher.",
						"“Doutor” não se usa de forma automática. O tratamento Senhor já é formal."
					]
				},
				{
					kind: "note",
					tone: "prova",
					title: "E-mail oficial",
					text: "O manual trata o correio eletrônico como comunicação oficial. Vale o mesmo padrão de língua: assunto claro, impessoalidade, fecho adequado, sem abreviações de chat e sem emoticon. Anexo citado no corpo. Informações de sigilo não vão em e-mail comum."
				},
				{
					kind: "p",
					text: "No CRF-MG, o técnico escreve chamados, relatórios operacionais e mensagens a usuários e fornecedores. A prova pode pedir para reescrever um parágrafo informal (“a gente resetou a senha dele e ficou de boa”) no padrão culto e impessoal: “A senha foi redefinida e o acesso foi testado com o usuário.”"
				}
			]
		}
	]
};
var questoes = [
	{
		id: "q-port-1",
		subjectId: "portugues",
		stem: "No trecho “O link caiu porque o certificado venceu”, a forma “porque” está correta. Assinale a reescrita em que a grafia também está correta.",
		options: [
			"Não se sabe o porquê da queda.",
			"Por quê o certificado venceu?",
			"O motivo porque o link caiu não foi registrado.",
			"O link caiu por que o certificado venceu."
		],
		answer: 0,
		explain: "“Porquê” é substantivo e aceita artigo: o porquê. A pergunta direta no início é “Por que”. A explicação é “porque”. “O motivo pelo qual” ou “o motivo por que” pedem a forma separada sem acento, não “porque”."
	},
	{
		id: "q-port-2",
		subjectId: "portugues",
		stem: "Qual alternativa mantém o sentido e a norma culta ao reescrever “Não se deve abrir o anexo suspeito”?",
		options: [
			"Não deve-se abrir o anexo suspeito.",
			"O anexo suspeito não deve ser aberto.",
			"Não abre-se o anexo suspeito.",
			"Se não deve abrir o anexo suspeito."
		],
		answer: 1,
		explain: "A negação atrai o pronome: “não se deve”. Começar ou manter “deve-se” depois de “não” quebra a próclise. A voz passiva analítica (“não deve ser aberto”) conserva o sentido e a norma."
	},
	{
		id: "q-port-3",
		subjectId: "portugues",
		stem: "Segundo a 3ª edição do Manual de Redação da Presidência da República, aviso, ofício e memorando",
		options: [
			"permanecem como três expedientes, e só muda a fonte para Calibri.",
			"foram unificados: usa-se o ofício, no padrão ofício, nas três hipóteses.",
			"foram substituídos pelo memorando eletrônico, único expediente válido.",
			"continuam distintos, mas o memorando passou a chamar-se e-mail."
		],
		answer: 1,
		explain: "A 3ª edição extinguiu a distinção entre aviso, ofício e memorando. Todos seguem o padrão ofício e recebem o nome de ofício. O e-mail ganhou seção própria, mas não tomou o lugar do nome memorando."
	},
	{
		id: "q-port-4",
		subjectId: "portugues",
		stem: "No fecho de um ofício dirigido a autoridade de hierarquia superior, o manual indica",
		options: [
			"Atenciosamente.",
			"Respeitosamente.",
			"Cordialmente, por ser mais impessoal.",
			"Sem fecho, porque o fecho foi abolido na 3ª edição."
		],
		answer: 1,
		explain: "Respeitosamente é o fecho para hierarquia superior. Atenciosamente serve para a mesma hierarquia ou inferior. O fecho não foi abolido."
	},
	{
		id: "q-info-1",
		subjectId: "info-basica",
		stem: "A memória RAM e o SSD distinguem-se, entre outros pontos, porque a RAM",
		options: [
			"guarda os dados permanentemente e o SSD só funciona com o computador ligado.",
			"é volátil e armazena o que está em uso; o SSD conserva os dados sem energia.",
			"substitui a função da placa-mãe quando o SSD falha.",
			"é mais lenta que o SSD, por isso serve apenas de cache de vídeo."
		],
		answer: 1,
		explain: "RAM perde o conteúdo ao desligar. SSD (e HD) são armazenamento não volátil. RAM não substitui placa-mãe e é mais rápida que o SSD, não mais lenta."
	},
	{
		id: "q-info-2",
		subjectId: "info-basica",
		stem: "Um colega de outro setor montou um painel no Power BI a partir da planilha de chamados. O painel mostra tempo médio de solução menor que o sistema oficial. A leitura mais adequada é:",
		options: [
			"o Power BI corrige automaticamente o dado de origem, e o painel passa a ser a fonte oficial.",
			"o painel é só visualização: é preciso conferir filtro, período e a qualidade da planilha antes de trocar a fonte oficial.",
			"ferramentas de painel não leem planilha, logo o número está certo por vir de outro método.",
			"média jamais pode ser indicador, então o painel deve ser apagado."
		],
		answer: 1,
		explain: "Power BI não substitui a governança da base de origem. Diferença de número costuma ser filtro, período, duplicata ou planilha desatualizada. A fonte oficial continua sendo a definida pela área."
	},
	{
		id: "q-info-3",
		subjectId: "info-basica",
		stem: "Na planilha, a fórmula =A1*$B$1 foi copiada da célula C1 para a célula C2. O resultado em C2 usa",
		options: [
			"A2 e B2.",
			"A2 e B1.",
			"A1 e B1.",
			"A1 e B2."
		],
		answer: 1,
		explain: "A1 é referência relativa e desce para A2. $B$1 é absoluta e permanece em B1."
	},
	{
		id: "q-info-4",
		subjectId: "info-basica",
		stem: "O cadeado do navegador (HTTPS) garante que",
		options: [
			"o site é oficial do governo e o conteúdo é verdadeiro.",
			"o tráfego entre o navegador e aquele site está cifrado, se o certificado for válido para o nome acessado.",
			"o computador está livre de vírus.",
			"não há phishing, porque golpe não consegue certificado."
		],
		answer: 1,
		explain: "HTTPS protege o canal. Não atesta honestidade do conteúdo. Site falso também pode ter certificado válido para o domínio falso que ele registrou."
	},
	{
		id: "q-rac-1",
		subjectId: "raciocinio",
		stem: "A negação lógica de “Se o nobreak está em bateria, então o aviso sonoro dispara” é",
		options: [
			"Se o nobreak está em bateria, então o aviso sonoro não dispara.",
			"Se o aviso sonoro não dispara, então o nobreak não está em bateria.",
			"O nobreak está em bateria e o aviso sonoro não dispara.",
			"O nobreak não está em bateria ou o aviso sonoro dispara."
		],
		answer: 2,
		explain: "A negação de P → Q é P ∧ ¬Q. A alternativa “se não Q então não P” é a contrapositiva, que equivale à condicional original, e não a nega. ¬P ∨ Q também equivale à condicional."
	},
	{
		id: "q-rac-2",
		subjectId: "raciocinio",
		stem: "Num universo de chamados, 40 são de rede, 25 de impressora e 10 são dos dois tipos ao mesmo tempo. Quantos chamados distintos existem nessa união?",
		options: [
			"75",
			"65",
			"55",
			"50"
		],
		answer: 2,
		explain: "|A ∪ B| = 40 + 25 − 10 = 55. Os 10 foram contados duas vezes na soma simples."
	},
	{
		id: "q-rac-3",
		subjectId: "raciocinio",
		stem: "Há 4 cabos bons e 2 defeituosos numa caixa. Retira-se um cabo ao acaso e não se devolve. Sabendo que o primeiro saiu defeituoso, a probabilidade de o segundo ser bom é",
		options: [
			"4/6",
			"4/5",
			"2/5",
			"1/3"
		],
		answer: 1,
		explain: "Sem reposição, restam 4 bons e 1 defeituoso, total 5. P = 4/5. 4/6 seria a chance inicial, antes da informação."
	},
	{
		id: "q-rac-4",
		subjectId: "raciocinio",
		stem: "“Todo estagiário usa crachá de visitante. Algum usuário do sistema financeiro usa crachá de visitante.” A conclusão válida é",
		options: [
			"Algum estagiário é usuário do sistema financeiro.",
			"Todo usuário do sistema financeiro é estagiário.",
			"Nenhum estagiário acessa o sistema financeiro.",
			"Não é possível concluir relação entre estagiário e usuário do sistema financeiro."
		],
		answer: 3,
		explain: "Os dois grupos apenas se encontram com o conjunto dos crachás de visitante. Não há premissa que ligue estagiário ao sistema financeiro. “Algum” não atravessa."
	},
	{
		id: "q-atu-1",
		subjectId: "atualidades",
		stem: "Na prova deste cargo, o bloco de atualidades deve ser usado principalmente para",
		options: [
			"a prova objetiva de múltipla escolha, no lugar de redes.",
			"a prova discursiva do nível médio, com argumento e não só manchete.",
			"substituir o estudo da Lei de Acesso à Informação.",
			"decorar cifras de qualquer blog na véspera, mesmo sem fonte."
		],
		answer: 1,
		explain: "O edital restringe atualidades à discursiva dos cargos de nível médio. O texto pede relação de ideias, dado confiável e encaminhamento, não lista de notícias."
	},
	{
		id: "q-atu-2",
		subjectId: "atualidades",
		stem: "Um parágrafo de discursiva sobre digitalização do serviço público fica mais consistente se",
		options: [
			"afirmar que todo sistema em nuvem elimina o risco de vazamento.",
			"relacionar ganho de acesso a um risco concreto, como indisponibilidade ou exposição de dado pessoal, e indicar uma medida de governança.",
			"começar por “desde os primórdios da humanidade a tecnologia evolui”.",
			"citar percentual preciso de vazamentos mesmo sem lembrar a fonte."
		],
		answer: 1,
		explain: "A banca avalia síntese e juízo. Digitalização não é risco zero nem milagre. Número inventado derruba a credibilidade do parágrafo."
	},
	{
		id: "q-etu-1",
		subjectId: "etica",
		stem: "Depois da Lei nº 14.230/2021, o ato de improbidade administrativa",
		options: [
			"volta a punir conduta meramente culposa que cause prejuízo ao erário.",
			"exige dolo, entendido como vontade livre e consciente de alcançar o resultado ilícito, e não se contenta com a mera irregularidade.",
			"dispensa dolo no art. 11, que permanece como lista exemplificativa de qualquer ofensa a princípio.",
			"passou a ser julgado apenas em processo administrativo, pelo chefe imediato."
		],
		answer: 1,
		explain: "A reforma exige dolo nos três tipos e afasta a culpa. O art. 11 não autoriza condenação genérica por “ofensa a princípio” fora das hipóteses legais. A ação de improbidade é judicial, proposta pelo Ministério Público."
	},
	{
		id: "q-etu-2",
		subjectId: "etica",
		stem: "Pelo regime da Lei de Acesso à Informação, um pedido de informação pública disponível deve ser atendido",
		options: [
			"em até 20 dias, prorrogáveis por 10, mesmo que o documento já esteja pronto no balcão.",
			"de imediato, se a informação estiver disponível; o prazo de 20 dias, prorrogável por mais 10, vale quando não estiver.",
			"somente se o requerente justificar o motivo do pedido.",
			"depois de classificação automática como reservada, pelo prazo de 5 anos."
		],
		answer: 1,
		explain: "Informação disponível se entrega na hora. O prazo de 20 + 10 é para a que precisa ser reunida. Motivo do pedido não é exigível. Classificação é exceção, não passo automático."
	},
	{
		id: "q-etu-3",
		subjectId: "etica",
		stem: "A Lei nº 12.846/2013 impõe à pessoa jurídica, na esfera administrativa,",
		options: [
			"responsabilidade objetiva por atos lesivos praticados em seu interesse ou benefício, sem afastar a responsabilidade individual de quem concorreu.",
			"responsabilidade apenas se ficar provado o dolo do diretor presidente.",
			"multa fixa de 20% do faturamento, sem atenuante.",
			"imunidade, se existir programa de integridade."
		],
		answer: 0,
		explain: "A responsabilidade administrativa e civil da pessoa jurídica é objetiva. Pessoas físicas continuam responsáveis pelo que tiverem feito. Compliance atenua, não apaga. A multa varia de 0,1% a 20%, com piso ligado à vantagem, não é alíquota única."
	},
	{
		id: "q-etu-4",
		subjectId: "etica",
		stem: "Na Resolução CFF nº 724/2022, a sanção de suspensão do exercício profissional",
		options: [
			"vai de 3 a 12 meses e cabe, entre outras hipóteses, em falta grave.",
			"é sinônimo de advertência sem registro.",
			"só pode ser aplicada pelo técnico de informática que opera o sistema ético.",
			"prescreve em 8 anos, no mesmo prazo da improbidade administrativa."
		],
		answer: 0,
		explain: "Suspensão de 3 a 12 meses está entre as sanções da resolução, para falta grave, pronúncia criminal ou prisão decorrente de sentença. A prescrição ética é de 5 anos a contar do conhecimento do fato pelo presidente do CRF. Quem julga é o conselho, no processo ético, não a TI."
	},
	{
		id: "q-etu-5",
		subjectId: "etica",
		stem: "A administração federal constata que um ato seu, favorável ao interessado de boa-fé, é ilegal. Pela Lei nº 9.784/1999, o prazo decadencial para anulá-lo é de",
		options: [
			"10 dias, o mesmo do recurso administrativo.",
			"1 ano, contado da publicação.",
			"5 anos, salvo comprovada má-fé.",
			"8 anos, por aplicação subsidiária da Lei de Improbidade."
		],
		answer: 2,
		explain: "O art. 54 da Lei 9.784/1999 fixa 5 anos para anular atos de que decorram efeitos favoráveis, salvo má-fé. Os 10 dias são o prazo ordinário de recurso, outro instituto."
	},
	{
		id: "q-sup-1",
		subjectId: "suporte",
		stem: "A estação não dá vídeo. Ventoinha gira e o monitor funciona em outro computador. O primeiro passo mais econômico, entre os abaixo, é",
		options: [
			"substituir a placa-mãe.",
			"reinstalar o Windows.",
			"conferir cabo de vídeo, entrada selecionada no monitor e assentamento dos módulos de memória.",
			"trocar o processador, porque ausência de vídeo sempre indica CPU queimada."
		],
		answer: 2,
		explain: "Sem vídeo nem se chegou ao Windows, então reinstalar não é o primeiro ato. Cabo, entrada e memória mal encaixada são causas frequentes e baratas. Trocar placa ou CPU sem esse teste queima peça boa e tempo."
	},
	{
		id: "q-sup-2",
		subjectId: "suporte",
		stem: "Uma impressora de rede imprime numa semana e “some” na outra, embora esteja ligada. A causa mais plausível no cenário descrito é",
		options: [
			"o DHCP entregou outro IP e o compartilhamento ainda aponta para o endereço antigo.",
			"o toner laser é incompatível com cabo de rede categoria 6.",
			"NTFS não permite impressão em equipamento com endereço MAC.",
			"IMAP bloqueia a porta de impressão toda segunda-feira."
		],
		answer: 0,
		explain: "Impressora com IP dinâmico muda de endereço e o cliente continua apontando para o antigo. A correção é reserva DHCP ou nome estável. As outras alternativas misturam camadas que não se relacionam assim."
	},
	{
		id: "q-sup-3",
		subjectId: "suporte",
		stem: "Dois chamados chegam juntos: a plenária perde o projetor faltando dez minutos para a sessão, e uma tecla de um teclado falha numa sala administrativa vazia. A priorização correta considera",
		options: [
			"a ordem de chegada, sempre.",
			"o impacto e a urgência: a sessão colegiada parada vem na frente da tecla.",
			"somente o cargo de quem gritou mais alto.",
			"que teclado é hardware e, por isso, sempre precede problema de vídeo."
		],
		answer: 1,
		explain: "Prioridade é impacto vezes urgência, não ordem cega nem volume da voz. Parar uma sessão afeta muita gente agora; a tecla pode esperar o retorno."
	},
	{
		id: "q-sup-4",
		subjectId: "suporte",
		stem: "Antes de uma videoconferência de plenário, a preparação mais adequada é",
		options: [
			"usar a conta pessoal do técnico, para não depender da conta do órgão.",
			"preferir o Wi-Fi de visitantes e testar o áudio só quando todos já estiverem na sala.",
			"testar antes imagem, áudio com uma fonte só, rede cabeada e o acesso com a conta institucional.",
			"gravar a sessão por padrão e deixar o arquivo na área de trabalho, para agilizar."
		],
		answer: 2,
		explain: "Conta institucional, teste prévio, cabo e uma fonte de áudio evitam microfonia e surpresa. Gravação depende de autorização e o arquivo não fica solto na estação."
	},
	{
		id: "q-sis-1",
		subjectId: "sistemas",
		stem: "Pela rede, uma pasta está compartilhada com permissão de alteração, mas o NTFS da pasta concede só leitura a esse grupo. O usuário, ao acessar pela rede, consegue",
		options: [
			"alterar, porque o compartilhamento prevalece sempre.",
			"apenas ler, porque vale a permissão mais restritiva entre share e NTFS.",
			"controle total, porque NTFS não se aplica a acesso remoto.",
			"apagar a pasta, porque negação implícita não existe."
		],
		answer: 1,
		explain: "No acesso pela rede, a permissão efetiva é a mais restritiva entre compartilhamento e NTFS. Aqui o NTFS segura em leitura."
	},
	{
		id: "q-sis-2",
		subjectId: "sistemas",
		stem: "Para dar acesso a uma pasta de setor no padrão recomendado do Active Directory, o técnico deve",
		options: [
			"colocar a permissão NTFS em cada usuário, nominalmente, e evitar grupos.",
			"usar um grupo de distribuição do e-mail como permissão NTFS.",
			"incluir o usuário num grupo de segurança e conceder a permissão da pasta a esse grupo.",
			"mover o usuário de OU e considerar que a OU, sozinha, libera a pasta."
		],
		answer: 2,
		explain: "Permissão fica no grupo de segurança; a conta entra no grupo. Grupo de distribuição não controla arquivo. OU serve para política e delegação, não concede NTFS por si."
	},
	{
		id: "q-sis-3",
		subjectId: "sistemas",
		stem: "A usuária afirma que a senha “está errada”, mas diz tê-la digitado certo várias vezes seguidas. No domínio, a hipótese que deve ser verificada antes de redefinir a senha é",
		options: [
			"bloqueio da conta pela política, depois de tentativas inválidas.",
			"falha de cabo HDMI.",
			"máscara de sub-rede /26.",
			"ausência de chave primária no Windows."
		],
		answer: 0,
		explain: "Bloqueio apresenta sintoma parecido com senha errada. Desbloquear é diferente de redefinir. Redefinir sem necessidade derruba sessões e o celular. HDMI e máscara não explicam esse sintoma."
	},
	{
		id: "q-sis-4",
		subjectId: "sistemas",
		stem: "IMAP, em comparação com o uso antigo e típico do POP3, é preferível quando a pessoa lê o e-mail no computador e no celular porque o IMAP",
		options: [
			"apaga a caixa do servidor assim que o primeiro dispositivo baixa as mensagens.",
			"mantém as pastas no servidor e sincroniza os dispositivos.",
			"substitui o DNS e o gateway.",
			"cifra o disco local com BitLocker."
		],
		answer: 1,
		explain: "IMAP deixa a mensagem no servidor. POP3, no comportamento clássico, baixa e remove. IMAP não tem relação com DNS nem com cifra de disco."
	},
	{
		id: "q-red-1",
		subjectId: "redes",
		stem: "A estação está com endereço 169.254.12.8 e máscara 255.255.0.0. Isso indica, com maior probabilidade, que",
		options: [
			"o DHCP não entregou configuração e a pilha usou um endereço de link local (APIPA).",
			"a estação recebeu um IPv6 global corretamente convertido.",
			"o cabo está ótimo e só falta o registro MX.",
			"a VLAN de visitantes foi convertida em /24 público."
		],
		answer: 0,
		explain: "169.254.0.0/16 é APIPA: autoconfiguração quando o DHCP não responde. Não é endereço útil de Internet nem “prova de cabo bom”."
	},
	{
		id: "q-red-2",
		subjectId: "redes",
		stem: "O ping no gateway e o ping no endereço 1.1.1.1 funcionam, mas o navegador não abre a intranet pelo nome. O próximo teste mais lógico é",
		options: [
			"trocar a placa-mãe.",
			"verificar a resolução de nomes (DNS), por exemplo com nslookup.",
			"concluir que o TCP foi abolido nessa rede.",
			"crimpar o cabo em T568A de um lado e T568B do outro, obrigatoriamente."
		],
		answer: 1,
		explain: "Caminho IP está bom. Falha só de nome aponta para DNS (ou proxy/VPN, a investigar em seguida). Trocar hardware nesse quadro é desperdício."
	},
	{
		id: "q-red-3",
		subjectId: "redes",
		stem: "Uma VLAN separa estações e câmeras no mesmo switch. Para que uma estação acesse uma câmera em outra VLAN, é necessário",
		options: [
			"apenas repetir o SSID.",
			"roteamento entre as VLANs (ou switch de camada 3); a VLAN sozinha não faz esse salto.",
			"converter as duas portas em trunk até o computador do usuário.",
			"usar SMTP como protocolo de roteamento."
		],
		answer: 1,
		explain: "VLAN isola domínio de broadcast. Comunicação entre VLANs exige roteamento. Trunk no PC do usuário não é o desenho correto, e SMTP é correio."
	},
	{
		id: "q-red-4",
		subjectId: "redes",
		stem: "Sobre os protocolos citados no edital, assinale a afirmação correta.",
		options: [
			"UDP confirma cada pacote e por isso é o transporte do HTTPS.",
			"SMTP é o protocolo típico de envio de e-mail; IMAP é o de acesso à caixa mantida no servidor.",
			"HTTPS usa a porta 25 e SMTP a porta 443.",
			"DHCP usa TCP na porta 443."
		],
		answer: 1,
		explain: "SMTP envia; IMAP acessa e sincroniza. HTTPS é TCP/443. DHCP é UDP 67/68. UDP não confirma entrega como o TCP."
	},
	{
		id: "q-red-5",
		subjectId: "redes",
		stem: "Numa rede 192.168.10.0/24, qual endereço pode ser atribuído a uma estação?",
		options: [
			"192.168.10.0",
			"192.168.10.255",
			"192.168.10.20",
			"192.168.11.20"
		],
		answer: 2,
		explain: "No /24, .0 é o endereço da rede e .255 é o broadcast. 192.168.11.20 pertence a outra rede. 192.168.10.20 é um host válido."
	},
	{
		id: "q-seg-1",
		subjectId: "seguranca",
		stem: "Dois fatores de autenticação, no sentido de MFA, estão corretamente exemplificados em",
		options: [
			"senha do domínio e senha do e-mail, ambas decoradas.",
			"senha e um código gerado no celular cadastrado.",
			"duas perguntas de segurança cadastradas no mesmo site.",
			"o nome da mãe e a data de nascimento."
		],
		answer: 1,
		explain: "MFA combina categorias diferentes: conhecimento e posse, neste caso. Duas senhas ou dois dados que se sabem continuam no mesmo fator."
	},
	{
		id: "q-seg-2",
		subjectId: "seguranca",
		stem: "Há backup completo no domingo e incrementais de segunda, terça e quarta. O disco falha na quinta de manhã, antes do backup desse dia. A restauração correta usa",
		options: [
			"somente o incremental de quarta.",
			"o completo de domingo e, em ordem, os incrementais de segunda, terça e quarta.",
			"somente o completo, porque o incremental já contém o completo.",
			"o incremental de segunda e o de quarta, pulando a terça para ganhar tempo."
		],
		answer: 1,
		explain: "Incremental depende da cadeia desde o completo. Pular um elo perde o estado intermediário. O incremental de quarta não embute os anteriores."
	},
	{
		id: "q-seg-3",
		subjectId: "seguranca",
		stem: "Backup diferencial, em relação ao incremental,",
		options: [
			"copia o que mudou desde o último backup de qualquer tipo.",
			"copia o que mudou desde o último backup completo e, na restauração, exige o completo mais o último diferencial.",
			"dispensa o backup completo.",
			"é sinônimo de cópia no mesmo disco dos dados."
		],
		answer: 1,
		explain: "Diferencial sempre compara com o último completo. Restaura-se esse completo e o diferencial mais recente. A referência “desde o último de qualquer tipo” é a do incremental."
	},
	{
		id: "q-seg-4",
		subjectId: "seguranca",
		stem: "Uma estação começa a cifrar arquivos da pasta de rede e exibe mensagem de resgate. A primeira medida do técnico, no atendimento inicial, é",
		options: [
			"pagar o resgate com o cartão de suprimentos, para liberar a plenária.",
			"isolar a máquina da rede e acionar a gerência pelo canal definido, registrando o horário.",
			"encaminhar o e-mail de resgate a todos os usuários, para que votem se pagam.",
			"autenticar-se no sistema financeiro nessa mesma máquina, a fim de verificar se a senha ainda vale."
		],
		answer: 1,
		explain: "Isolar contém o dano. Pagar não é decisão do técnico e não garante a chave. Usar a máquina suspeita para entrar em outro sistema espalha credencial. O aviso interno segue o canal da gerência, sem espalhar o artefato."
	},
	{
		id: "q-seg-5",
		subjectId: "seguranca",
		stem: "BitLocker no disco do notebook e HTTPS no sistema interno protegem, respectivamente,",
		options: [
			"dado em repouso e dado em trânsito.",
			"dado em trânsito e dado em repouso.",
			"apenas a disponibilidade, nos dois casos.",
			"a VLAN e o DHCP."
		],
		answer: 0,
		explain: "Cifra de disco protege o dado parado, se o equipamento for levado. TLS no HTTPS protege o caminho. Nenhuma das duas, sozinha, resolve disponibilidade nem segmentação de rede."
	},
	{
		id: "q-ges-1",
		subjectId: "gestao",
		stem: "O órgão usa um editor de texto acessado só pelo navegador, com licença por usuário, sem instalar servidor. Esse modelo é",
		options: [
			"IaaS",
			"PaaS",
			"SaaS",
			"uma VLAN pública"
		],
		answer: 2,
		explain: "Aplicação pronta, operada pelo provedor, é software como serviço. IaaS entregaria máquina virtual. PaaS entregaria plataforma para publicar aplicação própria."
	},
	{
		id: "q-ges-2",
		subjectId: "gestao",
		stem: "Numa tabela de chamados, id_equip repete várias linhas e aponta para id_equip da tabela de equipamentos, onde o valor não se repete. id_equip na tabela de chamados é",
		options: [
			"chave primária da tabela de chamados.",
			"chave estrangeira.",
			"máscara de sub-rede.",
			"um índice VLAN."
		],
		answer: 1,
		explain: "Chave estrangeira referencia a primária de outra tabela. A primária do chamado é outro campo, que não se repete. Vários chamados podem apontar para o mesmo equipamento."
	},
	{
		id: "q-ges-3",
		subjectId: "gestao",
		stem: "A consulta que apenas lê dados, adequada a uma conferência, é a que começa por",
		options: [
			"DROP TABLE",
			"DELETE FROM sem WHERE",
			"SELECT",
			"UPDATE em todas as linhas"
		],
		answer: 2,
		explain: "SELECT não altera a base. DROP apaga a tabela. DELETE e UPDATE modificam dados e não são “conferência”, sobretudo sem filtro."
	},
	{
		id: "q-ges-4",
		subjectId: "gestao",
		stem: "O sistema de inscrição fica fora do ar durante o expediente. Três quedas iguais ocorreram na última quinzena e a gerência pede a causa. Há, ao mesmo tempo,",
		options: [
			"apenas uma requisição de serviço, porque o usuário pediu ajuda.",
			"um incidente agora e um problema a investigar, relativo à causa das quedas repetidas.",
			"somente uma mudança emergencial, sem necessidade de registro.",
			"um backup diferencial, pois o serviço variou em relação à segunda-feira."
		],
		answer: 1,
		explain: "Queda não planejada é incidente. Recorrência com causa desconhecida é problema. Mudança seria a alteração planejada para corrigir, e também se registra. Não é requisição padrão nem backup."
	},
	{
		id: "q-ges-5",
		subjectId: "gestao",
		stem: "INNER JOIN entre chamado e equipamento, pela chave do equipamento, deixa de fora",
		options: [
			"chamados cujo equipamento existe na outra tabela.",
			"chamados sem equipamento correspondente.",
			"todas as linhas das duas tabelas, sempre.",
			"apenas as colunas numéricas."
		],
		answer: 1,
		explain: "INNER JOIN só devolve pares que casam. Chamado órfão, sem equipamento, não aparece. Para vê-lo usa-se LEFT JOIN a partir de chamado e procura-se NULL no lado do equipamento."
	},
	{
		id: "q-sup-5",
		subjectId: "suporte",
		stem: "Um HD retirado de um computador do conselho, com documentos de inscritos, será substituído. O procedimento compatível com o cargo é",
		options: [
			"levar o disco para casa, para aproveitar em uso pessoal depois de apagar a lixeira.",
			"identificar o disco, não doá-lo com dado ainda recuperável e seguir a regra do órgão para destruição ou guarda.",
			"colar a etiqueta do disco novo no antigo e lançar baixa sem comunicar o patrimônio.",
			"publicar o número de série e o conteúdo numa pasta com link aberto, para a gerência conferir."
		],
		answer: 1,
		explain: "Disco com dado funcional não é sobra. Apagar a lixeira não elimina o arquivo. Baixa de patrimônio tem rito. Link aberto viola confidencialidade."
	},
	{
		id: "q-port-5",
		subjectId: "portugues",
		stem: "“Vossa Senhoria deverá designar seu substituto.” Quanto à concordância e ao possessivo exigidos no padrão oficial, a frase está",
		options: [
			"errada, porque o verbo deveria ir para a segunda pessoa: “devereis designar vosso substituto”.",
			"certa: o verbo fica na terceira pessoa e o possessivo é “seu”, não “vosso”.",
			"errada, porque Vossa Senhoria foi abolida pelo Manual de Redação.",
			"certa apenas se a destinatária for mulher; se for homem, usa-se “vossa”."
		],
		answer: 1,
		explain: "Pronome de tratamento pede verbo na terceira pessoa e possessivo seu/sua. “Vosso” é o erro clássico. Vossa Senhoria continua prevista para as autoridades que não recebem Vossa Excelência."
	},
	{
		id: "q-sis-5",
		subjectId: "sistemas",
		stem: "A estação não ingressa no domínio. O relógio do BIOS está cinco horas atrasado por pilha gasta. O efeito mais coerente com esse fato é",
		options: [
			"o Kerberos pode recusar a autenticação por diferença de horário.",
			"o IMAP passa a usar a porta 53.",
			"a máscara /24 se converte em /8 automaticamente.",
			"a VLAN de acesso vira trunk sem configuração."
		],
		answer: 0,
		explain: "Diferença grande de relógio entre estação e controlador de domínio faz a autenticação Kerberos falhar. É falha típica depois que a pilha da placa morre. As demais alternativas não têm esse nexo."
	}
];
var materias = [
	portugues,
	infoBasica,
	{
		id: "raciocinio",
		group: "basico",
		title: "Raciocínio Lógico",
		kicker: "Conhecimentos básicos",
		icon: "brain",
		summary: "Proposições, equivalências, conjuntos, contagem e os problemas de padrão. Aqui se treina método: traduzir o português para uma estrutura e testar caso.",
		edital: [
			"Estruturas lógicas",
			"Analogias, inferências, deduções e conclusões",
			"Lógica proposicional: tabelas, equivalências, De Morgan, diagramas",
			"Lógica de primeira ordem",
			"Contagem e probabilidade",
			"Conjuntos",
			"Problemas aritméticos, geométricos e matriciais"
		],
		lessons: [
			{
				id: "argumento",
				title: "Estruturas e argumento",
				minutes: 12,
				edital: "Itens 1 e 2",
				blocks: [
					{
						kind: "p",
						text: "Proposição é uma frase que pode ser verdadeira ou falsa, sem as duas coisas ao mesmo tempo. Ordem, pedido, pergunta e frase vaga (“que computador bom!”) não são proposições."
					},
					{
						kind: "ul",
						items: [
							"**Dedução** sai do geral para o caso. Se toda senha expirada é bloqueada e a senha de Ana expirou, a senha de Ana é bloqueada.",
							"**Indução** sai de casos para uma generalização. Ver três impressoras com atolamento não prova que toda impressora atola. Em prova, indução não garante a conclusão.",
							"**Analogia** transporta semelhança. “Este switch é da mesma marca, logo falha igual” não é válido sem a mesma causa.",
							"Argumento válido: se as premissas forem verdadeiras, a conclusão não pode ser falsa. Verdade do mundo real é outro assunto. Dá para um argumento ser válido com premissa falsa."
						]
					},
					{
						kind: "note",
						tone: "prova",
						title: "Conclusão que não fecha",
						text: "“Alguns técnicos são plantonistas. Alguns plantonistas dirigem.” Não se conclui que algum técnico dirige. “Alguns” não atravessa a cadeia. Desenhe."
					}
				]
			},
			{
				id: "proposicoes",
				title: "Proposições, tabela e De Morgan",
				minutes: 20,
				edital: "Item 3",
				blocks: [
					{
						kind: "p",
						text: "Proposição simples não tem conectivo: “O link caiu” (P). Composta junta proposições: e, ou, se… então, se e somente se, não."
					},
					{
						kind: "table",
						caption: "Conectivos — decore o caso em que cada um falha",
						headers: [
							"Fórmula",
							"Nome",
							"É falsa quando"
						],
						rows: [
							[
								"¬P",
								"Negação",
								"P é verdadeira"
							],
							[
								"P ∧ Q",
								"Conjunção (e)",
								"Pelo menos uma é falsa"
							],
							[
								"P ∨ Q",
								"Disjunção (ou inclusivo)",
								"As duas são falsas"
							],
							[
								"P → Q",
								"Condicional",
								"P verdadeira e Q falsa (só esse caso)"
							],
							[
								"P ↔ Q",
								"Bicondicional",
								"Uma verdadeira e a outra falsa"
							]
						]
					},
					{
						kind: "p",
						text: "O “ou” de prova é inclusivo, salvo se o texto disser “ou… ou…” exclusivo. “O técnico troca o cabo ou reinicia o switch” aceita as duas ações. O exclusivo seria “ou troca o cabo, ou reinicia, mas não ambos”."
					},
					{
						kind: "h",
						text: "Condicional, a campeã de erro"
					},
					{
						kind: "p",
						text: "“Se o certificado vence, então o site avisa” (P → Q). Só é mentira se o certificado vence e o site não avisa. Se o certificado não vence, a frase inteira é verdadeira, qualquer que seja o aviso. Causação do mundo real não entra: a tabela não pergunta “faz sentido”, pergunta o par de valores."
					},
					{
						kind: "ul",
						items: [
							"**Recíproca:** Q → P. Não é equivalente.",
							"**Contrária (inversa):** ¬P → ¬Q. Não é equivalente.",
							"**Contrapositiva:** ¬Q → ¬P. É equivalente. “Se o site não avisa, então o certificado não venceu.”",
							"Equivalência útil: P → Q é o mesmo que ¬P ∨ Q, e o mesmo que ¬(P ∧ ¬Q)."
						]
					},
					{
						kind: "h",
						text: "Leis de De Morgan"
					},
					{
						kind: "ul",
						items: [
							"Negar “P e Q” é “não P ou não Q”: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.",
							"Negar “P ou Q” é “não P e não Q”: ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.",
							"A negação de “todo” é “algum… não” (existe um contraexemplo). A negação de “algum” é “nenhum”.",
							"Negar “Se P então Q” não é “Se P então não Q”. É “P e não Q”."
						]
					},
					{
						kind: "code",
						text: "Frase: “Se há queda de energia, então o nobreak assume.”\nNegação correta: “Há queda de energia e o nobreak não assume.”\nNegação errada, comum na alternativa: “Se há queda, o nobreak não assume.”"
					},
					{
						kind: "h",
						text: "Tabela sem medo"
					},
					{
						kind: "p",
						text: "Duas proposições geram 4 linhas (VV, VF, FV, FF). Três geram 8. Monte a coluna de cada pedaço antes da fórmula inteira. Tautologia é sempre verdadeira (P ∨ ¬P). Contradição é sempre falsa (P ∧ ¬P). Contingência depende da linha."
					},
					{
						kind: "h",
						text: "Diagramas"
					},
					{
						kind: "p",
						text: "“Todo A é B”: o círculo A fica dentro de B. “Nenhum A é B”: círculos separados. “Algum A é B”: interseção obrigatória. “Algum A não é B”: um pedaço de A fora de B. Não desenhe inclusão que o texto não disse. “Todo técnico do plantão é do quadro” não coloca todo o quadro dentro do plantão."
					}
				]
			},
			{
				id: "primeira-ordem",
				title: "Quantificadores",
				minutes: 12,
				edital: "Item 4",
				blocks: [
					{
						kind: "p",
						text: "Lógica de primeira ordem acrescenta “para todo” (∀) e “existe” (∃), e predicados: Técnico(x), Plantonista(x)."
					},
					{
						kind: "ul",
						items: [
							"“Todo chamado crítico é atendido no dia” : ∀x (Crítico(x) → AtendidoNoDia(x)).",
							"“Algum chamado crítico não foi atendido no dia” é a negação: ∃x (Crítico(x) ∧ ¬AtendidoNoDia(x)).",
							"A ordem muda o sentido. “Para todo usuário existe uma senha” (cada um tem a sua) não é “existe uma senha para todo usuário” (uma senha só, compartilhada).",
							"“Nenhum” é “não existe” ou “para todo, não”. “Nenhum visitante entra no CPD” ≡ não existe visitante que entre ≡ todo visitante não entra."
						]
					},
					{
						kind: "note",
						tone: "cuidado",
						title: "Negação de quantificador",
						text: "¬∀x P(x) equivale a ∃x ¬P(x). ¬∃x P(x) equivale a ∀x ¬P(x). Troque o quantificador e negue o miolo. Esquecer de negar o miolo é o erro de metade das questões."
					}
				]
			},
			{
				id: "conjuntos-contagem",
				title: "Conjuntos, contagem e probabilidade",
				minutes: 18,
				edital: "Itens 5 e 6",
				blocks: [
					{
						kind: "h",
						text: "Conjuntos"
					},
					{
						kind: "ul",
						items: [
							"União (A ∪ B): está em A ou em B ou nos dois. Interseção (A ∩ B): está nos dois. Diferença A − B: está em A e não em B.",
							"Inclusão-exclusão para dois conjuntos: |A ∪ B| = |A| + |B| − |A ∩ B|. O que está nos dois foi somado duas vezes e precisa sair uma.",
							"Três conjuntos: soma os três, subtrai as interseções duas a duas, soma de volta a interseção dos três.",
							"Complementar: o que está no universo e fora do conjunto. “Não é hardware” depende de o universo ser “todos os chamados”."
						]
					},
					{
						kind: "code",
						text: "Numa semana: 30 chamados de rede, 18 de impressora, 8 dos dois.\nSó rede: 30 − 8 = 22. Só impressora: 18 − 8 = 10.\nUnião: 30 + 18 − 8 = 40 chamados distintos."
					},
					{
						kind: "h",
						text: "Contagem"
					},
					{
						kind: "ul",
						items: [
							"**Princípio multiplicativo:** etapas independentes se multiplicam. Senha de 2 letras distintas e 1 dígito: 26 × 25 × 10.",
							"**Aditivo:** casos que não acontecem juntos se somam. Ir de carro ou de ônibus, sem fazer os dois.",
							"**Arranjo:** a ordem importa. Eleger presidente e secretário entre 5 pessoas: A(5,2) = 5 × 4 = 20.",
							"**Combinação:** a ordem não importa. Escolher 2 técnicos entre 5 para um plantão conjunto: C(5,2) = 10. Fórmula: C(n,k) = n! / (k! (n−k)!).",
							"Permutação simples de n objetos distintos: n!. Com repetição: n! / (repetidos!)."
						]
					},
					{
						kind: "h",
						text: "Probabilidade"
					},
					{
						kind: "p",
						text: "Se os casos são igualmente possíveis, P = favoráveis / possíveis. Probabilidade fica entre 0 e 1. A do evento complementar é 1 − P. Eventos independentes (um não muda o outro): multiplica. “Ou” de eventos que não se sobrepõem: soma."
					},
					{
						kind: "code",
						text: "Uma gaveta tem 4 cabos bons e 2 ruins. Tira-se um ao acaso.\nP(ruim) = 2/6 = 1/3. P(bom) = 4/6 = 2/3.\nSem repor, tira-se um segundo cabo, dado que o primeiro foi ruim:\nrestam 4 bons e 1 ruim, em 5. P = 4/5 de o segundo ser bom."
					},
					{
						kind: "note",
						tone: "prova",
						title: "Com reposição ou sem",
						text: "A questão quase sempre esconde isso numa palavra. “Devolve à gaveta” é com reposição: o total não muda. “Entrega ao usuário” é sem reposição."
					}
				]
			},
			{
				id: "padroes",
				title: "Problemas aritméticos, figuras e matrizes",
				minutes: 14,
				edital: "Item 7",
				blocks: [
					{
						kind: "p",
						text: "Esse item é o “quebra-cabeça” da prova: sequência, regra de três, proporção, área simples e grade de números. Não existe fórmula única. Existe teste de hipótese em ordem fixa."
					},
					{
						kind: "h",
						text: "Ordem para sequência numérica"
					},
					{
						kind: "ol",
						items: [
							"Veja a diferença entre vizinhos. Se for constante, é PA. 4, 7, 10, 13… soma 3.",
							"Se a diferença da diferença for constante, o passo cresce: 2, 3, 5, 8, 12 (soma-se +1, +2, +3, +4).",
							"Veja a razão. Se cada termo é o anterior vezes um número fixo, é PG. 3, 6, 12, 24.",
							"Teste dois padrões intercalados: ímpares numa regra, pares noutra. 1, 10, 2, 20, 3, 30…",
							"Teste o próprio termo: quadrados (1, 4, 9, 16), cubos, primos, ou “soma dos dois anteriores” (Fibonacci)."
						]
					},
					{
						kind: "h",
						text: "Grade (matriz de números)"
					},
					{
						kind: "p",
						text: "Olhe linha, depois coluna, depois as duas diagonais. A regra pode ser soma constante, produto, ou “o terceiro é a soma dos dois primeiros”. Numa matriz 3×3, ache a linha completa, descubra a operação e aplique na linha com buraco. Se a linha não fechar, tente a coluna."
					},
					{
						kind: "code",
						text: "2  3  5\n4  5  9\n6  8  ?\nCada linha: terceiro = soma dos dois primeiros.\n? = 6 + 8 = 14. Confira: 2+3=5 e 4+5=9."
					},
					{
						kind: "h",
						text: "Geometria de prova objetiva"
					},
					{
						kind: "ul",
						items: [
							"Soma dos ângulos internos do triângulo: 180°. Quadrilátero: 360°.",
							"Retângulo: área = base × altura. Triângulo: (base × altura) / 2. Circunferência: 2πr. Círculo: πr².",
							"Pitágoras no triângulo retângulo: a² = b² + c², com a na hipotenusa.",
							"Escala de planta: se 1 cm no desenho vale 2 m no real, área não escala igual à medida linear. Lado ×2 vira área ×4. A prova adora essa troca.",
							"Regra de três simples: grandezas diretamente proporcionais cruzam em linha. Inversamente proporcionais (mais gente, menos tempo): o produto se conserva, não a cruz clássica sem inverter."
						]
					},
					{
						kind: "code",
						text: "4 técnicos instalam 12 pontos em 6 horas, no mesmo ritmo.\nQuanto tempo levam 6 técnicos para 12 pontos?\nMais gente, menos tempo: inversas.\n4 × 6 = 6 × t  →  t = 24/6 = 4 horas.\n(A quantidade de pontos não mudou, então não entra.)"
					}
				]
			}
		]
	},
	atualidades,
	etica,
	{
		id: "suporte",
		group: "especifico",
		title: "Suporte e manutenção",
		kicker: "Específico do cargo 202",
		icon: "wrench",
		summary: "A rotina do cargo: diagnosticar, trocar peça com método, registrar o chamado, etiquetar o patrimônio e deixar a sala de reunião funcionando.",
		edital: [
			"Componentes e suas funções",
			"Instalação e manutenção de computadores, impressoras, scanners e periféricos",
			"Diagnóstico de falhas, troca de componente e driver",
			"Atendimento, chamado e documentação",
			"Inventário e controle de equipamentos",
			"Áudio, vídeo e videoconferência"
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
						text: "Um microcomputador é um conjunto de barramentos. A placa-mãe distribui energia, clock e dados. Se a peça nova não fala o mesmo padrão da placa, ela não “entra no parafuso”: soquete de processador, geração de memória e formato de disco são incompatibilidades físicas, não falta de boa vontade."
					},
					{
						kind: "table",
						headers: [
							"Peça",
							"O que observar na troca",
							"Erro comum"
						],
						rows: [
							[
								"Processador",
								"Soquete, chipset, TDP e BIOS que reconheça o modelo",
								"CPU nova em placa com BIOS antiga não dá vídeo"
							],
							[
								"Memória",
								"DDR4 não entra em DDR5; notebook usa SODIMM; desktop, DIMM",
								"Frequências diferentes: o conjunto desce para a mais lenta, ou não posta"
							],
							[
								"SSD / HD",
								"SATA versus NVMe (M.2). Há M.2 que é só SATA",
								"Formatar sem backup; confundir falha de cabo SATA com disco morto"
							],
							[
								"Placa-mãe",
								"Troca puxa CPU, cooler e, às vezes, o gabinete (ATX, mATX)",
								"Esquecer o espaçador e fechar curto na carcaça"
							],
							[
								"Fonte",
								"Potência real e conectores de 8 pinos da CPU e da GPU",
								"Fonte fraca imita defeito de placa e de memória"
							],
							[
								"Placa de rede",
								"Onboard costuma bastar; offboard quando a porta queima",
								"Driver genérico sobe o link e cai a cada hora"
							]
						]
					},
					{
						kind: "ul",
						items: [
							"**POST:** assim que liga, a placa testa CPU, memória e vídeo. Sem vídeo e com apito, consulte o código da placa. Sem apito e sem ventoinha, pense em energia antes de pensar em Windows.",
							"**UEFI** substitui o BIOS clássico na prática atual, mas a prova ainda fala BIOS/UEFI como o firmware de inicialização. Boot seguro e ordem de boot ficam ali. A pilha da placa (CMOS) segura relógio e algumas configurações; pilha gasta volta a data para um ano antigo e pode perder a ordem de boot.",
							"**HD** é mecânico: cai, esquenta e avisa com barulho. **SSD** não tem prato; falha de outro jeito e o acesso continua rápido até perto do fim. **NVMe** usa a via PCIe e é o mais rápido dos três. SMART é o autoteste que o disco expõe; setor realocado crescendo é motivo para trocar e copiar os dados, não para “esperar”.",
							"Interfaces que o técnico nomeia sem hesitar: USB-A e USB-C (a versão 2.0, 3.x muda a velocidade, não só o plugue), HDMI, DisplayPort, VGA (legado), RJ-45, áudio P2. Adaptador de vídeo não cria saída que a GPU não tem: um conversor passivo HDMI–VGA falha o tempo todo."
						]
					},
					{
						kind: "note",
						tone: "cuidado",
						title: "Energia e eletricidade estática",
						text: "Desligue da tomada e segure o botão de power por alguns segundos antes de mexer na fonte. Não abra fonte: o capacitor guarda carga. Toque na carcaça metálica aterrada antes de pegar placa. Pulseira é o ideal; aterrar o corpo na lata serve em campo se não houver pulseira. Parafuso no lugar certo vale mais que força."
					}
				]
			},
			{
				id: "manutencao",
				title: "Preventiva, corretiva e diagnóstico",
				minutes: 16,
				edital: "Itens 2 e 3",
				blocks: [
					{
						kind: "p",
						text: "Manutenção preventiva reduz falha: limpeza, atualização, conferência de backup, aperto de conexão, troca de peça no fim da vida útil. Corretiva é o conserto depois da falha. As duas pedem registro. “Abri, limpei e não anotei” não existe para a gerência."
					},
					{
						kind: "h",
						text: "Ordem que economiza peça"
					},
					{
						kind: "ol",
						items: [
							"Reproduza o sintoma. “Não funciona” não é sintoma. “Não liga”, “liga e não dá vídeo”, “dá vídeo e não entra no Windows”, “entra e a rede cai” são sintomas diferentes.",
							"Pergunte o que mudou: queda de energia, atualização, queda do equipamento, pen drive, impressora nova.",
							"Troque uma variável por vez. Se mexer em cabo, memória e Windows juntos, você não sabe o que curou.",
							"Comece pelo barato e externo: tomada, régua, cabo de vídeo, cabo de rede, brilho do monitor, entrada errada (HDMI2).",
							"Só então abra: assento da memória, cabo SATA, poeira no cooler, pasta térmica se a CPU esgota em minutos.",
							"Software antes de condenar hardware quando o equipamento liga: modo de segurança, outro usuário, visualizador de eventos, verificação de disco, driver."
						]
					},
					{
						kind: "table",
						headers: [
							"Sintoma",
							"Hipótese primeira",
							"Não conclua ainda"
						],
						rows: [
							[
								"Nada liga",
								"Régua, cabo de força, botão do gabinete, fonte",
								"“Placa-mãe queimada”"
							],
							[
								"Liga, sem vídeo",
								"Cabo e entrada do monitor, memória mal encaixada, vídeo onboard desabilitado",
								"“Processador morto”"
							],
							[
								"Reinicia em carga",
								"Superaquecimento ou fonte no limite",
								"“Vírus” como única causa"
							],
							[
								"Lento só num perfil",
								"Perfil inchado, inicialização, disco cheio",
								"“Precisa de SSD novo” sem medir"
							],
							[
								"Imprime página em branco",
								"Toner, cilindro, fila de impressão, driver",
								"Troca da impressora inteira"
							]
						]
					},
					{
						kind: "h",
						text: "Impressora e scanner"
					},
					{
						kind: "ul",
						items: [
							"Jato de tinta: cabeçote e tinta. Laser: toner, cilindro (drum), fusor e rolos de papel. Atolamento recorrente é rolo gasto ou papel úmido, não “Windows”.",
							"Fila travada: serviço de spooler. Cancelar documento e reiniciar o serviço resolve mais do que reinstalar o driver às cegas.",
							"Impressora de rede tem IP. IP que muda (DHCP sem reserva) faz o compartilhamento “sumir” na segunda-feira. Reserve o endereço ou use nome que o DNS resolva.",
							"Scanner entra por driver WIA ou TWAIN. O software da multifuncional e o scanner do Windows são caminhos diferentes. Teste os dois antes de trocar o USB.",
							"Driver genérico imprime texto e falha em bandeja, frente e verso e gramatura. Use o pacote do fabricante, na arquitetura certa (64 bits)."
						]
					},
					{
						kind: "p",
						text: "Limpeza periódica faz parte da descrição do cargo: ar seco ou soprador no fluxo certo, sem girar a ventoinha com ar comprimido a ponto de gerar tensão, pano levemente úmido só na carcaça desligada, nada de solvente no plástico. Não se aspira pó de toner com aspirador doméstico comum: o pó é fino e passa do filtro. Kit do fabricante ou assistência."
					}
				]
			},
			{
				id: "chamados",
				title: "Chamado, prioridade e registro",
				minutes: 14,
				edital: "Item 4",
				blocks: [
					{
						kind: "p",
						text: "Atender não é só consertar. É receber, classificar, priorizar, resolver ou encaminhar, e deixar rastro. O próximo técnico, a gerência e o próprio usuário dependem do texto do chamado. Memória de corredor não conta."
					},
					{
						kind: "ol",
						items: [
							"**Registrar:** quem pediu, setor, ramal, equipamento (patrimônio), sintoma nas palavras do usuário e o que você observou.",
							"**Classificar:** incidente (algo quebrou ou degradou) ou requisição (pedido de algo novo: acesso, mouse, instalação prevista).",
							"**Priorizar:** impacto (quantas pessoas, se para o atendimento ao público) vezes urgência (quanto tempo até o prejuízo crescer). Plenário sem som na hora da sessão passa na frente de teclado que falha uma tecla.",
							"**Encaminhar:** o que não é seu nível vai com o que já foi testado. “Não sei, vê aí” obriga o outro a repetir tudo.",
							"**Resolver e confirmar:** a solução nas palavras de quem executou, e a ciência de quem pediu. Fechar sem o usuário é como a prova descreve mau atendimento."
						]
					},
					{
						kind: "note",
						tone: "prova",
						title: "Linguagem do chamado",
						text: "Escreva o que foi feito, não o humor. “Usuário leigo” não é diagnóstico. “Usuária informa que, após a atualização de ontem, o Outlook pede senha em loop. Testei outro perfil na mesma estação: o loop não ocorre. Encaminhado para rever a conta.” Isso é registro útil."
					},
					{
						kind: "ul",
						items: [
							"Base de conhecimento guarda a solução que se repete: “certificado de e-mail”, “impressora do 3º andar”, “VPN do home office”. Um chamado bem fechado vira artigo. Um artigo evita o quinto diagnóstico igual.",
							"Prazo combinado se cumpre ou se renegocia antes de estourar. Silêncio não é gestão.",
							"Fornecedor externo entra quando a garantia ou o contrato manda. O técnico abre a ordem, descreve o teste já feito, acompanha a visita e só encerra quando o equipamento volta ao usuário. “A empresa veio” sem teste de aceite é chamado aberto."
						]
					}
				]
			},
			{
				id: "inventario",
				title: "Patrimônio e etiqueta",
				minutes: 10,
				edital: "Item 5",
				blocks: [
					{
						kind: "p",
						text: "Cada equipamento do conselho é bem público. Identificar e etiquetar é parte do cargo, não tarefa menor. Sem etiqueta, o chamado não acha a máquina, a garantia não se prova e o sumiço não se percebe."
					},
					{
						kind: "ul",
						items: [
							"Campos mínimos: número de patrimônio, número de série, modelo, local, usuário responsável, data de entrada e situação (em uso, reserva, manutenção, baixado).",
							"Etiqueta na tampa ou na base, legível, sem cobrir grade de ventilação nem número de série de fábrica. Em monitor, não cole na tela.",
							"Mudou de sala, mudou o registro no mesmo dia. Equipamento emprestado para evento volta para o mesmo controle; “sumiu na plenária” começa no dia em que ninguém lançou a saída.",
							"Peça substituída (HD, memória) também se controla. Disco retirado de computador com dado de inscrito não vai para o lixo comum nem para doação sem destruição lógica ou física, conforme a regra do órgão.",
							"Suprimento (toner, cabo, mouse) tem estoque mínimo. O apoio ao controle de suprimento, previsto no edital, é avisar antes de zerar, não comprar por fora."
						]
					},
					{
						kind: "note",
						tone: "cuidado",
						title: "Baixa",
						text: "Quem declara um bem inservível é o patrimônio, com apoio técnico. O técnico descreve o defeito e o custo de conserto. Não desmonta para “aproveitar peça” sem autorização: isso é desfazimento irregular de bem público."
					}
				]
			},
			{
				id: "av",
				title: "Sala, áudio, vídeo e videoconferência",
				minutes: 12,
				edital: "Item 6 e atividades de plenária",
				blocks: [
					{
						kind: "p",
						text: "O edital repete suporte a reuniões, plenárias e videoconferência dentro e fora da sede. Isso é preparação, não improviso na hora em que o conselho senta."
					},
					{
						kind: "ol",
						items: [
							"Visite a sala antes. Conte tomada, teste projetor ou painel, escolha a entrada certa e leve o adaptador que aquela sala exige (HDMI, USB-C).",
							"Rede cabeada para o computador da reunião. Wi-Fi de corredor derruba vídeo no meio do voto.",
							"Áudio: uma fonte só fala. Microfone do notebook e caixa de som juntos geram microfonia. Prefira o equipamento da sala, com teste de fala a dois metros.",
							"Câmera na altura dos olhos, luz de frente, janela atrás estoura a imagem. Enquadramento mostra quem fala, não o teto.",
							"Plataforma (a que o órgão usar): entre com a conta institucional, não com a pessoal. Sala de espera e senha evitam intruso. Grave só se houver autorização. Arquivo de gravação é documento, não arquivo solto na área de trabalho.",
							"Tenha plano B: segundo notebook, convite já enviado, telefone da secretaria. Fora da sede, confirme com o local quem opera o projetor e se o firewall de lá libera a reunião."
						]
					},
					{
						kind: "p",
						text: "Depois do evento, desmonte, confira a lista de equipamentos que saíram, recolha cabo e registre o que falhou (lâmpada, controle, cabo intermitente) para a próxima, não para a memória."
					}
				]
			}
		]
	},
	{
		id: "sistemas",
		group: "especifico",
		title: "Sistemas, aplicativos e diretório",
		kicker: "Específico do cargo 202",
		icon: "server",
		summary: "Windows na estação e noções de servidor: arquivo, impressão, Active Directory e o primeiro dia de um usuário novo.",
		edital: [
			"Windows 10 e 11: instalação, conta, permissão, arquivo e diagnóstico",
			"Suítes, navegadores, correio e colaboração",
			"Windows Server: arquivo, impressão, compartilhamento e permissão",
			"Active Directory: domínio, usuário, grupo e política de grupo"
		],
		lessons: [
			{
				id: "windows-tecnico",
				title: "Windows 10 e 11 para quem suporta",
				minutes: 16,
				edital: "Item 1",
				blocks: [
					{
						kind: "p",
						text: "Instalar é o caminho curto: mídia oficial, edição compatível com a licença do órgão, particionamento consciente (não apague a partição de recuperação sem necessidade) e ingresso no domínio só depois que a rede e o nome da máquina estiverem certos. O nome do computador no domínio é identidade. “PC-TESTE” que ficou em produção vira dor no inventário."
					},
					{
						kind: "ul",
						items: [
							"Conta de administrador local fica com senha guardada no cofre da TI, não em papel sob o teclado. O usuário do dia a dia não é administrador. Isso é o princípio do menor privilégio aplicado à estação.",
							"UAC pergunta antes de mudança relevante. Desligar o UAC para “parar de incomodar” é abrir a porta para malware instalar do mesmo jeito que o técnico.",
							"BitLocker cifra o disco. Sem a chave de recuperação guardada (no AD ou no procedimento do órgão), um TPM zangado transforma manutenção em perda de dado.",
							"Sistema de arquivos de trabalho no Windows corporativo é NTFS. FAT32 não guarda permissão nem arquivo acima de 4 GB. exFAT serve em pen drive trocado com outro sistema; não serve como disco de servidor."
						]
					},
					{
						kind: "h",
						text: "Ferramentas que a prova cita pelo nome"
					},
					{
						kind: "table",
						headers: ["Ferramenta", "Para que serve"],
						rows: [
							["Gerenciador de Tarefas", "Quem consome CPU, memória e disco; programas na inicialização"],
							["Visualizador de Eventos", "Registro de falha de sistema, aplicativo e segurança"],
							["Gerenciamento de Disco", "Partição, letra de unidade, disco offline"],
							["Gerenciador de Dispositivos", "Driver com erro, hardware não reconhecido"],
							["services.msc", "Iniciar, parar e ver o tipo de inicialização de um serviço"],
							["msinfo32", "Resumo de hardware e software para o chamado"],
							["sfc /scannow e DISM", "Reparar arquivos protegidos do Windows"],
							["chkdsk", "Sistema de arquivos e setores, com a máquina orientada a reiniciar se o disco estiver em uso"]
						]
					},
					{
						kind: "p",
						text: "Atualização se testa, no ambiente do órgão, antes de virar padrão de todas as estações quando a gerência assim definir. “Funcionava ontem” depois de um patch é hipótese legítima: veja a data da atualização no histórico e não desinstale às cegas o que fecha falha de segurança sem alinhar."
					},
					{
						kind: "note",
						tone: "dica",
						title: "Conta travada não é senha errada para sempre",
						text: "No domínio, várias tentativas bloqueiam a conta por política. O sintoma é “senha incorreta” mesmo com a senha certa. Desbloquear no Active Directory é diferente de redefinir a senha. Redefinir sem necessidade quebra o e-mail no celular e a sessão do usuário. Pergunte se o bloqueio é a causa antes de trocar a senha."
					}
				]
			},
			{
				id: "aplicativos",
				title: "Escritório, navegador, e-mail e colaboração",
				minutes: 12,
				edital: "Item 2",
				blocks: [
					{
						kind: "p",
						text: "O primeiro acesso de um usuário novo, citado no edital, costuma ser: conta de rede, caixa de e-mail, impressora do setor e o sistema interno do CRF. Faça na ordem. E-mail sem conta não existe; impressora sem driver não imprime; sistema interno sem o grupo certo abre a tela de login e nega o módulo."
					},
					{
						kind: "ul",
						items: [
							"Navegador corporativo: página inicial e proxy, se houver, definidos pelo órgão. Extensão instalada pelo usuário é vetor comum de malware. Limpar cache resolve página velha; não resolve certificado vencido nem DNS.",
							"Cliente de e-mail (Outlook ou web): perfil, servidor, e a diferença entre arquivo local (OST/PST) e caixa no servidor. PST enorme em computador sem backup é perda anunciada. Encaminhamento automático para e-mail pessoal tira dado do conselho de dentro de casa.",
							"SMTP envia. IMAP guarda as pastas no servidor e sincroniza. POP3 baixa e, no modo antigo, esvazia o servidor — péssimo quando a pessoa usa computador e celular. Na dúvida, IMAP.",
							"Ferramenta de conversa e arquivo compartilhado segue a conta institucional. Grupo de mensagem pessoal não é canal oficial de incidente.",
							"Suíte de escritório: instale a versão licenciada. “Baixei um ativador” é incidente de segurança e pode ser falta funcional. LibreOffice abre a maior parte dos arquivos quando a licença Microsoft não alcança a máquina, com perda eventual de formatação."
						]
					},
					{
						kind: "note",
						tone: "prova",
						title: "Assinatura e arquivo anexado",
						text: "Arquivo .exe, .js, .iso ou documento com macro não se abre porque o remetente parece colega. Confira o endereço completo, não só o nome de exibição. Colega com conta invadida escreve em português correto."
					}
				]
			},
			{
				id: "server",
				title: "Arquivo, impressão e permissão no servidor",
				minutes: 14,
				edital: "Item 3",
				blocks: [
					{
						kind: "p",
						text: "Noções de Windows Server, neste edital, não são administração de datacenter. São os serviços que o técnico encosta: pasta compartilhada, fila de impressão e a conta que acessa os dois. Parar e iniciar um serviço, quando a gerência pedir, faz parte da descrição do cargo. Reiniciar um servidor de produção no meio do expediente, por conta própria, não faz."
					},
					{
						kind: "table",
						caption: "Duas permissões que se encontram",
						headers: [
							"Camada",
							"Onde vale",
							"Exemplo"
						],
						rows: [
							[
								"Compartilhamento (share)",
								"Na porta de entrada da pasta pela rede",
								"Todos: leitura. TI: alteração"
							],
							[
								"NTFS",
								"No arquivo, local ou pela rede",
								"Pasta Setor: modificar. Uma subpasta: negar para estagiários"
							],
							[
								"Efeito efetivo",
								"A mais restritiva ganha, na combinação padrão",
								"Share só leitura + NTFS controle total = leitura pela rede"
							]
						]
					},
					{
						kind: "ul",
						items: [
							"Quem acessa na própria console do servidor usa só o NTFS. O share não entra. Por isso um teste “na frente do servidor” engana.",
							"Negar explícito vence permitir. Use negar com parcimônia: é difícil de diagnosticar depois.",
							"Permissão de pasta se herda. Quebrar herança sem anotar o motivo produz ilha que ninguém consegue administrar.",
							"Impressora compartilhada: o driver fica no servidor de impressão e a estação puxa. Fila enorme com um documento “impressão em erro” trava os demais. Cancele o documento, não o servidor inteiro como primeiro ato.",
							"Cota de disco e sombra (versões anteriores), se o órgão usar, recuperam arquivo apagado sem ser o backup oficial. Não substituem backup."
						]
					},
					{
						kind: "p",
						text: "Mapear unidade (letra G: para \\\\servidor\\setor) facilita o usuário e quebra quando o caminho muda. Prefira, quando a política permitir, o caminho publicado por política de grupo, igual para todo o setor."
					}
				]
			},
			{
				id: "ad",
				title: "Active Directory e política de grupo",
				minutes: 16,
				edital: "Item 4",
				blocks: [
					{
						kind: "p",
						text: "Active Directory (AD) é o serviço de diretório da Microsoft. Guarda usuários, grupos, computadores e políticas. Um domínio é a fronteira administrativa com nome DNS, por exemplo crfmg.local ou o nome público que a arquitetura definir. Árvore junta domínios que compartilham um espaço de nomes. Floresta é o conjunto de árvores que confiam umas nas outras e compartilham o esquema. No dia a dia do técnico de conselho, quase tudo acontece em um domínio."
					},
					{
						kind: "terms",
						items: [
							{
								t: "Controlador de domínio",
								d: "Servidor que autentica. Sem nenhum controlador alcançável, o login novo falha; sessão já aberta com credencial em cache pode enganar no teste."
							},
							{
								t: "Unidade organizacional (OU)",
								d: "Pasta lógica para delegar administração e aplicar política. Não é grupo de segurança e não serve, sozinha, para dar acesso a uma pasta."
							},
							{
								t: "Grupo de segurança",
								d: "Recebe permissão. O usuário entra no grupo; a pasta aponta para o grupo. Não se dá permissão NTFS nominal para cada pessoa, salvo exceção."
							},
							{
								t: "Grupo de distribuição",
								d: "Lista de e-mail. Não serve para permissão de arquivo."
							}
						]
					},
					{
						kind: "p",
						text: "Escopo de grupo, no nível de noção: global agrupa usuários do domínio e pode ser usado em outros; local de domínio recebe permissões nos recursos daquele domínio; universal atravessa a floresta. A prática ensinada em curso é AGDLP: conta entra em grupo global, global entra em grupo local de domínio, e o local de domínio recebe a permissão. A prova pode não cobrar a sigla, mas cobra a ideia: permissão no grupo, não na pessoa."
					},
					{
						kind: "h",
						text: "Política de grupo (GPO)"
					},
					{
						kind: "ul",
						items: [
							"GPO aplica configuração a usuário ou a computador: mapa de unidade, impressora, papel de parede, complexidade de senha, bloqueio de pendrive, instalação de software.",
							"Ordem clássica de aplicação: local, site, domínio, OU. A última escrita no mesmo item tende a prevalecer. “Forçar” (enforce) e “bloquear herança” alteram essa história; são noções, não convite para clicar em produção.",
							"Política de senha efetiva no domínio tradicional nasce da GPO ligada ao domínio, não de uma OU qualquer. Exceção fina (PSO) existe e foge do escopo deste cargo.",
							"gpupdate e um novo logon ajudam a testar. Objeto de computador recebe política de computador no boot; objeto de usuário, no logon. “Apliquei e não foi” muitas vezes é espera de ciclo, não bug."
						]
					},
					{
						kind: "p",
						text: "Ingressar estação no domínio exige credencial com esse direito, DNS apontando para o DNS do AD (não para um DNS público solto) e relógio aproximadamente certo. Diferença grande de horário faz o Kerberos recusar o login. É uma falha clássica depois de a pilha da placa morrer."
					},
					{
						kind: "note",
						tone: "cuidado",
						title: "Conta de serviço e conta pessoal",
						text: "Serviço não roda com a senha do técnico. Se rodar, o dia em que o técnico trocar a senha o serviço para. Conta administrativa não se empresta ao estagiário “só hoje”. O edital pede administrar permissão conforme regra definida — a regra não é a pressa de quem está na linha."
					}
				]
			}
		]
	},
	{
		id: "redes",
		group: "especifico",
		title: "Redes de computadores",
		kicker: "Específico do cargo 202",
		icon: "network",
		summary: "Do cabo ao nome: endereçamento, protocolos do edital, switch, VLAN e a sequência de teste quando “a internet caiu”.",
		edital: [
			"LAN, Internet, intranet, topologias, cabeamento e rede sem fio",
			"TCP/IP, IPv4, noções de IPv6, máscara, gateway, DNS e DHCP",
			"TCP, UDP, HTTP, HTTPS, SMTP e IMAP",
			"Switches, pontos de acesso, VLAN e segmentação",
			"Diagnóstico de conectividade, nome e recurso compartilhado"
		],
		lessons: [
			{
				id: "fundamentos",
				title: "LAN, cabo, topo e sem fio",
				minutes: 14,
				edital: "Item 1",
				blocks: [
					{
						kind: "p",
						text: "Rede local (LAN) cobre o prédio ou o campus com administração própria. Internet é a rede pública mundial. Intranet é a rede do órgão com serviços internos, muitas vezes nos mesmos protocolos (HTTP, DNS), sem estar aberta ao mundo. O usuário diz “caiu a internet” quando caiu só o sistema interno. Separe as duas coisas no chamado."
					},
					{
						kind: "table",
						headers: [
							"Topologia",
							"Ideia",
							"Onde se vê hoje"
						],
						rows: [
							[
								"Estrela",
								"Tudo num ponto central",
								"Switch no rack; é o padrão do cabeamento atual"
							],
							[
								"Barramento",
								"Um meio compartilhado",
								"Rede antiga coaxial; a prova ainda cita"
							],
							[
								"Anel",
								"Cada nó liga ao próximo em círculo",
								"Legado; token ring em questão antiga"
							],
							[
								"Malha",
								"Vários caminhos",
								"Núcleo da rede e malha sem fio, quando há redundância"
							]
						]
					},
					{
						kind: "ul",
						items: [
							"Cabeamento estruturado separa área de trabalho, horizontal, sala de telecomunicações e backbone. O patch cord é o rabicho; o cabo permanente fica na parede e no espelho. Não se puxa o permanente para “ganhar um metro”.",
							"Par trançado categoria 5e aguenta a rede gigabit usual do escritório; categoria 6 dá mais margem. O limite prático do lance de cobre é cerca de 100 metros, incluindo os rabichos. Além disso, pense em fibra ou em outro armário.",
							"T568A e T568B são as duas ordens de crimpagem dos 8 fios. Os dois lados no mesmo padrão fazem cabo direto. Padrões diferentes fazem cruzado. Equipamento atual com Auto-MDIX quase sempre aceita os dois. O erro comum é folga no conector, não o “tipo errado”.",
							"Fibra monomodo vai longe (enlace entre prédios e operadora). Multimodo cobre distância curta de alta taxa dentro do campus. Não se olha a ponta da fibra acesa: o laser machuca a retina. Não se dobra a fibra no raio de um clipe."
						]
					},
					{
						kind: "h",
						text: "Sem fio"
					},
					{
						kind: "ul",
						items: [
							"SSID é o nome da rede. Esconder o SSID não é segurança: o quadro ainda anuncia a rede para quem escuta.",
							"WPA2 ainda aparece; WPA3 é o mais forte dos dois. WEP está aposentado e reprova quem o indicar. Senha compartilhada num cartaz da recepção anula o algoritmo.",
							"2,4 GHz atravessa parede e congestiona. Os canais que não se sobrepõem nesse banda, na prática de escritório, são 1, 6 e 11. 5 GHz é mais limpo e tem alcance menor. 6 GHz existe nos padrões novos e nos equipamentos novos.",
							"Ponto de acesso (AP) só oferece Wi-Fi à rede cabeada. Roteador encaminha entre redes. Vários APs com o mesmo SSID e canais planejados formam a cobertura do prédio. Potência no máximo em todos os APs faz eles brigarem, não melhora o sinal."
						]
					}
				]
			},
			{
				id: "endereco",
				title: "IPv4, máscara, gateway, DNS, DHCP e IPv6",
				minutes: 18,
				edital: "Item 2",
				blocks: [
					{
						kind: "p",
						text: "O modelo TCP/IP usado na prova tem quatro camadas: acesso à rede (ou enlace), internet, transporte e aplicação. O IP mora na camada internet. O endereço identifica o host naquela rede; a máscara diz que pedaço do endereço é rede e que pedaço é host."
					},
					{
						kind: "table",
						caption: "Máscaras que cabem de cabeça",
						headers: [
							"CIDR",
							"Máscara",
							"Hosts úteis numa rede simples"
						],
						rows: [
							[
								"/24",
								"255.255.255.0",
								"254"
							],
							[
								"/25",
								"255.255.255.128",
								"126"
							],
							[
								"/26",
								"255.255.255.192",
								"62"
							],
							[
								"/16",
								"255.255.0.0",
								"65.534"
							]
						]
					},
					{
						kind: "p",
						text: "No /24, 192.168.10.0 é o endereço da rede e 192.168.10.255 é o broadcast. Os dois não se atribuem a equipamento. O gateway é um IP de dentro dessa rede, quase sempre o roteador (192.168.10.1). Gateway “de outro bloco” não encaminha ninguém."
					},
					{
						kind: "ul",
						items: [
							"Faixas privadas, que não saem direto para a Internet: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. O órgão inteiro pode usar 10.x por dentro.",
							"127.0.0.1 é loopback: fala consigo mesmo. Ping nele testa a pilha, não o cabo.",
							"169.254.0.0/16 é o APIPA: a estação não achou DHCP e inventou um endereço. Sintoma clássico de “rede local pela metade”, sem saída.",
							"IP público é o que a operadora enxerga. Vários computadores internos saem por um só público via NAT. Por isso o site vê o órgão, não cada mesa."
						]
					},
					{
						kind: "h",
						text: "DHCP e DNS"
					},
					{
						kind: "p",
						text: "DHCP entrega, no mínimo, IP, máscara, gateway e DNS. O diálogo se resume em DORA: Discover (cliente procura), Offer (servidor oferece), Request (cliente pede aquele), Ack (servidor confirma). Reserva DHCP amarra um IP ao MAC de impressora e de AP. Sem reserva, o equipamento muda de endereço e o atalho quebra."
					},
					{
						kind: "p",
						text: "DNS resolve nome. Registro A aponta nome para IPv4; AAAA, para IPv6; CNAME é apelido; MX aponta o servidor de e-mail; PTR faz o inverso, de IP para nome. Se o ping no IP funciona e o ping no nome não, o problema é DNS, não cabo. Ordem de consulta: cache local, DNS configurado na placa, encaminhadores desse servidor."
					},
					{
						kind: "h",
						text: "IPv6 em noção"
					},
					{
						kind: "ul",
						items: [
							"128 bits, escritos em hexadecimal, oito grupos. Zeros à esquerda se omitem e um bloco contínuo de zeros vira “::” uma vez só.",
							"Não há broadcast como no IPv4. Há multicast.",
							"fe80::/10 é link-local: vale só naquele enlace e aparece sozinho, mesmo sem DHCP. Não serve para sair à Internet.",
							"Endereço global começa, nas redes atuais, em 2000::/3. SLAAC permite a estação montar o endereço a partir do anúncio do roteador."
						]
					}
				]
			},
			{
				id: "protocolos",
				title: "TCP, UDP e os serviços do edital",
				minutes: 12,
				edital: "Item 3",
				blocks: [
					{
						kind: "table",
						headers: [
							"Protocolo",
							"Transporte típico",
							"Porta que a prova marca",
							"Função"
						],
						rows: [
							[
								"HTTP",
								"TCP",
								"80",
								"Web sem cifra"
							],
							[
								"HTTPS",
								"TCP",
								"443",
								"Web com TLS"
							],
							[
								"SMTP",
								"TCP",
								"25 (envio entre servidores); 587 (submissão do cliente)",
								"Enviar e-mail"
							],
							[
								"IMAP",
								"TCP",
								"143; 993 com TLS",
								"Ler e-mail deixando cópia no servidor"
							],
							[
								"DNS",
								"UDP e TCP",
								"53",
								"Nome; TCP quando a resposta é grande ou é transferência de zona"
							],
							[
								"DHCP",
								"UDP",
								"67 servidor / 68 cliente",
								"Entregar endereço"
							]
						]
					},
					{
						kind: "p",
						text: "TCP abre conexão, confirma recebimento e reenvia o que se perdeu. Serve a web, e-mail e arquivo. UDP não confirma: menos atraso, sem garantia. Serve a DNS corriqueiro, voz e vídeo ao vivo, e DHCP. “UDP é mais seguro” é alternativa errada. “TCP garante a entrega da aplicação mesmo se o servidor estiver desligado” também é: garante o transporte enquanto a sessão existir, não milagre."
					},
					{
						kind: "ul",
						items: [
							"HTTPS não é um protocolo paralelo ao HTTP: é HTTP dentro de TLS. O cadeado cifra e, se o certificado for válido, mostra que você fala com quem o nome diz. Não prova que o conteúdo do site é verdadeiro.",
							"POP3 (110 / 995) baixa a caixa. O edital cita IMAP, não POP: trate IMAP como o acesso que mantém as pastas no servidor.",
							"SMTP não é “o protocolo de e-mail” inteiro. Ele envia. Quem lê no celular e no computador, com as pastas iguais, está no IMAP.",
							"Portas abaixo de 1024 são as conhecidas. Um sistema interno pode usar porta alta. Memorizar só 80 e 443 não diagnostica o sistema do conselho."
						]
					}
				]
			},
			{
				id: "switch-vlan",
				title: "Switch gerenciável, AP e VLAN",
				minutes: 12,
				edital: "Item 4",
				blocks: [
					{
						kind: "p",
						text: "Switch não gerenciável só liga e aprende MAC. Switch gerenciável, citado no edital, tem interface de administração: VLAN, velocidade da porta, espelhamento para diagnóstico, desligar porta ociosa e, em muitos modelos, PoE para alimentar telefone e ponto de acesso pelo próprio cabo de rede."
					},
					{
						kind: "terms",
						items: [
							{
								t: "Tabela MAC",
								d: "O switch anota em que porta viu cada endereço físico e só replica o quadro para lá. Quadro desconhecido ou broadcast vai para todas as portas daquela VLAN."
							},
							{
								t: "VLAN",
								d: "Rede lógica separada dentro do mesmo switch. A VLAN 10 (estações) não fala com a VLAN 20 (câmeras) sem um roteador ou um switch de camada 3 no meio."
							},
							{
								t: "Porta de acesso",
								d: "Leva uma VLAN só, até o computador ou a impressora. O equipamento nem sabe que VLAN existe."
							},
							{
								t: "Trunk (802.1Q)",
								d: "Leva várias VLANs entre switches, com etiqueta. Trunk mal configurado mistura redes ou derruba todas."
							}
						]
					},
					{
						kind: "p",
						text: "Segmentar reduz o domínio de broadcast e limita o alcance de um equipamento comprometido. Não substitui firewall. VLAN “separada” com um cabo cruzado que alguém fez entre as duas redes volta a ser uma rede só."
					},
					{
						kind: "ul",
						items: [
							"AP corporativo costuma ter SSID de funcionário e SSID de visitante, cada um numa VLAN. Visitante não enxerga a pasta de arquivos. Senha de visitante impressa na recepção é aceitável só nessa rede isolada.",
							"PoE: se o AP não acende, pode ser a porta sem energia, não “AP queimado”. Teste outra porta ou o injetor.",
							"Administração do switch fica em rede de gerência, com senha que não é admin/admin. Interface voltada para a VLAN de usuário é convite.",
							"Loop de cabo entre duas portas do mesmo switch, sem protocolo de proteção (STP) funcionando, derruba a rede inteira em segundos. Desconfie do “cabo que alguém ligou para testar”."
						]
					}
				]
			},
			{
				id: "diagnostico",
				title: "Quando a conexão falha",
				minutes: 14,
				edital: "Item 5",
				blocks: [
					{
						kind: "p",
						text: "Diagnóstico sobe a pilha. Não se troca switch porque um site não abre. A ordem abaixo resolve a maioria dos chamados de “sem internet” de um técnico de primeiro nível."
					},
					{
						kind: "ol",
						items: [
							"O cabo está firme e a porta acende? No Wi-Fi, o adaptador está ligado e associado ao SSID certo?",
							"ipconfig /all (Windows): tem IP, máscara, gateway e DNS? 169.254 quer dizer DHCP ausente. IP de outra faixa quer dizer rede ou VLAN errada.",
							"ping no próprio gateway. Se falhar, o problema é local: cabo, VLAN, switch da sala, firewall pessoal.",
							"ping num IP público conhecido (o DNS público que o órgão autorizar a testar). Se o gateway responde e o IP externo não, a saída está no roteador, no firewall ou no enlace da operadora.",
							"ping num nome (por exemplo o site do órgão). Se o IP externo responde e o nome não, é DNS.",
							"nslookup confirma qual servidor DNS respondeu e o que ele devolveu.",
							"tracert mostra até onde o pacote andou. Útil para separar “morreu no nosso firewall” de “morreu no caminho”.",
							"Recurso compartilhado: o nome \\\\servidor abre? O IP do servidor abre e o nome não? De novo DNS, ou credencial. Erro de senha não é falha de cabo."
						]
					},
					{
						kind: "code",
						text: "ipconfig /all\nping 192.168.10.1\nping 1.1.1.1\nnslookup intranet.crfmg.local\ntracert intranet.crfmg.local"
					},
					{
						kind: "note",
						tone: "prova",
						title: "O que cada teste prova",
						text: "Ping não testa a porta 443. Um servidor pode responder ping e recusar a página, ou bloquear ping e servir a página. Falha de aplicativo com ping bom é filtro, serviço parado ou nome errado — suba um degrau, não troque o cabo de novo."
					},
					{
						kind: "p",
						text: "Proxy institucional muda a história: o navegador sai pelo proxy e o ping, que não usa proxy, falha ou segue outro caminho. Pergunte se só o navegador foi configurado. VPN ligada manda o tráfego para outro lugar: sistema interno pode exigir a VPN, e site público pode piorar com ela. Peça para desconectar e testar de novo quando o sintoma for “só fica lento fora”."
					}
				]
			}
		]
	},
	{
		id: "seguranca",
		group: "especifico",
		title: "Segurança e operação",
		kicker: "Específico do cargo 202",
		icon: "shield",
		summary: "CIA, acesso, incidente, firewall, VPN, backup de verdade e o CPD: rack, energia, temperatura e o que se anota quando o ar-condicionado para.",
		edital: [
			"Confidencialidade, integridade e disponibilidade",
			"Controle de acesso, permissão, MFA e menor privilégio",
			"Malware, ransomware, phishing e atualização",
			"Firewall, VPN e proteção em trânsito e em repouso",
			"Backup completo, incremental e diferencial",
			"Monitoramento, evento e alerta",
			"Rack, cabeamento, energia, temperatura e umidade"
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
						text: "Os três objetivos cabem em qualquer questão de segurança. Confidencialidade: só quem tem legitimidade lê. Integridade: o dado e o sistema não são alterados sem autorização, e dá para perceber se foram. Disponibilidade: o serviço está utilizável quando o órgão precisa. Cifrar o disco e perder a única chave protege a confidencialidade e destrói a disponibilidade."
					},
					{
						kind: "table",
						headers: [
							"Ideia",
							"Pergunta prática",
							"Exemplo no CRF"
						],
						rows: [
							[
								"Confidencialidade",
								"Quem mais viu isso?",
								"Processo ético aberto na tela de quem não é da comissão"
							],
							[
								"Integridade",
								"Alguém alterou sem deixar rastro?",
								"Planilha de frequência editada por cima, sem versão"
							],
							[
								"Disponibilidade",
								"Se queimar hoje, volta quando?",
								"Servidor de arquivos sem backup testado"
							]
						]
					},
					{
						kind: "terms",
						items: [
							{
								t: "Autenticação",
								d: "Provar quem você é. Senha, certificado, biometria."
							},
							{
								t: "Autorização",
								d: "O que esse alguém pode fazer depois de autenticado. São passos diferentes. Entrar no domínio não autoriza o módulo financeiro."
							},
							{
								t: "MFA",
								d: "Dois fatores de naturezas diferentes: algo que se sabe (senha), algo que se tem (celular, token) e algo que se é (biometria). Duas senhas não são MFA."
							},
							{
								t: "Menor privilégio",
								d: "O mínimo de acesso para a tarefa, pelo mínimo de tempo. Administrador permanente na estação de atendimento fere o princípio."
							}
						]
					},
					{
						kind: "ul",
						items: [
							"Conta nominal. Conta compartilhada “recepcao01” não diz quem agiu e não se desliga quando alguém sai do setor.",
							"Desligue o acesso no mesmo dia da saída. Conta órfã é o achado mais comum de auditoria.",
							"Revisão periódica: grupo que a pessoa acumulou em três setores e nunca perdeu.",
							"Senha longa vale mais que troca frenética que empurra o usuário para o papel colado no monitor. A política do órgão é a que se aplica; o técnico não inventa exceção “só desta vez”."
						]
					}
				]
			},
			{
				id: "incidente",
				title: "Malware, phishing e o primeiro atendimento",
				minutes: 14,
				edital: "Item 3",
				blocks: [
					{
						kind: "table",
						headers: [
							"Nome",
							"Comportamento",
							"Primeiro cuidado"
						],
						rows: [
							[
								"Vírus",
								"Gruda num arquivo e depende de alguém executar",
								"Não abrir o anexo de novo “para confirmar”"
							],
							[
								"Worm",
								"Espalha sozinho pela rede",
								"Isolar a máquina da rede"
							],
							[
								"Trojan",
								"Entra disfarçado de programa útil",
								"Fonte do instalador"
							],
							[
								"Ransomware",
								"Cifra arquivos e pede resgate",
								"Desligar da rede na hora; não pagar por conta própria"
							],
							[
								"Spyware",
								"Observa e envia hábito ou senha",
								"Trocar senha a partir de outra máquina"
							],
							[
								"Rootkit",
								"Esconde-se no sistema, às vezes abaixo do antivírus",
								"Pode exigir reinstalar a partir de imagem limpa"
							]
						]
					},
					{
						kind: "p",
						text: "Phishing é a mensagem que imita o órgão, o banco ou a gerência para roubar senha ou induzir um pagamento. Spear phishing é a versão mirando uma pessoa, com dado verdadeiro no meio. Vishing é o mesmo por telefone. O texto pode estar certo em português. O erro está no endereço do link, na pressa e no pedido de exceção ao procedimento."
					},
					{
						kind: "ol",
						items: [
							"Isolar: tire o cabo ou desligue o Wi-Fi. Não desligue a energia às cegas se a gerência ou o procedimento pedirem para preservar evidência — mas, em ransomware ativo cifrando arquivo de rede, cortar a rede é prioridade.",
							"Não se autentica em outros sistemas a partir da máquina suspeita.",
							"Avisa a gerência de TI no canal definido, não num grupo aberto com print de senha.",
							"Registra hora, o que foi clicado, o que se desconectou e quem foi avisado.",
							"Estação se recupera de imagem ou de reinstalação, com atualização em dia, não “porque o antivírus disse que removeu” e pronto, se o caso foi ransomware.",
							"Senhas que passaram por aquela máquina são redefinidas."
						]
					},
					{
						kind: "note",
						tone: "cuidado",
						title: "Resgate",
						text: "Pagar não garante a chave, financia o crime e pode ter consequência legal. A decisão não é do técnico sozinho. Backup íntegro e separado da rede é o que devolve o órgão ao trabalho."
					},
					{
						kind: "p",
						text: "Prevenção que o cargo executa: atualizar sistema e suíte, antivírus ou EDR ligado, usuário sem administrador local, macro desabilitada por padrão, e orientação curta — o edital pede orientar o usuário. Uma frase concreta vale mais que cartilha: “o CRF não pede senha por telefone nem por e-mail”."
					}
				]
			},
			{
				id: "firewall-vpn",
				title: "Firewall, VPN e cifra",
				minutes: 12,
				edital: "Item 4",
				blocks: [
					{
						kind: "p",
						text: "Firewall filtra tráfego segundo regras. A regra saudável é negar o que não foi permitido. Ordem importa: a primeira regra que casa decide, nos filtros clássicos. Uma liberação larga no topo anula as negações de baixo. O edital fala em regras básicas conforme orientação da gerência: o técnico aplica e documenta a regra pedida; não abre “qualquer” para testar e esquece."
					},
					{
						kind: "ul",
						items: [
							"Firewall de borda protege a rede do órgão. Firewall da estação protege aquele Windows. Os dois podem bloquear um chamado de “o sistema não abre” sem que o servidor esteja fora.",
							"Liberar porta não é liberar aplicação. Abrir 3389 (área de trabalho remota) para a Internet inteira é incidente esperando acontecer.",
							"Registro da regra: quem pediu, o quê, de qual origem para qual destino, por quanto tempo. Regra temporária tem data para morrer."
						]
					},
					{
						kind: "p",
						text: "VPN cria um túnel cifrado entre o equipamento remoto e a rede do órgão, ou entre duas sedes. O usuário passa a “estar dentro” para o que a VPN encaminhar. VPN não substitui senha boa nem antivírus: ela protege o caminho. Split tunnel manda só o tráfego interno pelo túnel; full tunnel manda tudo. Se o sistema interno não abre, confira se a VPN subiu e se aquele destino está no túnel."
					},
					{
						kind: "table",
						headers: [
							"Estado do dado",
							"O que protege",
							"Exemplo"
						],
						rows: [[
							"Em trânsito",
							"TLS (HTTPS, IMAPS) e VPN",
							"Consulta ao sistema fora da sede"
						], [
							"Em repouso",
							"BitLocker, cifra de backup, disco cifrado de servidor",
							"Notebook furtado na plenária externa"
						]]
					},
					{
						kind: "p",
						text: "Cifrar não dispensa controle de acesso. Arquivo cifrado que todo mundo abre com a mesma senha colada no chamado está protegido só no papel."
					}
				]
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
						headers: [
							"Tipo",
							"O que copia",
							"Restauração",
							"Uso típico"
						],
						rows: [
							[
								"Completo",
								"Tudo o que está marcado",
								"Só ele",
								"Base da semana; demora e ocupa espaço"
							],
							[
								"Incremental",
								"O que mudou desde o último backup, completo ou incremental",
								"Completo + cada incremental, na ordem",
								"Janela curta no meio da semana"
							],
							[
								"Diferencial",
								"O que mudou desde o último completo",
								"Completo + o último diferencial",
								"Meio-termo de tempo e de espaço"
							]
						]
					},
					{
						kind: "code",
						text: "Domingo: completo.\nSegunda a quinta: incremental.\nNa sexta o disco morre.\nRestaura-se o completo de domingo e, em ordem, os incrementais de segunda, terça, quarta e quinta.\nSe o meio da semana fosse diferencial, bastariam o domingo e o diferencial de quinta."
					},
					{
						kind: "ul",
						items: [
							"Backup no mesmo disco dos dados não é backup. Ransomware que vê a letra da unidade vê a cópia.",
							"Regra 3-2-1, útil mesmo sem estar no edital com esse nome: 3 cópias, 2 mídias diferentes, 1 fora do local. A cópia de fora resolve incêndio e sequestro da sala.",
							"Integridade: conferir log, checksum quando a ferramenta oferecer, e restaurar um arquivo de teste em periodicidade definida. Backup que nunca foi restaurado é hipótese, não cópia.",
							"Mídia se etiqueta: sistema, data, tipo (completo/incremental), responsável e prazo de retenção. Mídia sem etiqueta é mídia perdida.",
							"Retenção não é “guardar para sempre” nem “apagar amanhã”. Segue a tabela do órgão, porque processo e dado funcional têm prazo legal.",
							"Antes de manutenção corretiva em disco, confirme que há cópia. O edital cita expressamente cópia, verificação de integridade e controle de mídia."
						]
					},
					{
						kind: "note",
						tone: "prova",
						title: "Incremental versus diferencial",
						text: "A pegadinha troca a referência. Incremental olha o último backup de qualquer tipo. Diferencial olha só o último completo. Por isso o diferencial cresce ao longo da semana e o incremental tende a ser menor a cada dia. Na restauração, o incremental exige a cadeia inteira; um elo corrompido quebra os seguintes."
					}
				]
			},
			{
				id: "cpd",
				title: "Monitorar, registrar e cuidar do CPD",
				minutes: 14,
				edital: "Itens 6 e 7",
				blocks: [
					{
						kind: "p",
						text: "Monitorar, no nível deste cargo, é olhar o que a ferramenta e os sentidos mostram e registrar o desvio: serviço parado, disco enchendo, link da operadora instável, nobreak em bateria, sala quente. Alerta sem registro e sem dono é barulho. Registro sem ação também é. O chamado ou o livro de ocorrência fecha o ciclo."
					},
					{
						kind: "ul",
						items: [
							"Evento do Windows (Sistema, Aplicativo, Segurança) explica serviço que não sobe e tentativa de logon. Anote o código e a hora, não só “deu erro”.",
							"Painel de nobreak e de ar-condicionado faz parte da ronda. Alarme silenciado sem conserto é a próxima parada.",
							"Capacidade: disco de servidor acima de 85–90% pede ação antes do apagão. Isso é acompanhamento, não alarmismo."
						]
					},
					{
						kind: "h",
						text: "Sala técnica"
					},
					{
						kind: "ul",
						items: [
							"Rack organizado: equipamento identificado, cabo com folga e com etiqueta nas duas pontas, fluxo de ar na frente e saída atrás. Cabo cruzando a ventoinha é defeito, não detalhe.",
							"Energia: circuito próprio, nobreak dimensionado para desligar com segurança, não para “aguentar o dia”. Tomada de corredor com béquer de café não alimenta switch de núcleo.",
							"Aterramento existe para o surto ir embora. Adaptador que derruba o terceiro pino anula isso.",
							"Temperatura e umidade se medem e se anotam. Faixa usual de referência para sala de TI fica em torno de 18 °C a 27 °C, com umidade relativa por volta de 40% a 60%. Calor constante mata disco e fonte; umidade muito baixa aumenta estática; muito alta condensa. O número oficial é o que a gerência e o fabricante do equipamento adotarem — o dever do cargo é perceber o desvio e registrar.",
							"Acesso físico: porta fechada, lista de quem entra, visitante acompanhado. Segurança lógica não compensa sala aberta.",
							"Nada de papelão, combustível e estoque de toner fechando a saída de ar. Incêndio de CPD começa em coisa que “ficou ali só hoje”."
						]
					},
					{
						kind: "p",
						text: "Organizar o CPD, previsto no edital, inclui a disposição: o que é produção não se mistura com equipamento aguardando baixa. Bancada de manutenção não compartilha a tomada do storage. Quando o ar-condicionado falha fora do expediente, o procedimento escrito diz a quem ligar. Se não houver procedimento, o registro do técnico é o começo dele — e a gerência precisa ver o registro."
					}
				]
			}
		]
	},
	gestao
];
var banco = questoes;
function getMateria(id) {
	return materias.find((item) => item.id === id);
}
function getAula(materiaId, aulaId) {
	const materia = getMateria(materiaId);
	if (!materia) return void 0;
	const index = materia.lessons.findIndex((item) => item.id === aulaId);
	if (index < 0) return void 0;
	return {
		materia,
		aula: materia.lessons[index],
		index
	};
}
function allLessons() {
	return materias.flatMap((materia) => materia.lessons.map((aula) => ({
		materia,
		aula
	})));
}
function questionsBySubject(subjectId) {
	return banco.filter((item) => item.subjectId === subjectId);
}
var plano = [
	{
		id: "s1",
		semana: "Semana 1",
		foco: "Estação e chamado",
		itens: [
			"Componentes, preventiva e diagnóstico",
			"Windows 10/11 de suporte",
			"Registro de chamado e patrimônio"
		]
	},
	{
		id: "s2",
		semana: "Semana 2",
		foco: "Rede e diretório",
		itens: [
			"IPv4, DNS, DHCP e protocolos",
			"Switch, VLAN e diagnóstico",
			"Active Directory, grupos e permissões"
		]
	},
	{
		id: "s3",
		semana: "Semana 3",
		foco: "Segurança e sala técnica",
		itens: [
			"CIA, MFA e phishing",
			"Backup completo, incremental e diferencial",
			"Firewall, VPN e rotina de CPD"
		]
	},
	{
		id: "s4",
		semana: "Semana 4",
		foco: "Serviço, dado e norma",
		itens: [
			"Nuvem, SQL e central de serviços",
			"Improbidade, LAI, anticorrupção e processo",
			"Resolução CFF 724/2022"
		]
	},
	{
		id: "s5",
		semana: "Semana 5",
		foco: "Base comum",
		itens: [
			"Interpretação, crase e redação oficial",
			"Raciocínio: conectivos, conjuntos e contagem",
			"Noções de informática e suítes"
		]
	},
	{
		id: "s6",
		semana: "Semana 6",
		foco: "Fechamento",
		itens: [
			"Simulado comentado e revisão dos erros",
			"Discursiva com tema de atualidade",
			"Releitura das pegadinhas marcadas"
		]
	}
];
var atividades = [
	{
		titulo: "Helpdesk",
		texto: "Registrar, analisar e resolver chamado de hardware, software e rede, e orientar o usuário."
	},
	{
		titulo: "Estação e periférico",
		texto: "Instalar e atualizar sistema e software; manutenção preventiva e corretiva; troca de HD, memória, placa."
	},
	{
		titulo: "Rede",
		texto: "Switch gerenciável, ponto de acesso, falha de conexão, regras básicas de firewall e apoio a bloqueio ou liberação de acesso."
	},
	{
		titulo: "Identidade",
		texto: "Conta, grupo e permissão no Active Directory, e-mail, impressora e primeiro acesso."
	},
	{
		titulo: "Continuidade",
		texto: "Backup, integridade da cópia, controle de mídia e acompanhamento de serviço em servidor quando solicitado."
	},
	{
		titulo: "CPD e evento",
		texto: "Rack, cabeamento, energia, temperatura e umidade; montagem de sala e videoconferência, inclusive fora da sede."
	},
	{
		titulo: "Sistemas do CRF",
		texto: "Apoio aos ambientes de desenvolvimento, teste, homologação e produção, e suporte aos sistemas da gerência."
	},
	{
		titulo: "Administração",
		texto: "Inventário, suprimento, acionamento de fornecedor, relatório operacional e registro do que foi feito."
	}
];
function fold(value) {
	return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}
function searchContent(query) {
	const needle = fold(query.trim());
	if (needle.length < 2) return [];
	const results = [];
	for (const materia of materias) for (const aula of materia.lessons) {
		if (!fold([
			aula.title,
			aula.edital,
			...aula.blocks.map((block) => JSON.stringify(block))
		].join(" ")).includes(needle)) continue;
		results.push({
			kind: "aula",
			materiaId: materia.id,
			aulaId: aula.id,
			title: aula.title,
			kicker: materia.title
		});
	}
	for (const question of banco) {
		const materia = getMateria(question.subjectId);
		if (!fold(`${question.stem} ${question.explain}`).includes(needle)) continue;
		results.push({
			kind: "questao",
			id: question.id,
			title: question.stem,
			kicker: materia ? `Questão · ${materia.title}` : "Questão"
		});
	}
	return results.slice(0, 12);
}
var useProgress = create()(persist((set, get) => ({
	read: [],
	answers: {},
	plan: [],
	drafts: {},
	last: void 0,
	markRead: (id) => set({ read: get().read.includes(id) ? get().read : [...get().read, id] }),
	unmarkRead: (id) => set({ read: get().read.filter((item) => item !== id) }),
	answer: (id, choice, correct) => set({ answers: {
		...get().answers,
		[id]: {
			choice,
			correct
		}
	} }),
	clearAnswer: (id) => {
		const next = { ...get().answers };
		delete next[id];
		set({ answers: next });
	},
	togglePlan: (id) => {
		const plan = get().plan;
		set({ plan: plan.includes(id) ? plan.filter((item) => item !== id) : [...plan, id] });
	},
	setDraft: (id, text) => set({ drafts: {
		...get().drafts,
		[id]: text
	} }),
	setLast: (materia, aula) => set({ last: {
		materia,
		aula
	} }),
	reset: () => set({
		read: [],
		answers: {},
		plan: [],
		drafts: {},
		last: void 0
	})
}), {
	name: "apostila-202-v1",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true
}));
function lessonKey(materia, aula) {
	return `${materia}/${aula}`;
}
var principal = [
	{
		href: "/",
		label: "Início"
	},
	{
		href: "/plano",
		label: "Plano"
	},
	{
		href: "/questoes",
		label: "Questões"
	},
	{
		href: "/simulado",
		label: "Simulado"
	},
	{
		href: "/discursiva",
		label: "Discursiva"
	}
];
function isCurrent(pathname, href) {
	if (href === "/") return pathname === "/";
	return pathname === href || pathname.startsWith(`${href}/`);
}
function Shell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchOn, setSearchOn] = (0, import_react.useState)(false);
	const read = useProgress((state) => state.read);
	const total = allLessons().length;
	const done = read.length;
	(0, import_react.useEffect)(() => {
		useProgress.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		setMenu(false);
		setSearchOn(false);
	}, [pathname]);
	const results = (0, import_react.useMemo)(() => searchOn ? searchContent(query) : [], [query, searchOn]);
	const nav = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Caderno"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2",
				children: principal.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.href,
					className: cn("block px-3 py-2 text-base", isCurrent(pathname, item.href) ? "bg-primary-soft font-semibold text-primary" : "text-ink"),
					children: item.label
				}) }, item.href))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Básicos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2",
				children: materias.filter((item) => item.group === "basico").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/materia/$id",
					params: { id: item.id },
					className: cn("block px-3 py-2", pathname.includes(`/materia/${item.id}`) || pathname.includes(`/aula/${item.id}`) ? "bg-primary-soft font-semibold text-primary" : "text-ink"),
					children: item.title
				}) }, item.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Específicos"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2",
				children: materias.filter((item) => item.group === "especifico").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/materia/$id",
					params: { id: item.id },
					className: cn("block px-3 py-2", pathname.includes(`/materia/${item.id}`) || pathname.includes(`/aula/${item.id}`) ? "bg-primary-soft font-semibold text-primary" : "text-ink"),
					children: item.title
				}) }, item.id))
			})] })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center border border-line bg-card lg:hidden",
							onClick: () => setMenu(true),
							"aria-label": "Abrir índice",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "min-w-0 leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-serif text-lg font-semibold tracking-tight",
								children: "Apostila 202"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-xs text-muted",
								children: "Técnico em Informática · CRF-MG"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center border border-line bg-card",
								onClick: () => setSearchOn(true),
								"aria-label": "Buscar na apostila",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "hidden text-right sm:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs tracking-wide text-muted uppercase",
									children: "Lidas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold tabular-nums text-primary",
									children: [
										done,
										"/",
										total
									]
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl lg:grid-cols-[16rem_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "sticky top-[4.25rem] hidden h-[calc(100vh-4.25rem)] overflow-y-auto border-r border-line py-6 pr-3 lg:block",
					children: nav
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 px-4 py-6 pb-24 sm:px-6 lg:pb-10",
					children
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card lg:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: cn("flex flex-col items-center gap-1 py-2 text-xs", pathname === "/" && "text-primary"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-5" }), "Início"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex flex-col items-center gap-1 py-2 text-xs",
						onClick: () => setMenu(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }), "Índice"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/questoes",
						search: {
							materia: "todas",
							q: ""
						},
						className: cn("flex flex-col items-center gap-1 py-2 text-xs", pathname.startsWith("/questoes") && "text-primary"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "size-5" }), "Questões"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/simulado",
						className: cn("flex flex-col items-center gap-1 py-2 text-xs", pathname.startsWith("/simulado") && "text-primary"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "size-5" }), "Simulado"]
					})
				]
			}),
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-ink/40",
					"aria-label": "Fechar índice",
					onClick: () => setMenu(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 left-0 w-[min(20rem,88vw)] overflow-y-auto bg-paper p-4 shadow-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-xl font-semibold",
							children: "Índice"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center",
							onClick: () => setMenu(false),
							"aria-label": "Fechar",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}), nav]
				})]
			}) : null,
			searchOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-ink/40",
					"aria-label": "Fechar busca",
					onClick: () => setSearchOn(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto mt-16 w-[min(40rem,calc(100%-2rem))] border border-line bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold tracking-wide text-muted uppercase",
							htmlFor: "busca",
							children: "Buscar aula ou questão"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "busca",
							autoFocus: true,
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "crase, VLAN, backup, CFF 724…",
							className: "mt-2 w-full border border-line bg-paper px-3 py-3 text-ink outline-none focus:border-primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 max-h-[50vh] overflow-y-auto",
							children: [query.trim().length >= 2 && results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "px-1 py-3 text-muted",
								children: "Nada com esse termo."
							}) : null, results.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item.kind === "aula" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/aula/$materiaId/$aulaId",
								params: {
									materiaId: item.materiaId,
									aulaId: item.aulaId
								},
								className: "block border-t border-line px-1 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tracking-wide text-primary uppercase",
									children: item.kicker
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-pretty",
									children: item.title
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/questoes",
								search: {
									materia: "todas",
									q: item.id
								},
								className: "block border-t border-line px-1 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tracking-wide text-primary uppercase",
									children: item.kicker
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-pretty",
									children: item.title
								})]
							}) }, item.kind === "aula" ? `${item.materiaId}-${item.aulaId}` : item.id))]
						})
					]
				})]
			}) : null
		]
	});
}
//#endregion
export { cn as a, lessonKey as c, questionsBySubject as d, useProgress as f, banco as i, materias as l, allLessons as n, getAula as o, atividades as r, getMateria as s, Shell as t, plano as u };
