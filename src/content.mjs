export const instagram = 'https://www.instagram.com/arvo.advisory/';

const whatsappNumber = '5577981147635';
export const wa = message => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const messages = {
  geral: 'Olá, ARVO. Vim pela página de serviços e gostaria de conversar sobre meu negócio.',
  outro: 'Olá, ARVO. Tenho outra demanda e gostaria de saber qual frente pode me atender.',
  equipe: 'Olá, ARVO. Vi as frentes de trabalho e gostaria de entender quem pode conduzir meu projeto.',
};

export const whatsapp = wa(messages.geral);

export const fronts = [
  {
    id: 'diagnostico', title: 'Diagnóstico', front: 'Strategy',
    summary: '“Preciso decidir por onde começar.”',
    items: ['Análise dos materiais do negócio', 'Reunião sobre o principal desafio', 'Plano de 30 dias com três prioridades, responsáveis e indicadores'],
    cta: 'Conversar sobre diagnóstico',
    message: 'Olá, ARVO. Tenho algumas prioridades no meu negócio e quero conversar sobre o Diagnóstico.',
  },
  {
    id: 'oferta', title: 'Oferta', front: 'Growth',
    summary: '“Quero ter uma oferta pronta para apresentar.”',
    items: ['Público e pacote', 'Preço e argumentos de venda', 'Apresentação editável para usar com o próximo comprador'],
    cta: 'Estruturar minha oferta',
    message: 'Olá, ARVO. Quero estruturar minha oferta e preparar uma apresentação para meus clientes.',
  },
  {
    id: 'digital', title: 'Digital', front: 'Labs',
    summary: '“Preciso de uma página para captar contatos.”',
    items: ['Landing page com texto a partir do briefing', 'Versão para celular, WhatsApp ou formulário', 'Medição de cliques e uma revisão'],
    cta: 'Planejar minha página',
    message: 'Olá, ARVO. Quero conversar sobre uma landing page para apresentar minha oferta e receber contatos.',
  },
];

export const steps = [
  { label: 'Conversar', title: 'Conversa inicial', text: 'Você conta o que precisa ter pronto. Indicamos a frente adequada.' },
  { label: 'Propor', title: 'Proposta', text: 'Você recebe as entregas previstas, o nome do responsável, o prazo e o investimento.' },
  { label: 'Executar', title: 'Execução', text: 'O fundador responsável conduz o projeto, apresenta as entregas e combina com você os pontos de revisão.' },
];

export const founders = [
  { name: 'Samuel Seza', front: 'Strategy', bio: 'Lidera os projetos de estratégia, do posicionamento de marca à estruturação do modelo de negócio. Trabalha com fundadores para definir o que lançar, onde concentrar esforços e como preparar a operação para crescer.' },
  { name: 'Arthur Spinelli', front: 'Growth', bio: 'Lidera a frente comercial. Estrutura ofertas, define canais de aquisição e organiza o processo de vendas, da primeira conversa com o cliente ao acompanhamento das propostas.' },
  { name: 'Arthur Peixoto', front: 'Labs', bio: 'Lidera a frente de tecnologia. Desenvolve sites, sistemas e automações para captar clientes e organizar operações. Conduz os projetos digitais da definição do escopo à implementação e aos testes.' },
];

export const questions = [
  ['Posso contratar só uma frente?', 'Sim. Você pode contratar uma entrega específica ou combinar serviços em uma proposta.'],
  ['Preciso começar pelo Diagnóstico?', 'Você pode conversar diretamente sobre Oferta ou Digital.'],
  ['Como saberei prazo e investimento?', 'A proposta identifica o responsável, os materiais necessários, o prazo, o investimento e os pontos de revisão.'],
  ['Preciso ter um negócio em operação?', 'Você pode iniciar a conversa com uma ideia ou um negócio em operação. Conte o que quer construir ou melhorar e em que fase está. Se a conversa avançar, indicamos os materiais necessários para começar.'],
  ['Quem toma as decisões e cuida da gestão financeira?', 'As decisões sobre sua marca e a gestão financeira seguem com você. A ARVO orienta as decisões de negócio e executa as atividades contratadas.'],
  ['Como funcionam suporte, cancelamento e reembolso?', 'A proposta e o contrato informam as condições de suporte, cancelamento e reembolso.'],
];
