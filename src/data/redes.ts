import type { Subject } from "./types";

export const redes: Subject = {
  id: "redes",
  group: "especifico",
  title: "Redes de computadores",
  kicker: "Específico do cargo 202",
  icon: "network",
  summary:
    "Do cabo ao nome: endereçamento, protocolos do edital, switch, VLAN e a sequência de teste quando “a internet caiu”.",
  edital: [
    "LAN, Internet, intranet, topologias, cabeamento e rede sem fio",
    "TCP/IP, IPv4, noções de IPv6, máscara, gateway, DNS e DHCP",
    "TCP, UDP, HTTP, HTTPS, SMTP e IMAP",
    "Switches, pontos de acesso, VLAN e segmentação",
    "Diagnóstico de conectividade, nome e recurso compartilhado",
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
          text: "Rede local (LAN) cobre o prédio ou o campus com administração própria. Internet é a rede pública mundial. Intranet é a rede do órgão com serviços internos, muitas vezes nos mesmos protocolos (HTTP, DNS), sem estar aberta ao mundo. O usuário diz “caiu a internet” quando caiu só o sistema interno. Separe as duas coisas no chamado.",
        },
        {
          kind: "table",
          headers: ["Topologia", "Ideia", "Onde se vê hoje"],
          rows: [
            ["Estrela", "Tudo num ponto central", "Switch no rack; é o padrão do cabeamento atual"],
            ["Barramento", "Um meio compartilhado", "Rede antiga coaxial; a prova ainda cita"],
            ["Anel", "Cada nó liga ao próximo em círculo", "Legado; token ring em questão antiga"],
            ["Malha", "Vários caminhos", "Núcleo da rede e malha sem fio, quando há redundância"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Cabeamento estruturado separa área de trabalho, horizontal, sala de telecomunicações e backbone. O patch cord é o rabicho; o cabo permanente fica na parede e no espelho. Não se puxa o permanente para “ganhar um metro”.",
            "Par trançado categoria 5e aguenta a rede gigabit usual do escritório; categoria 6 dá mais margem. O limite prático do lance de cobre é cerca de 100 metros, incluindo os rabichos. Além disso, pense em fibra ou em outro armário.",
            "T568A e T568B são as duas ordens de crimpagem dos 8 fios. Os dois lados no mesmo padrão fazem cabo direto. Padrões diferentes fazem cruzado. Equipamento atual com Auto-MDIX quase sempre aceita os dois. O erro comum é folga no conector, não o “tipo errado”.",
            "Fibra monomodo vai longe (enlace entre prédios e operadora). Multimodo cobre distância curta de alta taxa dentro do campus. Não se olha a ponta da fibra acesa: o laser machuca a retina. Não se dobra a fibra no raio de um clipe.",
          ],
        },
        { kind: "h", text: "Sem fio" },
        {
          kind: "ul",
          items: [
            "SSID é o nome da rede. Esconder o SSID não é segurança: o quadro ainda anuncia a rede para quem escuta.",
            "WPA2 ainda aparece; WPA3 é o mais forte dos dois. WEP está aposentado e reprova quem o indicar. Senha compartilhada num cartaz da recepção anula o algoritmo.",
            "2,4 GHz atravessa parede e congestiona. Os canais que não se sobrepõem nesse banda, na prática de escritório, são 1, 6 e 11. 5 GHz é mais limpo e tem alcance menor. 6 GHz existe nos padrões novos e nos equipamentos novos.",
            "Ponto de acesso (AP) só oferece Wi-Fi à rede cabeada. Roteador encaminha entre redes. Vários APs com o mesmo SSID e canais planejados formam a cobertura do prédio. Potência no máximo em todos os APs faz eles brigarem, não melhora o sinal.",
          ],
        },
      ],
    },
    {
      id: "endereco",
      title: "IPv4, máscara, gateway, DNS, DHCP e IPv6",
      minutes: 18,
      edital: "Item 2",
      blocks: [
        {
          kind: "p",
          text: "O modelo TCP/IP usado na prova tem quatro camadas: acesso à rede (ou enlace), internet, transporte e aplicação. O IP mora na camada internet. O endereço identifica o host naquela rede; a máscara diz que pedaço do endereço é rede e que pedaço é host.",
        },
        {
          kind: "table",
          caption: "Máscaras que cabem de cabeça",
          headers: ["CIDR", "Máscara", "Hosts úteis numa rede simples"],
          rows: [
            ["/24", "255.255.255.0", "254"],
            ["/25", "255.255.255.128", "126"],
            ["/26", "255.255.255.192", "62"],
            ["/16", "255.255.0.0", "65.534"],
          ],
        },
        {
          kind: "p",
          text: "No /24, 192.168.10.0 é o endereço da rede e 192.168.10.255 é o broadcast. Os dois não se atribuem a equipamento. O gateway é um IP de dentro dessa rede, quase sempre o roteador (192.168.10.1). Gateway “de outro bloco” não encaminha ninguém.",
        },
        {
          kind: "ul",
          items: [
            "Faixas privadas, que não saem direto para a Internet: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. O órgão inteiro pode usar 10.x por dentro.",
            "127.0.0.1 é loopback: fala consigo mesmo. Ping nele testa a pilha, não o cabo.",
            "169.254.0.0/16 é o APIPA: a estação não achou DHCP e inventou um endereço. Sintoma clássico de “rede local pela metade”, sem saída.",
            "IP público é o que a operadora enxerga. Vários computadores internos saem por um só público via NAT. Por isso o site vê o órgão, não cada mesa.",
          ],
        },
        { kind: "h", text: "DHCP e DNS" },
        {
          kind: "p",
          text: "DHCP entrega, no mínimo, IP, máscara, gateway e DNS. O diálogo se resume em DORA: Discover (cliente procura), Offer (servidor oferece), Request (cliente pede aquele), Ack (servidor confirma). Reserva DHCP amarra um IP ao MAC de impressora e de AP. Sem reserva, o equipamento muda de endereço e o atalho quebra.",
        },
        {
          kind: "p",
          text: "DNS resolve nome. Registro A aponta nome para IPv4; AAAA, para IPv6; CNAME é apelido; MX aponta o servidor de e-mail; PTR faz o inverso, de IP para nome. Se o ping no IP funciona e o ping no nome não, o problema é DNS, não cabo. Ordem de consulta: cache local, DNS configurado na placa, encaminhadores desse servidor.",
        },
        { kind: "h", text: "IPv6 em noção" },
        {
          kind: "ul",
          items: [
            "128 bits, escritos em hexadecimal, oito grupos. Zeros à esquerda se omitem e um bloco contínuo de zeros vira “::” uma vez só.",
            "Não há broadcast como no IPv4. Há multicast.",
            "fe80::/10 é link-local: vale só naquele enlace e aparece sozinho, mesmo sem DHCP. Não serve para sair à Internet.",
            "Endereço global começa, nas redes atuais, em 2000::/3. SLAAC permite a estação montar o endereço a partir do anúncio do roteador.",
          ],
        },
      ],
    },
    {
      id: "protocolos",
      title: "TCP, UDP e os serviços do edital",
      minutes: 12,
      edital: "Item 3",
      blocks: [
        {
          kind: "table",
          headers: ["Protocolo", "Transporte típico", "Porta que a prova marca", "Função"],
          rows: [
            ["HTTP", "TCP", "80", "Web sem cifra"],
            ["HTTPS", "TCP", "443", "Web com TLS"],
            ["SMTP", "TCP", "25 (envio entre servidores); 587 (submissão do cliente)", "Enviar e-mail"],
            ["IMAP", "TCP", "143; 993 com TLS", "Ler e-mail deixando cópia no servidor"],
            ["DNS", "UDP e TCP", "53", "Nome; TCP quando a resposta é grande ou é transferência de zona"],
            ["DHCP", "UDP", "67 servidor / 68 cliente", "Entregar endereço"],
          ],
        },
        {
          kind: "p",
          text: "TCP abre conexão, confirma recebimento e reenvia o que se perdeu. Serve a web, e-mail e arquivo. UDP não confirma: menos atraso, sem garantia. Serve a DNS corriqueiro, voz e vídeo ao vivo, e DHCP. “UDP é mais seguro” é alternativa errada. “TCP garante a entrega da aplicação mesmo se o servidor estiver desligado” também é: garante o transporte enquanto a sessão existir, não milagre.",
        },
        {
          kind: "ul",
          items: [
            "HTTPS não é um protocolo paralelo ao HTTP: é HTTP dentro de TLS. O cadeado cifra e, se o certificado for válido, mostra que você fala com quem o nome diz. Não prova que o conteúdo do site é verdadeiro.",
            "POP3 (110 / 995) baixa a caixa. O edital cita IMAP, não POP: trate IMAP como o acesso que mantém as pastas no servidor.",
            "SMTP não é “o protocolo de e-mail” inteiro. Ele envia. Quem lê no celular e no computador, com as pastas iguais, está no IMAP.",
            "Portas abaixo de 1024 são as conhecidas. Um sistema interno pode usar porta alta. Memorizar só 80 e 443 não diagnostica o sistema do conselho.",
          ],
        },
      ],
    },
    {
      id: "switch-vlan",
      title: "Switch gerenciável, AP e VLAN",
      minutes: 12,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Switch não gerenciável só liga e aprende MAC. Switch gerenciável, citado no edital, tem interface de administração: VLAN, velocidade da porta, espelhamento para diagnóstico, desligar porta ociosa e, em muitos modelos, PoE para alimentar telefone e ponto de acesso pelo próprio cabo de rede.",
        },
        {
          kind: "terms",
          items: [
            { t: "Tabela MAC", d: "O switch anota em que porta viu cada endereço físico e só replica o quadro para lá. Quadro desconhecido ou broadcast vai para todas as portas daquela VLAN." },
            { t: "VLAN", d: "Rede lógica separada dentro do mesmo switch. A VLAN 10 (estações) não fala com a VLAN 20 (câmeras) sem um roteador ou um switch de camada 3 no meio." },
            { t: "Porta de acesso", d: "Leva uma VLAN só, até o computador ou a impressora. O equipamento nem sabe que VLAN existe." },
            { t: "Trunk (802.1Q)", d: "Leva várias VLANs entre switches, com etiqueta. Trunk mal configurado mistura redes ou derruba todas." },
          ],
        },
        {
          kind: "p",
          text: "Segmentar reduz o domínio de broadcast e limita o alcance de um equipamento comprometido. Não substitui firewall. VLAN “separada” com um cabo cruzado que alguém fez entre as duas redes volta a ser uma rede só.",
        },
        {
          kind: "ul",
          items: [
            "AP corporativo costuma ter SSID de funcionário e SSID de visitante, cada um numa VLAN. Visitante não enxerga a pasta de arquivos. Senha de visitante impressa na recepção é aceitável só nessa rede isolada.",
            "PoE: se o AP não acende, pode ser a porta sem energia, não “AP queimado”. Teste outra porta ou o injetor.",
            "Administração do switch fica em rede de gerência, com senha que não é admin/admin. Interface voltada para a VLAN de usuário é convite.",
            "Loop de cabo entre duas portas do mesmo switch, sem protocolo de proteção (STP) funcionando, derruba a rede inteira em segundos. Desconfie do “cabo que alguém ligou para testar”.",
          ],
        },
      ],
    },
    {
      id: "diagnostico",
      title: "Quando a conexão falha",
      minutes: 14,
      edital: "Item 5",
      blocks: [
        {
          kind: "p",
          text: "Diagnóstico sobe a pilha. Não se troca switch porque um site não abre. A ordem abaixo resolve a maioria dos chamados de “sem internet” de um técnico de primeiro nível.",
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
            "Recurso compartilhado: o nome \\\\servidor abre? O IP do servidor abre e o nome não? De novo DNS, ou credencial. Erro de senha não é falha de cabo.",
          ],
        },
        {
          kind: "code",
          text: "ipconfig /all\nping 192.168.10.1\nping 1.1.1.1\nnslookup intranet.crfmg.local\ntracert intranet.crfmg.local",
        },
        {
          kind: "note",
          tone: "prova",
          title: "O que cada teste prova",
          text: "Ping não testa a porta 443. Um servidor pode responder ping e recusar a página, ou bloquear ping e servir a página. Falha de aplicativo com ping bom é filtro, serviço parado ou nome errado — suba um degrau, não troque o cabo de novo.",
        },
        {
          kind: "p",
          text: "Proxy institucional muda a história: o navegador sai pelo proxy e o ping, que não usa proxy, falha ou segue outro caminho. Pergunte se só o navegador foi configurado. VPN ligada manda o tráfego para outro lugar: sistema interno pode exigir a VPN, e site público pode piorar com ela. Peça para desconectar e testar de novo quando o sintoma for “só fica lento fora”.",
        },
      ],
    },
  ],
};
