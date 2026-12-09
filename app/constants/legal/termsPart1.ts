import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalSection } from '~/types/legal'

/** Seções 1 a 5 dos Termos de Uso da Avyro Growth Company. */
export const termsPart1: LegalSection[] = [
  {
    id: 'identificacao',
    title: '1. Identificação da Empresa',
    paragraphs: [
      `Estes Termos de Uso regulam o acesso e a utilização do site institucional, das páginas de serviço, das plataformas digitais e das soluções tecnológicas disponibilizadas sob o domínio ${AVYRO_LEGAL_INFO.domain} sob a marca comercial ${AVYRO_LEGAL_INFO.commercialName} ("Avyro", "nós" ou "nosso"), vinculada ao nome empresarial ${AVYRO_LEGAL_INFO.legalName}, inscrita no CNPJ sob o nº ${AVYRO_LEGAL_INFO.cnpj}, ${AVYRO_LEGAL_INFO.legalNature}, Porte ${AVYRO_LEGAL_INFO.companySize}, município de ${AVYRO_LEGAL_INFO.cityState}.`,
      'A Avyro atua no desenvolvimento de soluções digitais, sites sob medida, páginas de conversão, sistemas administrativos, módulos SaaS e integrações técnicas, respondendo pela prestação dos serviços descritos nestes Termos e nas propostas comerciais formalizadas com seus clientes.',
    ],
    bullets: [
      `Marca comercial utilizada no site: ${AVYRO_LEGAL_INFO.commercialName}`,
      `Nome empresarial: ${AVYRO_LEGAL_INFO.legalName}`,
      `CNPJ: ${AVYRO_LEGAL_INFO.cnpj} · ${AVYRO_LEGAL_INFO.legalNature} · Porte ${AVYRO_LEGAL_INFO.companySize}`,
      `Município: ${AVYRO_LEGAL_INFO.cityState}`,
      `Site institucional: ${AVYRO_LEGAL_INFO.siteUrl}`,
      `E-mail oficial de atendimento e privacidade: ${AVYRO_LEGAL_INFO.email}`,
      `WhatsApp de atendimento e suporte: ${AVYRO_LEGAL_INFO.whatsappDisplay}`,
    ],
    callout: {
      tone: 'info',
      title: 'Escopo empresarial integral',
      text: 'Este documento aplica-se a toda a operação da Avyro em avyro.com.br, incluindo o site institucional, a plataforma SaaS de perfis digitais, painéis administrativos, soluções sob medida para clientes e integrações autorizadas.',
    },
  },
  {
    id: 'objeto',
    title: '2. Objeto dos Termos',
    paragraphs: [
      'O presente instrumento estabelece as condições gerais aplicáveis ao uso do site institucional avyro.com.br, suas páginas demonstrativas, formulários de solicitação de orçamento, sistemas personalizados, painéis administrativos, plataforma SaaS de perfis e links (Link-in-Bio) e eventuais integrações com APIs de terceiros.',
      'Ao navegar pelo site, enviar formulários de contato, criar uma conta em nossos módulos SaaS, contratar projetos sob medida ou conectar contas externas autorizadas, o usuário ou cliente declara ter lido, compreendido e concordado com estes Termos de Uso e com a Política de Privacidade da Avyro.',
      'Landing pages, catálogos ou projetos comerciais específicos desenvolvidos sob medida para empresas contratantes podem contar com condições comerciais próprias definidas em proposta ou contrato específico, que convivem com estes Termos gerais.',
    ],
    links: [
      { label: 'Política de Privacidade da Avyro', to: '/politica-de-privacidade' },
      { label: 'Instruções para Exclusão de Dados', to: '/exclusao-de-dados' },
    ],
  },
  {
    id: 'servicos',
    title: '3. Serviços Oferecidos',
    paragraphs: [
      'Conforme a operação verificada da Avyro, os serviços e soluções abrangidos por estes Termos incluem:',
    ],
    bullets: [
      'Desenvolvimento de sites institucionais sob medida para empresas de diferentes segmentos;',
      'Criação e hospedagem de landing pages para campanhas publicitárias e captação de contatos;',
      'Desenvolvimento de catálogos digitais com organização técnica de produtos e solicitação de cotação;',
      'Desenvolvimento de sistemas personalizados e painéis administrativos sob encomenda para gestão de conteúdo, produtos, projetos ou atendimento;',
      'Disponibilização de plataforma SaaS para criação e personalização de páginas de perfil e links (Link-in-Bio), com registro de cliques e visualizações;',
      'Manutenção mensal opcional e suporte técnico para atualizações de conteúdo, verificações técnicas e melhorias definidas em proposta;',
      'Gerenciamento técnico de páginas de campanhas comerciais e acompanhamento de métricas de conversão quando contratado e configurado;',
      'Automação de processos, fluxos de atendimento comercial e integrações com APIs oficiais e serviços externos (como Instagram via Meta Graph API e, mediante implementação e aprovação aplicável, WhatsApp Business Cloud API).',
    ],
    callout: {
      tone: 'future',
      title: 'Funcionalidades ativas vs. em implementação ou sujeitas à aprovação externa',
      text: 'Recursos que dependem de integração com provedores terceiros — em especial a integração futura com a WhatsApp Business Cloud API oficial da Meta — somente serão disponibilizados após conclusão técnica, autorização válida do cliente e aprovação aplicável nos processos de revisão da Meta.',
    },
  },
  {
    id: 'cadastro-seguranca',
    title: '4. Cadastro e Segurança da Conta',
    paragraphs: [
      'O acesso a áreas restritas, como o painel SaaS (/dashboard), painéis administrativos de clientes ou ferramentas internas, exige cadastro prévio e autenticação por credenciais individuais.',
    ],
    bullets: [
      'Veracidade cadastral: o usuário deve fornecer dados exatos, completos e atualizados ao criar sua conta ou contratar serviços, mantendo seu e-mail de contato acessível.',
      'Guarda de credenciais: o titular da conta é responsável pela confidencialidade de sua senha e por todas as ações realizadas sob suas credenciais autenticadas.',
      'Uso adequado: é vedado compartilhar credenciais individuais de acesso de forma indiscriminada ou utilizar contas de terceiros sem autorização.',
      'Comunicação de incidentes: qualquer suspeita de acesso não autorizado, comprometimento de senha ou uso indevido da conta deve ser comunicada imediatamente pelo e-mail samuel.tarif@gmail.com.',
      'Contas empresariais: administradores de empresas contratantes são integralmente responsáveis pela gestão, concessão, limitação de escopo e revogação tempestiva de acessos atribuídos a colaboradores ou prestadores.',
    ],
  },
  {
    id: 'obrigacoes',
    title: '5. Obrigações dos Usuários e Clientes',
    paragraphs: [
      'Ao utilizar o site, as plataformas ou os serviços da Avyro, o usuário e o cliente comprometem-se a:',
    ],
    bullets: [
      'Fornecer informações verdadeiras, lícitas e atualizadas em formulários, cadastros e contratações;',
      'Utilizar as plataformas exclusivamente para finalidades legítimas e em conformidade com a legislação brasileira vigente;',
      'Respeitar direitos autorais, marcas, segredos comerciais, imagem e privacidade de terceiros nos conteúdos publicados;',
      'Não utilizar qualquer sistema da Avyro para fraudes, envio de spam, phishing, engenharia reversa, distribuição de código malicioso, sobrecarga abusiva ou práticas ilícitas;',
      'Possuir base legal válida (como consentimento, execução contratual ou outra hipótese prevista na LGPD) antes de inserir, importar, contatar ou tratar dados pessoais de terceiros nos sistemas;',
      'Cumprir integralmente os termos de uso, políticas comerciais e diretrizes dos provedores externos integrados à sua operação (incluindo Meta, WhatsApp, Stripe e Google).',
    ],
  },
]
