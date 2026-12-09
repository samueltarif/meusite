import { AVYRO_LEGAL_INFO } from '~/constants/legal/company'
import type { LegalSection } from '~/types/legal'

/** Seções 1 a 5 das Instruções para Exclusão de Dados da Avyro Growth Company. */
export const dataDeletionPart1: LegalSection[] = [
  {
    id: 'finalidade',
    title: '1. Finalidade desta Página',
    paragraphs: [
      `Esta página pública apresenta as instruções oficiais do site sob a marca comercial ${AVYRO_LEGAL_INFO.commercialName}, vinculado ao nome empresarial ${AVYRO_LEGAL_INFO.legalName} (CNPJ ${AVYRO_LEGAL_INFO.cnpj}, ${AVYRO_LEGAL_INFO.legalNature}, Porte ${AVYRO_LEGAL_INFO.companySize}, ${AVYRO_LEGAL_INFO.cityState}), para solicitar a exclusão de dados pessoais, encerrar contas criadas em nossa plataforma e revogar permissões concedidas a integrações da Meta (Facebook, Instagram e, quando habilitado, WhatsApp Business).`,
      `O acesso a este endereço (${AVYRO_LEGAL_INFO.siteUrl}/exclusao-de-dados) é permanente, gratuito e não exige login ou senha, atendendo aos requisitos da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e às diretrizes do Meta Developers para análise e revisão de aplicativos.`,
    ],
  },
  {
    id: 'diferenca',
    title: '2. Diferença entre Desconectar Integração e Excluir Dados',
    paragraphs: [
      'Antes de iniciar sua solicitação, é importante distinguir duas ações distintas no funcionamento técnico atual da plataforma:',
    ],
    callout: {
      tone: 'warning',
      title: 'Desconectar não equivale à exclusão automática do histórico',
      items: [
        'Desconectar uma integração (como o Instagram no painel) marca o vínculo como inativo e interrompe novas automações e sincronizações, mas não apaga automaticamente eventos históricos de webhook já gravados nem encerra sua conta Avyro.',
        'Solicitar a exclusão definitiva de dados aciona a remoção dos dados pessoais e registros associados sob controle da Avyro, respeitadas exclusivamente as obrigações legais de retenção.',
      ],
    },
  },
  {
    id: 'revogar-meta',
    title: '3. Como Desconectar e Revogar Integrações com a Meta',
    paragraphs: [
      'Você pode interromper o vínculo entre sua conta da Meta (Instagram, Facebook ou WhatsApp Business) e a Avyro tanto pelo nosso painel quanto diretamente nas configurações oficiais da Meta:',
    ],
    subsections: [
      {
        title: '3.1. Desconexão pelo painel da Avyro (Instagram)',
        ordered: [
          'Acesse sua conta em https://www.avyro.com.br/dashboard/instagram.',
          'No cartão de status da conta conectada, clique no botão "Desconectar".',
          'O vínculo da conta será imediatamente marcado como desconectado e inativo para envio de respostas automáticas.',
        ],
      },
      {
        title: '3.2. Revogação direta nas configurações do Facebook e Instagram',
        ordered: [
          'No Facebook, acesse: Configurações e privacidade > Configurações > Aplicativos e sites (ou Integrações comerciais).',
          'No Instagram, acesse: Configurações e atividade > Permissões do site > Aplicativos e sites.',
          'Localize o aplicativo associado à Avyro e selecione "Remover" para revogar as permissões concedidas.',
        ],
      },
      {
        title: '3.3. WhatsApp Business (integração futura / empresarial)',
        ordered: [
          'Quando a integração oficial com a WhatsApp Business Cloud API estiver ativa, o administrador poderá desvincular o número comercial diretamente no painel correspondente da Avyro.',
          'Adicionalmente, é possível revogar acessos e ativos empresariais (WABA e Phone Number ID) a qualquer momento no Portfólio Empresarial do Meta Business Suite / Gerenciador de Negócios.',
        ],
      },
    ],
  },
  {
    id: 'como-solicitar',
    title: '4. Como Solicitar a Exclusão de Dados ou da Conta Avyro',
    paragraphs: [
      'Como a plataforma ainda não conta com botão público ou endpoint automatizado de exclusão definitiva em autoatendimento, todo pedido de exclusão de conta ou remoção permanente de dados deve ser encaminhado pelo canal oficial de privacidade da Avyro:',
    ],
    ordered: [
      'Envie um e-mail para samuel.tarif@gmail.com com o assunto "Solicitação de Exclusão de Dados - Avyro".',
      'Informe qual é o escopo desejado: (a) exclusão de conta SaaS Avyro (perfil Link-in-Bio, links, mídias e estatísticas); (b) exclusão de dados de integração Meta (Instagram e futuros dados WhatsApp Business); ou (c) remoção de dados enviados em formulários de contato, orçamento ou páginas de campanha.',
      'Caso utilize o WhatsApp de suporte (11) 95137-2631 para agilizar o contato inicial, nossa equipe registrará o protocolo e orientará a confirmação formal pelo e-mail vinculado.',
    ],
  },
  {
    id: 'dados-minimos',
    title: '5. Informações Mínimas para Identificação Segura',
    paragraphs: [
      'Para localizar corretamente seus registros e impedir exclusões indevidas solicitadas por terceiros, informe na mensagem apenas os dados mínimos necessários:',
    ],
    bullets: [
      'Nome completo ou razão social da empresa contratante;',
      'Endereço de e-mail cadastrado na conta Avyro ou utilizado no formulário de contato;',
      'Quando aplicável: nome de usuário público (@username) do perfil na Avyro/Instagram ou telefone/ID comercial vinculado ao atendimento;',
      'Descrição objetiva dos dados ou conta que deseja excluir.',
    ],
    callout: {
      tone: 'warning',
      title: 'Nunca envie credenciais ou documentos desnecessários',
      text: 'Jamais envie senhas de acesso, tokens OAuth, chaves secretas, números completos de cartão de crédito ou cópias de documentos pessoais não solicitados. A Avyro nunca pede sua senha para processar solicitações de exclusão.',
    },
  },
]
