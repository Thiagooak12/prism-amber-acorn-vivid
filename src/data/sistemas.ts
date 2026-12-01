import type { Subject } from "./types";

export const sistemas: Subject = {
  id: "sistemas",
  group: "especifico",
  title: "Sistemas, aplicativos e diretório",
  kicker: "Específico do cargo 202",
  icon: "server",
  summary:
    "Windows na estação e noções de servidor: arquivo, impressão, Active Directory e o primeiro dia de um usuário novo.",
  edital: [
    "Windows 10 e 11: instalação, conta, permissão, arquivo e diagnóstico",
    "Suítes, navegadores, correio e colaboração",
    "Windows Server: arquivo, impressão, compartilhamento e permissão",
    "Active Directory: domínio, usuário, grupo e política de grupo",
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
          text: "Instalar é o caminho curto: mídia oficial, edição compatível com a licença do órgão, particionamento consciente (não apague a partição de recuperação sem necessidade) e ingresso no domínio só depois que a rede e o nome da máquina estiverem certos. O nome do computador no domínio é identidade. “PC-TESTE” que ficou em produção vira dor no inventário.",
        },
        {
          kind: "ul",
          items: [
            "Conta de administrador local fica com senha guardada no cofre da TI, não em papel sob o teclado. O usuário do dia a dia não é administrador. Isso é o princípio do menor privilégio aplicado à estação.",
            "UAC pergunta antes de mudança relevante. Desligar o UAC para “parar de incomodar” é abrir a porta para malware instalar do mesmo jeito que o técnico.",
            "BitLocker cifra o disco. Sem a chave de recuperação guardada (no AD ou no procedimento do órgão), um TPM zangado transforma manutenção em perda de dado.",
            "Sistema de arquivos de trabalho no Windows corporativo é NTFS. FAT32 não guarda permissão nem arquivo acima de 4 GB. exFAT serve em pen drive trocado com outro sistema; não serve como disco de servidor.",
          ],
        },
        { kind: "h", text: "Ferramentas que a prova cita pelo nome" },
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
            ["chkdsk", "Sistema de arquivos e setores, com a máquina orientada a reiniciar se o disco estiver em uso"],
          ],
        },
        {
          kind: "p",
          text: "Atualização se testa, no ambiente do órgão, antes de virar padrão de todas as estações quando a gerência assim definir. “Funcionava ontem” depois de um patch é hipótese legítima: veja a data da atualização no histórico e não desinstale às cegas o que fecha falha de segurança sem alinhar.",
        },
        {
          kind: "note",
          tone: "dica",
          title: "Conta travada não é senha errada para sempre",
          text: "No domínio, várias tentativas bloqueiam a conta por política. O sintoma é “senha incorreta” mesmo com a senha certa. Desbloquear no Active Directory é diferente de redefinir a senha. Redefinir sem necessidade quebra o e-mail no celular e a sessão do usuário. Pergunte se o bloqueio é a causa antes de trocar a senha.",
        },
      ],
    },
    {
      id: "aplicativos",
      title: "Escritório, navegador, e-mail e colaboração",
      minutes: 12,
      edital: "Item 2",
      blocks: [
        {
          kind: "p",
          text: "O primeiro acesso de um usuário novo, citado no edital, costuma ser: conta de rede, caixa de e-mail, impressora do setor e o sistema interno do CRF. Faça na ordem. E-mail sem conta não existe; impressora sem driver não imprime; sistema interno sem o grupo certo abre a tela de login e nega o módulo.",
        },
        {
          kind: "ul",
          items: [
            "Navegador corporativo: página inicial e proxy, se houver, definidos pelo órgão. Extensão instalada pelo usuário é vetor comum de malware. Limpar cache resolve página velha; não resolve certificado vencido nem DNS.",
            "Cliente de e-mail (Outlook ou web): perfil, servidor, e a diferença entre arquivo local (OST/PST) e caixa no servidor. PST enorme em computador sem backup é perda anunciada. Encaminhamento automático para e-mail pessoal tira dado do conselho de dentro de casa.",
            "SMTP envia. IMAP guarda as pastas no servidor e sincroniza. POP3 baixa e, no modo antigo, esvazia o servidor — péssimo quando a pessoa usa computador e celular. Na dúvida, IMAP.",
            "Ferramenta de conversa e arquivo compartilhado segue a conta institucional. Grupo de mensagem pessoal não é canal oficial de incidente.",
            "Suíte de escritório: instale a versão licenciada. “Baixei um ativador” é incidente de segurança e pode ser falta funcional. LibreOffice abre a maior parte dos arquivos quando a licença Microsoft não alcança a máquina, com perda eventual de formatação.",
          ],
        },
        {
          kind: "note",
          tone: "prova",
          title: "Assinatura e arquivo anexado",
          text: "Arquivo .exe, .js, .iso ou documento com macro não se abre porque o remetente parece colega. Confira o endereço completo, não só o nome de exibição. Colega com conta invadida escreve em português correto.",
        },
      ],
    },
    {
      id: "server",
      title: "Arquivo, impressão e permissão no servidor",
      minutes: 14,
      edital: "Item 3",
      blocks: [
        {
          kind: "p",
          text: "Noções de Windows Server, neste edital, não são administração de datacenter. São os serviços que o técnico encosta: pasta compartilhada, fila de impressão e a conta que acessa os dois. Parar e iniciar um serviço, quando a gerência pedir, faz parte da descrição do cargo. Reiniciar um servidor de produção no meio do expediente, por conta própria, não faz.",
        },
        {
          kind: "table",
          caption: "Duas permissões que se encontram",
          headers: ["Camada", "Onde vale", "Exemplo"],
          rows: [
            ["Compartilhamento (share)", "Na porta de entrada da pasta pela rede", "Todos: leitura. TI: alteração"],
            ["NTFS", "No arquivo, local ou pela rede", "Pasta Setor: modificar. Uma subpasta: negar para estagiários"],
            ["Efeito efetivo", "A mais restritiva ganha, na combinação padrão", "Share só leitura + NTFS controle total = leitura pela rede"],
          ],
        },
        {
          kind: "ul",
          items: [
            "Quem acessa na própria console do servidor usa só o NTFS. O share não entra. Por isso um teste “na frente do servidor” engana.",
            "Negar explícito vence permitir. Use negar com parcimônia: é difícil de diagnosticar depois.",
            "Permissão de pasta se herda. Quebrar herança sem anotar o motivo produz ilha que ninguém consegue administrar.",
            "Impressora compartilhada: o driver fica no servidor de impressão e a estação puxa. Fila enorme com um documento “impressão em erro” trava os demais. Cancele o documento, não o servidor inteiro como primeiro ato.",
            "Cota de disco e sombra (versões anteriores), se o órgão usar, recuperam arquivo apagado sem ser o backup oficial. Não substituem backup.",
          ],
        },
        {
          kind: "p",
          text: "Mapear unidade (letra G: para \\\\servidor\\setor) facilita o usuário e quebra quando o caminho muda. Prefira, quando a política permitir, o caminho publicado por política de grupo, igual para todo o setor.",
        },
      ],
    },
    {
      id: "ad",
      title: "Active Directory e política de grupo",
      minutes: 16,
      edital: "Item 4",
      blocks: [
        {
          kind: "p",
          text: "Active Directory (AD) é o serviço de diretório da Microsoft. Guarda usuários, grupos, computadores e políticas. Um domínio é a fronteira administrativa com nome DNS, por exemplo crfmg.local ou o nome público que a arquitetura definir. Árvore junta domínios que compartilham um espaço de nomes. Floresta é o conjunto de árvores que confiam umas nas outras e compartilham o esquema. No dia a dia do técnico de conselho, quase tudo acontece em um domínio.",
        },
        {
          kind: "terms",
          items: [
            { t: "Controlador de domínio", d: "Servidor que autentica. Sem nenhum controlador alcançável, o login novo falha; sessão já aberta com credencial em cache pode enganar no teste." },
            { t: "Unidade organizacional (OU)", d: "Pasta lógica para delegar administração e aplicar política. Não é grupo de segurança e não serve, sozinha, para dar acesso a uma pasta." },
            { t: "Grupo de segurança", d: "Recebe permissão. O usuário entra no grupo; a pasta aponta para o grupo. Não se dá permissão NTFS nominal para cada pessoa, salvo exceção." },
            { t: "Grupo de distribuição", d: "Lista de e-mail. Não serve para permissão de arquivo." },
          ],
        },
        {
          kind: "p",
          text: "Escopo de grupo, no nível de noção: global agrupa usuários do domínio e pode ser usado em outros; local de domínio recebe permissões nos recursos daquele domínio; universal atravessa a floresta. A prática ensinada em curso é AGDLP: conta entra em grupo global, global entra em grupo local de domínio, e o local de domínio recebe a permissão. A prova pode não cobrar a sigla, mas cobra a ideia: permissão no grupo, não na pessoa.",
        },
        { kind: "h", text: "Política de grupo (GPO)" },
        {
          kind: "ul",
          items: [
            "GPO aplica configuração a usuário ou a computador: mapa de unidade, impressora, papel de parede, complexidade de senha, bloqueio de pendrive, instalação de software.",
            "Ordem clássica de aplicação: local, site, domínio, OU. A última escrita no mesmo item tende a prevalecer. “Forçar” (enforce) e “bloquear herança” alteram essa história; são noções, não convite para clicar em produção.",
            "Política de senha efetiva no domínio tradicional nasce da GPO ligada ao domínio, não de uma OU qualquer. Exceção fina (PSO) existe e foge do escopo deste cargo.",
            "gpupdate e um novo logon ajudam a testar. Objeto de computador recebe política de computador no boot; objeto de usuário, no logon. “Apliquei e não foi” muitas vezes é espera de ciclo, não bug.",
          ],
        },
        {
          kind: "p",
          text: "Ingressar estação no domínio exige credencial com esse direito, DNS apontando para o DNS do AD (não para um DNS público solto) e relógio aproximadamente certo. Diferença grande de horário faz o Kerberos recusar o login. É uma falha clássica depois de a pilha da placa morrer.",
        },
        {
          kind: "note",
          tone: "cuidado",
          title: "Conta de serviço e conta pessoal",
          text: "Serviço não roda com a senha do técnico. Se rodar, o dia em que o técnico trocar a senha o serviço para. Conta administrativa não se empresta ao estagiário “só hoje”. O edital pede administrar permissão conforme regra definida — a regra não é a pressa de quem está na linha.",
        },
      ],
    },
  ],
};
