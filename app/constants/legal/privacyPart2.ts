import type { LegalSection } from '~/types/legal'

/** Seções 6 a 10 da Política de Privacidade da Avyro Growth Company. */
export const privacyPart2: LegalSection[] = [
  {
    id: 'papeis-tratamento',
    title: '6. Controlador, Operador e Suboperadores',
    paragraphs: [
      'A atuação da Avyro na cadeia de tratamento de dados pessoais varia conforme a natureza de cada serviço prestado, não havendo enquadramento único para todas as operações:',
    ],
    bullets: [
      'Avyro como Controladora: quando trata dados de visitantes do site institucional avyro.com.br, leads que solicitam orçamento diretamente à Avyro, titulares que criam conta própria na plataforma SaaS, faturamento direto e contatos comerciais próprios.',
      'Avyro como Operadora: quando processa dados pessoais de clientes finais ou destinatários em nome e sob as instruções de empresas contratantes — como ocorre em projetos ou painéis operados para parceiros, no recebimento de mensagens em contas de Instagram conectadas por usuários e, futuramente, na operação técnica para empresas clientes da WhatsApp Business Platform.',
      'Suboperadores: fornecedores de infraestrutura em nuvem, banco de dados, armazenamento de objetos e pagamentos contratados pela Avyro para viabilizar a execução técnica segura dos serviços.',
    ],
  },
  {
    id: 'compartilhamento',
    title: '7. Compartilhamento de Dados e Fornecedores Identificados',
    paragraphs: [
      'A Avyro não comercializa dados pessoais. Conforme auditoria técnica do sistema em operação, o compartilhamento limita-se aos fornecedores efetivamente integrados para viabilizar os serviços e cumprir obrigações legais:',
    ],
    table: {
      headers: ['Fornecedor / Parceiro', 'Finalidade no sistema', 'Escopo de dados envolvidos'],
      rows: [
        ['Supabase', 'Autenticação, banco PostgreSQL e RLS', 'Contas, perfis, analytics, leads e webhooks'],
        ['Cloudflare R2', 'Armazenamento e entrega de mídias', 'Imagens, vídeos e arquivos enviados pelo painel'],
        ['Stripe', 'Processamento de assinaturas e cupons', 'E-mail, customer ID e status do plano (sem cartão completo)'],
        ['Meta Platforms', 'APIs oficiais (Instagram / futuro WhatsApp)', 'Tokens OAuth, mensagens, comentários e webhooks autorizados'],
        ['Microsoft Clarity', 'Análise de navegação e mapas de calor', 'Eventos de interface, rolagem, cliques e sessão do site'],
        ['Google (Ads / Fonts)', 'Medição em campanhas (com consentimento) e fontes', 'Cliques de conversão no WhatsApp e requisições de fonte'],
        ['Pexels / Unsplash / Giphy', 'Busca de banco de imagens e GIFs no editor', 'Termos de pesquisa digitados no seletor de mídia'],
      ],
    },
    callout: {
      tone: 'info',
      title: 'Observação sobre provedores de pagamento e IA',
      text: 'Embora exista pacote técnico não utilizado em dependências do projeto, o Mercado Pago não está ativo em produção; apenas a Stripe processa pagamentos atualmente. Da mesma forma, não há APIs externas de inteligência artificial processando dados de usuários na plataforma em operação.',
    },
  },
  {
    id: 'transferencia-internacional',
    title: '8. Transferência Internacional de Dados',
    paragraphs: [
      'Diversos fornecedores essenciais da infraestrutura digital (como Supabase, Cloudflare, Stripe, Meta, Microsoft e Google) operam centros de processamento de dados localizados fora do território brasileiro, especialmente nos Estados Unidos e na União Europeia.',
      'Essas transferências internacionais de dados ocorrem exclusivamente quando necessárias para execução dos serviços contratados ou operação das integrações autorizadas, observando o Capítulo V da LGPD (arts. 33 a 36) e a Resolução CD/ANPD nº 19/2024, mediante utilização de fornecedores que adotam salvaguardas contratuais compatíveis e padrões internacionais de proteção de dados.',
    ],
  },
  {
    id: 'seguranca',
    title: '9. Segurança das Informações',
    paragraphs: [
      'A Avyro adota medidas técnicas e organizacionais proporcionais à arquitetura atual para mitigar riscos de acesso não autorizado, perda ou alteração indevida. Descrevemos estritamente os controles verificados no sistema, sem prometer segurança absoluta ou características não comprovadas:',
    ],
    bullets: [
      'Tráfego protegido por criptografia em trânsito via HTTPS/TLS entre navegadores, APIs e provedores externos;',
      'Autenticação de usuários gerenciada via Supabase Auth com verificação server-side de token em rotas protegidas;',
      'Armazenamento de tokens de acesso da Meta no lado do servidor (server-side), sem exposição direta de segredos ao navegador/frontend;',
      'Políticas de Row Level Security (RLS) habilitadas nas tabelas de contas, integrações Instagram e CRM interno de prospecção;',
      'Mecanismos de deduplicação de eventos e proteção anti-loop no processamento de webhooks do Instagram;',
      'Validação de entrada de formulários com schemas (Zod) e limitação de taxa (rate limiting) em rotas públicas de captação de leads;',
      'Canal direto para reporte de falhas ou vulnerabilidades de segurança pelo e-mail samuel.tarif@gmail.com.',
    ],
    callout: {
      tone: 'warning',
      title: 'Limitações técnicas mapeadas e melhoria contínua',
      text: 'Não afirmamos existência de criptografia de ponta a ponta aplicável aos dados armazenados em banco na aplicação nem proteção infalível. Melhorias contínuas — como endurecimento adicional de políticas RLS em tabelas de campanhas e validação estrita obrigatória de assinaturas de webhooks — integram o roteiro de evolução técnica da Avyro.',
    },
  },
  {
    id: 'exclusao-de-dados',
    title: '10. Retenção e Exclusão de Dados',
    paragraphs: [
      'Os dados pessoais são mantidos apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, atender obrigações contratuais, cumprir exigências legais e regulatórias (como a guarda de registros de acesso a aplicações por 6 meses prevista no art. 15 do Marco Civil da Internet) ou resguardar direitos em processos judiciais e administrativos (art. 16 da LGPD).',
      'Em relação aos Dados da Plataforma da Meta (Platform Data), a Avyro compromete-se a excluí-los quando deixarem de ser necessários para a finalidade autorizada, quando encerrada a operação do recurso ou após solicitação válida do titular ou cliente, salvo retenção exigida por lei.',
      'Importante: desconectar uma conta no painel apenas desativa a integração para novos eventos, sem apagar automaticamente registros históricos ou a conta Avyro. A exclusão definitiva deve ser solicitada formalmente pelo procedimento descrito na página /exclusao-de-dados, sendo processada manualmente pela equipe após confirmação de identidade, observados ciclos rotativos de backups de infraestrutura.',
    ],
    links: [
      { label: 'Ver instruções completas de Exclusão de Dados', to: '/exclusao-de-dados' },
    ],
  },
]
