import type { LegalSection } from '~/types/legal'

/** Seções 6 a 10 dos Termos de Uso da Avyro Growth Company. */
export const termsPart2: LegalSection[] = [
  {
    id: 'integracoes-meta',
    title: '6. Integrações com Meta, Facebook, Instagram e WhatsApp',
    paragraphs: [
      'A Avyro disponibiliza na plataforma SaaS recursos de integração com o Instagram (via Instagram Login for Business / Meta Graph API e Webhooks) e encontra-se em processo de adequação institucional e técnica para futura integração oficial com a WhatsApp Business Cloud API da Meta.',
      'Ao conectar ou solicitar integração com ativos da Meta (contas do Instagram, páginas do Facebook, contas empresariais ou números do WhatsApp Business), o cliente declara ser titular legítimo ou administrador devidamente autorizado da conta conectada.',
    ],
    callout: {
      tone: 'meta',
      title: 'Transparência sobre status e ausência de chancela',
      items: [
        'A Avyro é uma empresa independente de tecnologia e não declara ser parceira oficial, certificada ou endossada pela Meta Platforms, Inc., salvo se e quando houver credenciamento formal comprovado.',
        'Funcionalidades dependentes de Meta App Review, Advanced Access, Business Verification ou habilitação como Tech Provider estarão disponíveis apenas após efetiva implementação técnica, autorização válida e aprovação oficial pela Meta.',
      ],
    },
    bullets: [
      'Autorização e escopo: o acesso aos ativos empresariais da Meta ocorre exclusivamente mediante autorização explícita do titular/administrador (OAuth ou fluxo oficial equivalente, como Embedded Signup quando aplicável) e dentro das permissões aprovadas.',
      'Uso exclusivo das APIs oficiais: as integrações comerciais com Instagram e WhatsApp Business operadas pela plataforma utilizam exclusivamente as APIs oficiais da Meta e processamento de eventos por webhooks.',
      'Recursos abrangidos quando habilitados: gerenciamento de contas e números de WhatsApp Business (WABA ID e Phone Number ID), envio e recebimento de mensagens, gestão de contatos, uso de modelos de mensagem (templates), processamento de mídias, automação de respostas e atendimento comercial.',
      'Revogação de permissões: o cliente pode desconectar sua conta no painel da Avyro ou revogar permissões diretamente nas configurações da Meta (Facebook/Instagram/Gerenciador de Negócios) a qualquer momento.',
      'Responsabilidade pelas contas conectadas: o cliente responde integralmente pela titularidade, segurança administrativa, faturamento da conta empresarial na Meta e licitude das comunicações enviadas por seus números ou perfis.',
      'Dependência e suspensão: a continuidade das integrações depende da disponibilidade técnica, das regras e da manutenção de aprovação das APIs da Meta. A Avyro poderá suspender ou encerrar imediatamente o acesso de qualquer cliente caso haja descumprimento dos Termos da Plataforma da Meta, das Políticas do Desenvolvedor, das Políticas do WhatsApp Business ou determinação direta da Meta.',
    ],
  },
  {
    id: 'regras-whatsapp',
    title: '7. Regras Específicas para Utilização do WhatsApp',
    paragraphs: [
      'Quando a integração oficial com a WhatsApp Business Platform (Cloud API) for implementada e disponibilizada aos clientes autorizados, seu uso ficará estritamente condicionado às regras abaixo, em consonância com a Política de Mensagens do WhatsApp Business e os Termos da Plataforma da Meta:',
    ],
    bullets: [
      'Opt-in e consentimento prévio: somente é permitido contatar pessoas no WhatsApp após obtenção de número válido fornecido pelo usuário e consentimento explícito (opt-in) identificando claramente a empresa remetente e o tipo de mensagem autorizada.',
      'Templates aprovados e janela de 24 horas: mensagens fora da janela de atendimento ao cliente de 24 horas (reiniciada a cada interação do usuário) só podem ser enviadas mediante Modelos de Mensagem (templates) previamente aprovados pela Meta, observando suas categorias permitidas (Marketing, Utilidade, Autenticação e Atendimento).',
      'Descadastramento (opt-out): o cliente deve disponibilizar meios claros para que o destinatário solicite bloqueio ou interrupção de mensagens e respeitar imediatamente qualquer pedido de opt-out.',
      'Proibições absolutas: é estritamente proibido enviar spam, utilizar listas de contatos compradas, alugadas ou obtidas irregularmente, praticar fraudes, falsidade ideológica, enganar usuários ou comercializar produtos/serviços vedados pelas políticas do WhatsApp e da Meta.',
      'Automações e inteligência artificial: automações e eventuais agentes de IA devem operar apenas dentro de casos de uso comerciais permitidos pela Meta (como suporte, atendimento e vendas vinculadas ao negócio), com transparência ao usuário e caminho claro e imediato de escalonamento para atendente humano, vedado o uso incompatível com as diretrizes vigentes da Meta.',
      'Restrição de dados sensíveis em mensagens: é proibido solicitar ou trafegar números completos de cartão de pagamento, dados financeiros proibidos ou documentos sensíveis vedados pela Política de Mensagens do WhatsApp Business.',
      'Responsabilidade pelo conteúdo: cada cliente é integralmente responsável pela licitude, veracidade e conformidade regulatória e consumerista de todas as mensagens, mídias e templates disparados por sua conta.',
    ],
  },
  {
    id: 'pagamentos',
    title: '8. Contratação, Pagamentos e Assinaturas',
    paragraphs: [
      'A contratação de sites sob medida, landing pages, catálogos, sistemas administrativos ou pacotes de manutenção ocorre mediante proposta comercial específica, na qual constam escopo, entregas, prazos, valores e forma de pagamento aplicáveis a cada projeto.',
      'Os planos de assinatura recorrente eventualmente oferecidos no módulo SaaS (como o Plano Pro do Link-in-Bio) são processados por meio da Stripe, em ambiente seguro e tokenizado, conforme os valores e períodos informados no momento da contratação no painel.',
    ],
    bullets: [
      'Serviços adicionais e escopo: demandas fora do escopo originalmente contratado são orçadas separadamente mediante aprovação prévia do cliente.',
      'Custos de provedores externos: despesas próprias com registro de domínio, hospedagem contratada pelo cliente, compra de mídia/anúncios ou tarifas cobradas diretamente pela Meta pela utilização da WhatsApp Business Platform correm por conta do cliente, salvo previsão expressa em proposta.',
      'Cancelamento e inadimplência: o cancelamento de assinaturas ou serviços recorrentes segue as regras informadas no ato da contratação e no contrato/proposta aplicável. O não pagamento nos prazos acordados poderá ensejar suspensão temporária de recursos ou interrupção do serviço após comunicação.',
      'Reembolsos e direitos legais: eventual solicitação de reembolso, desistência ou exercício do direito de arrependimento (Art. 49 do Código de Defesa do Consumidor, quando aplicável a relação de consumo) será analisada conforme a legislação brasileira vigente e as condições específicas da contratação.',
    ],
  },
  {
    id: 'propriedade-intelectual',
    title: '9. Propriedade Intelectual',
    paragraphs: [
      'Todos os direitos relativos à marca Avyro, logotipos, identidade visual institucional, interface do site avyro.com.br, códigos-fonte da plataforma SaaS e componentes proprietários pertencem exclusivamente à Avyro Growth Company.',
    ],
    bullets: [
      'Licenciamento de plataforma: nos módulos SaaS, a Avyro concede ao usuário licença limitada, não exclusiva, intransferível e revogável para uso dos recursos contratados durante a vigência da conta.',
      'Conteúdo do cliente: textos, marcas, fotografias, catálogos e materiais fornecidos pelo cliente permanecem de sua titularidade, declarando o cliente possuir todas as autorizações necessárias para sua publicação.',
      'Sistemas e sites sob encomenda: a titularidade, cessão ou licenciamento de código-fonte e entregas desenvolvidas sob medida obedecem estritamente ao que for ajustado na proposta ou contrato específico celebrado com cada cliente.',
      'Restrições: é vedada a cópia, reprodução, redistribuição, descompilação, venda não autorizada ou exploração comercial de ativos protegidos da Avyro sem autorização prévia por escrito.',
    ],
  },
  {
    id: 'disponibilidade',
    title: '10. Disponibilidade dos Serviços',
    paragraphs: [
      'A Avyro adota boas práticas técnicas para manter seu site e suas aplicações estáveis e acessíveis, sem prometer disponibilidade ininterrupta ou níveis de serviço (SLA) específicos que não tenham sido expressamente acordados em contrato.',
    ],
    bullets: [
      'Manutenções e atualizações: poderão ocorrer janelas de manutenção programada, atualizações de segurança ou ajustes emergenciais que gerem indisponibilidade temporária.',
      'Dependência de terceiros: a operação de determinadas funcionalidades depende da disponibilidade contínua de provedores externos de nuvem, banco de dados, pagamentos e APIs (como Supabase, Cloudflare, Stripe e Meta).',
      'Alterações de políticas externas: mudanças unilaterais nas APIs, regras técnicas ou políticas da Meta ou de outros fornecedores podem limitar, modificar ou interromper integrações sem culpa da Avyro.',
    ],
  },
]
