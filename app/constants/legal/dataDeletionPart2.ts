import type { LegalSection } from '~/types/legal'

/** Seções 6 a 9 das Instruções para Exclusão de Dados da Avyro Growth Company. */
export const dataDeletionPart2: LegalSection[] = [
  {
    id: 'verificacao-identidade',
    title: '6. Confirmação de Identidade e Execução',
    paragraphs: [
      'Após o recebimento da solicitação no e-mail oficial, a equipe da Avyro verifica a legitimidade do solicitante — preferencialmente exigindo que a confirmação parta do próprio endereço de e-mail associado ao cadastro ou mediante validação compatível com o canal de contato original.',
      'Quando a solicitação envolver dados tratados pela Avyro na condição de Operadora em nome de uma empresa cliente (por exemplo, leads de uma campanha específica de parceiro ou mensagens recebidas em conta empresarial conectada), a Avyro poderá coordenar o atendimento com a respectiva empresa Controladora para assegurar a remoção consistente.',
    ],
    callout: {
      tone: 'info',
      title: 'Transparência sobre o fluxo operacional atual',
      text: 'Atualmente, a exclusão definitiva de registros em banco de dados e armazenamento de mídia é executada de forma assistida pela equipe técnica responsável após validação de identidade, não havendo endpoint público não autenticado para exclusão direta.',
    },
  },
  {
    id: 'prazos',
    title: '7. Prazos Legalmente Aplicáveis',
    paragraphs: [
      'A Avyro compromete-se a confirmar o recebimento e responder às solicitações em estrita observância à LGPD (arts. 18 e 19) e aos Termos da Plataforma da Meta:',
    ],
    bullets: [
      'Confirmação simplificada de tratamento ou orientação inicial: respondida de forma célere após o recebimento da mensagem;',
      'Declaração completa e processamento formal da exclusão: atendidos no prazo legal de até 15 (quinze) dias contados da validação da identidade do titular, nos termos do art. 19, II, da Lei nº 13.709/2018, ou em prazo menor sempre que tecnicamente viável;',
      'Dados provenientes da Meta (Platform Data): removidos dos registros ativos tão logo confirmada a solicitação válida ou encerrada a necessidade operacional, observadas as exceções legais abaixo.',
    ],
  },
  {
    id: 'excecoes-retencao',
    title: '8. Exceções e Retenção Obrigatória',
    paragraphs: [
      'Nos termos do art. 16 da LGPD e da Seção 3.d dos Termos da Plataforma da Meta, determinados dados poderão ser conservados mesmo após pedido de exclusão exclusivamente quando houver fundamento legal legítimo:',
    ],
    bullets: [
      'Cumprimento de obrigação legal ou regulatória (incluindo guarda de registros de acesso a aplicações pelo prazo mínimo de 6 meses previsto no art. 15 do Marco Civil da Internet — Lei nº 12.965/2014 — e obrigações fiscais ou contábeis);',
      'Exercício regular de direitos em processo judicial, administrativo ou arbitral;',
      'Prevenção a fraudes, apuração de incidentes de segurança ou cumprimento de ordem de autoridade pública ou judicial;',
      'Cópias de segurança (backups) automatizadas de infraestrutura, nas quais registros residuais permanecem inacessíveis ao uso operacional comum até expiração natural pelo ciclo rotativo de sobrescrita.',
    ],
  },
  {
    id: 'plataformas-externas',
    title: '9. Dados Armazenados por Plataformas Externas',
    paragraphs: [
      'A exclusão realizada pela Avyro remove dados mantidos nos bancos de dados e armazenamentos sob controle da Avyro, mas não elimina automaticamente informações armazenadas de forma independente nos servidores de terceiros com os quais você interagiu diretamente.',
      'Caso deseje gerenciar, exportar ou excluir dados mantidos diretamente pelas plataformas externas (como Meta/Facebook/Instagram/WhatsApp, Google, Microsoft ou Stripe), utilize também os portais oficiais de privacidade de cada provedor:',
    ],
    links: [
      {
        label: 'Central de Privacidade e Recursos Jurídicos do WhatsApp',
        href: 'https://www.whatsapp.com/legal',
        note: 'whatsapp.com/legal',
      },
      {
        label: 'Política de Privacidade da Meta (Facebook / Instagram)',
        href: 'https://www.facebook.com/about/privacy',
        note: 'facebook.com/about/privacy',
      },
      {
        label: 'Consultar nossa Política de Privacidade completa',
        to: '/politica-de-privacidade',
      },
      {
        label: 'Consultar nossos Termos de Uso',
        to: '/termos-de-uso',
      },
    ],
  },
]
