export const instagram = 'https://www.instagram.com/arvo.advisory/';

const whatsappNumber = '5577981147635';
export const wa = message => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const messages = {
  geral: 'Olá, ARVO. Vim pela página de soluções e gostaria de conversar sobre meu negócio.',
  outros: 'Olá, ARVO. Gostaria de entender qual frente pode me ajudar com meu projeto.',
};

export const whatsapp = wa(messages.geral);

export const fronts = [
  {
    id: 'diagnostico', title: 'Diagnóstico', front: 'Strategy',
    summary: 'Decidir por onde começar.',
    items: ['Plano de 30 dias', 'Três prioridades', 'Responsáveis e indicadores'],
    cta: 'Conversar sobre diagnóstico',
    message: 'Olá, ARVO. Quero conversar sobre o Diagnóstico e entender o que priorizar no meu negócio.',
  },
  {
    id: 'oferta', title: 'Oferta', front: 'Growth',
    summary: 'Estruturar o que você vende.',
    items: ['Público e pacote', 'Preço e argumentos de venda', 'Apresentação comercial editável'],
    cta: 'Estruturar minha oferta',
    message: 'Olá, ARVO. Quero estruturar minha oferta e preparar uma apresentação para meus clientes.',
  },
  {
    id: 'digital', title: 'Digital', front: 'Labs',
    summary: 'Apresentar sua oferta e captar contatos.',
    items: ['Landing page responsiva', 'WhatsApp ou formulário', 'Medição de cliques e uma revisão'],
    cta: 'Planejar minha página',
    message: 'Olá, ARVO. Quero conversar sobre uma landing page para apresentar minha oferta e receber contatos.',
  },
];

export const steps = [
  { label: 'Conversar', title: 'Conversa inicial', text: 'Entendemos o seu desafio e indicamos a frente adequada.' },
  { label: 'Propor', title: 'Proposta', text: 'Você recebe os entregáveis, o responsável, o prazo, o investimento e as revisões previstas.' },
  { label: 'Executar', title: 'Execução', text: 'O fundador responsável conduz o projeto, com as validações combinadas com você.' },
  { label: 'Entregar', title: 'Apresentação e aceite', text: 'Apresentamos as entregas e concluímos o projeto com o seu aceite.' },
];

export const founders = [
  { name: 'Samuel Seza', front: 'Strategy', bio: 'Lidera os projetos de estratégia, do posicionamento de marca à estruturação do modelo de negócio. Trabalha com fundadores para definir o que lançar, onde concentrar esforços e como preparar a operação para crescer.' },
  { name: 'Arthur Spinelli', front: 'Growth', bio: 'Lidera a frente comercial. Estrutura ofertas, define canais de aquisição e organiza o processo de vendas, da primeira conversa com o cliente ao acompanhamento das propostas.' },
  { name: 'Arthur Peixoto', front: 'Labs', bio: 'Lidera a frente de tecnologia. Desenvolve sites, sistemas e automações para captar clientes e organizar operações. Conduz os projetos digitais da definição do escopo à implementação e aos testes.' },
];

export const questions = [
  ['A ARVO atende projetos na fase de ideia?', 'Sim. Você pode iniciar a conversa com uma ideia ou com um negócio em operação. Conte o que quer construir ou melhorar e em que fase está.'],
  ['Posso contratar uma frente diretamente?', 'Sim. Você pode conversar diretamente sobre Oferta ou Digital, sem começar pelo Diagnóstico, ou combinar serviços em uma proposta.'],
  ['Como são definidos prazo e investimento?', 'Depois da conversa inicial, a proposta identifica o responsável, as entregas, os materiais necessários, o prazo, o investimento e os pontos de revisão.'],
  ['Quem toma as decisões e cuida da gestão financeira?', 'As decisões sobre sua marca e a gestão financeira seguem com você. A ARVO orienta as decisões de negócio e executa as atividades contratadas.'],
  ['Como funcionam suporte, cancelamento e reembolso?', 'A proposta e o contrato informam as condições de suporte, cancelamento e reembolso.'],
];
