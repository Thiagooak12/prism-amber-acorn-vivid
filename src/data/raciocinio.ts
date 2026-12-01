import type { Subject } from "./types";

export const raciocinio: Subject = {
  id: "raciocinio",
  group: "basico",
  title: "Raciocínio Lógico",
  kicker: "Conhecimentos básicos",
  icon: "brain",
  summary:
    "Proposições, equivalências, conjuntos, contagem e os problemas de padrão. Aqui se treina método: traduzir o português para uma estrutura e testar caso.",
  edital: [
    "Estruturas lógicas",
    "Analogias, inferências, deduções e conclusões",
    "Lógica proposicional: tabelas, equivalências, De Morgan, diagramas",
    "Lógica de primeira ordem",
    "Contagem e probabilidade",
    "Conjuntos",
    "Problemas aritméticos, geométricos e matriciais",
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
          text: "Proposição é uma frase que pode ser verdadeira ou falsa, sem as duas coisas ao mesmo tempo. Ordem, pedido, pergunta e frase vaga (“que computador bom!”) não são proposições.",
        },
        {
          kind: "ul",
          items: [
            "**Dedução** sai do geral para o caso. Se toda senha expirada é bloqueada e a senha de Ana expirou, a senha de Ana é bloqueada.",
            "**Indução** sai de casos para uma generalização. Ver três impressoras com atolamento não prova que toda impressora atola. Em prova, indução não garante a conclusão.",
            "**Analogia** transporta semelhança. “Este switch é da mesma marca, logo falha igual” não é válido sem a mesma causa.",
            "Argumento válido: se as premissas forem verdadeiras, a conclusão não pode ser falsa. Verdade do mundo real é outro assunto. Dá para um argumento ser válido com premissa falsa.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Conclusão que não fecha",
          text: "“Alguns técnicos são plantonistas. Alguns plantonistas dirigem.” Não se conclui que algum técnico dirige. “Alguns” não atravessa a cadeia. Desenhe.",
        },
      ],
    },
    {
      id: "proposicoes",
      title: "Proposições, tabela e De Morgan",
      minutes: 20,
      edital: "Item 3",
      blocks: [
        {
          kind: "p",
          text: "Proposição simples não tem conectivo: “O link caiu” (P). Composta junta proposições: e, ou, se… então, se e somente se, não.",
        },
        {
          kind: "table",
          caption: "Conectivos — decore o caso em que cada um falha",
          headers: ["Fórmula", "Nome", "É falsa quando"],
          rows: [
            ["¬P", "Negação", "P é verdadeira"],
            ["P ∧ Q", "Conjunção (e)", "Pelo menos uma é falsa"],
            ["P ∨ Q", "Disjunção (ou inclusivo)", "As duas são falsas"],
            ["P → Q", "Condicional", "P verdadeira e Q falsa (só esse caso)"],
            ["P ↔ Q", "Bicondicional", "Uma verdadeira e a outra falsa"],
          ],
        },
        {
          kind: "p",
          text: "O “ou” de prova é inclusivo, salvo se o texto disser “ou… ou…” exclusivo. “O técnico troca o cabo ou reinicia o switch” aceita as duas ações. O exclusivo seria “ou troca o cabo, ou reinicia, mas não ambos”.",
        },
        { kind: "h", text: "Condicional, a campeã de erro" },
        {
          kind: "p",
          text: "“Se o certificado vence, então o site avisa” (P → Q). Só é mentira se o certificado vence e o site não avisa. Se o certificado não vence, a frase inteira é verdadeira, qualquer que seja o aviso. Causação do mundo real não entra: a tabela não pergunta “faz sentido”, pergunta o par de valores.",
        },
        {
          kind: "ul",
          items: [
            "**Recíproca:** Q → P. Não é equivalente.",
            "**Contrária (inversa):** ¬P → ¬Q. Não é equivalente.",
            "**Contrapositiva:** ¬Q → ¬P. É equivalente. “Se o site não avisa, então o certificado não venceu.”",
            "Equivalência útil: P → Q é o mesmo que ¬P ∨ Q, e o mesmo que ¬(P ∧ ¬Q).",
          ],
        },
        { kind: "h", text: "Leis de De Morgan" },
        {
          kind: "ul",
          items: [
            "Negar “P e Q” é “não P ou não Q”: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.",
            "Negar “P ou Q” é “não P e não Q”: ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.",
            "A negação de “todo” é “algum… não” (existe um contraexemplo). A negação de “algum” é “nenhum”.",
            "Negar “Se P então Q” não é “Se P então não Q”. É “P e não Q”.",
          ],
        },
        {
          kind: "code",
          text: "Frase: “Se há queda de energia, então o nobreak assume.”\nNegação correta: “Há queda de energia e o nobreak não assume.”\nNegação errada, comum na alternativa: “Se há queda, o nobreak não assume.”",
        },
        { kind: "h", text: "Tabela sem medo" },
        {
          kind: "p",
          text: "Duas proposições geram 4 linhas (VV, VF, FV, FF). Três geram 8. Monte a coluna de cada pedaço antes da fórmula inteira. Tautologia é sempre verdadeira (P ∨ ¬P). Contradição é sempre falsa (P ∧ ¬P). Contingência depende da linha.",
        },
        { kind: "h", text: "Diagramas" },
        {
          kind: "p",
          text: "“Todo A é B”: o círculo A fica dentro de B. “Nenhum A é B”: círculos separados. “Algum A é B”: interseção obrigatória. “Algum A não é B”: um pedaço de A fora de B. Não desenhe inclusão que o texto não disse. “Todo técnico do plantão é do quadro” não coloca todo o quadro dentro do plantão.",
        },
      ],
    },
    {
      id: "primeira-ordem",
      title: "Quantificadores",
      minutes: 12,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Lógica de primeira ordem acrescenta “para todo” (∀) e “existe” (∃), e predicados: Técnico(x), Plantonista(x).",
        },
        {
          kind: "ul",
          items: [
            "“Todo chamado crítico é atendido no dia” : ∀x (Crítico(x) → AtendidoNoDia(x)).",
            "“Algum chamado crítico não foi atendido no dia” é a negação: ∃x (Crítico(x) ∧ ¬AtendidoNoDia(x)).",
            "A ordem muda o sentido. “Para todo usuário existe uma senha” (cada um tem a sua) não é “existe uma senha para todo usuário” (uma senha só, compartilhada).",
            "“Nenhum” é “não existe” ou “para todo, não”. “Nenhum visitante entra no CPD” ≡ não existe visitante que entre ≡ todo visitante não entra.",
          ],
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Negação de quantificador",
          text: "¬∀x P(x) equivale a ∃x ¬P(x). ¬∃x P(x) equivale a ∀x ¬P(x). Troque o quantificador e negue o miolo. Esquecer de negar o miolo é o erro de metade das questões.",
        },
      ],
    },
    {
      id: "conjuntos-contagem",
      title: "Conjuntos, contagem e probabilidade",
      minutes: 18,
      edital: "Itens 5 e 6",
      blocks: [
        { kind: "h", text: "Conjuntos" },
        {
          kind: "ul",
          items: [
            "União (A ∪ B): está em A ou em B ou nos dois. Interseção (A ∩ B): está nos dois. Diferença A − B: está em A e não em B.",
            "Inclusão-exclusão para dois conjuntos: |A ∪ B| = |A| + |B| − |A ∩ B|. O que está nos dois foi somado duas vezes e precisa sair uma.",
            "Três conjuntos: soma os três, subtrai as interseções duas a duas, soma de volta a interseção dos três.",
            "Complementar: o que está no universo e fora do conjunto. “Não é hardware” depende de o universo ser “todos os chamados”.",
          ],
        },
        {
          kind: "code",
          text: "Numa semana: 30 chamados de rede, 18 de impressora, 8 dos dois.\nSó rede: 30 − 8 = 22. Só impressora: 18 − 8 = 10.\nUnião: 30 + 18 − 8 = 40 chamados distintos.",
        },
        { kind: "h", text: "Contagem" },
        {
          kind: "ul",
          items: [
            "**Princípio multiplicativo:** etapas independentes se multiplicam. Senha de 2 letras distintas e 1 dígito: 26 × 25 × 10.",
            "**Aditivo:** casos que não acontecem juntos se somam. Ir de carro ou de ônibus, sem fazer os dois.",
            "**Arranjo:** a ordem importa. Eleger presidente e secretário entre 5 pessoas: A(5,2) = 5 × 4 = 20.",
            "**Combinação:** a ordem não importa. Escolher 2 técnicos entre 5 para um plantão conjunto: C(5,2) = 10. Fórmula: C(n,k) = n! / (k! (n−k)!).",
            "Permutação simples de n objetos distintos: n!. Com repetição: n! / (repetidos!).",
          ],
        },
        { kind: "h", text: "Probabilidade" },
        {
          kind: "p",
          text: "Se os casos são igualmente possíveis, P = favoráveis / possíveis. Probabilidade fica entre 0 e 1. A do evento complementar é 1 − P. Eventos independentes (um não muda o outro): multiplica. “Ou” de eventos que não se sobrepõem: soma.",
        },
        {
          kind: "code",
          text: "Uma gaveta tem 4 cabos bons e 2 ruins. Tira-se um ao acaso.\nP(ruim) = 2/6 = 1/3. P(bom) = 4/6 = 2/3.\nSem repor, tira-se um segundo cabo, dado que o primeiro foi ruim:\nrestam 4 bons e 1 ruim, em 5. P = 4/5 de o segundo ser bom.",
        },
        {
          kind: "note",
          tone: "prova",
          title: "Com reposição ou sem",
          text: "A questão quase sempre esconde isso numa palavra. “Devolve à gaveta” é com reposição: o total não muda. “Entrega ao usuário” é sem reposição.",
        },
      ],
    },
    {
      id: "padroes",
      title: "Problemas aritméticos, figuras e matrizes",
      minutes: 14,
      edital: "Item 7",
      blocks: [
        {
          kind: "p",
          text: "Esse item é o “quebra-cabeça” da prova: sequência, regra de três, proporção, área simples e grade de números. Não existe fórmula única. Existe teste de hipótese em ordem fixa.",
        },
        { kind: "h", text: "Ordem para sequência numérica" },
        {
          kind: "ol",
          items: [
            "Veja a diferença entre vizinhos. Se for constante, é PA. 4, 7, 10, 13… soma 3.",
            "Se a diferença da diferença for constante, o passo cresce: 2, 3, 5, 8, 12 (soma-se +1, +2, +3, +4).",
            "Veja a razão. Se cada termo é o anterior vezes um número fixo, é PG. 3, 6, 12, 24.",
            "Teste dois padrões intercalados: ímpares numa regra, pares noutra. 1, 10, 2, 20, 3, 30…",
            "Teste o próprio termo: quadrados (1, 4, 9, 16), cubos, primos, ou “soma dos dois anteriores” (Fibonacci).",
          ],
        },
        { kind: "h", text: "Grade (matriz de números)" },
        {
          kind: "p",
          text: "Olhe linha, depois coluna, depois as duas diagonais. A regra pode ser soma constante, produto, ou “o terceiro é a soma dos dois primeiros”. Numa matriz 3×3, ache a linha completa, descubra a operação e aplique na linha com buraco. Se a linha não fechar, tente a coluna.",
        },
        {
          kind: "code",
          text: "2  3  5\n4  5  9\n6  8  ?\nCada linha: terceiro = soma dos dois primeiros.\n? = 6 + 8 = 14. Confira: 2+3=5 e 4+5=9.",
        },
        { kind: "h", text: "Geometria de prova objetiva" },
        {
          kind: "ul",
          items: [
            "Soma dos ângulos internos do triângulo: 180°. Quadrilátero: 360°.",
            "Retângulo: área = base × altura. Triângulo: (base × altura) / 2. Circunferência: 2πr. Círculo: πr².",
            "Pitágoras no triângulo retângulo: a² = b² + c², com a na hipotenusa.",
            "Escala de planta: se 1 cm no desenho vale 2 m no real, área não escala igual à medida linear. Lado ×2 vira área ×4. A prova adora essa troca.",
            "Regra de três simples: grandezas diretamente proporcionais cruzam em linha. Inversamente proporcionais (mais gente, menos tempo): o produto se conserva, não a cruz clássica sem inverter.",
          ],
        },
        {
          kind: "code",
          text: "4 técnicos instalam 12 pontos em 6 horas, no mesmo ritmo.\nQuanto tempo levam 6 técnicos para 12 pontos?\nMais gente, menos tempo: inversas.\n4 × 6 = 6 × t  →  t = 24/6 = 4 horas.\n(A quantidade de pontos não mudou, então não entra.)",
        },
      ],
    },
  ],
};
