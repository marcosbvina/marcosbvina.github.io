// Textos e dados do site que mudam sempre. Depois de mexer: node ferramentas/checar.mjs
window.CONTEUDO = {
  perfil: {
    frase: 'Estudante de Ciências Contábeis na UNISUAM. Atuo na regularização e na rotina fiscal do MEI.',
    whatsapp: '5521966288205',          // só números, com 55 e o DDD. Vazio: os botões levam ao fim da página
    mensagem: 'Olá, Marcos! Vim pelo seu site e preciso de ajuda com meu MEI.',
    instagram: 'marcosbvina',
    // endereço do programa que recebe e mostra as avaliações (ferramentas/avaliacoes.gs)
    avaliacoes: 'https://script.google.com/macros/s/AKfycbx-VJWzuf31sJCJag1Pty7GkAujDSIrGTpnUKMObBXR_gzKeYsI4omah1aoviR6ic5F0Q/exec'
  },

  // a cena tem quatro documentos desenhados: sempre quatro itens, nesta ordem
  servicos: {
    abertura: {titulo: 'Ser MEI exige organização.', texto: 'Cadastro, nota fiscal, guia mensal e declaração anual têm regras e prazos próprios.'},
    itens: [
      {titulo: 'Regularização', texto: 'Identifico as pendências do seu CNPJ, explico cada uma delas e providencio a correção.'},
      {titulo: 'Nota fiscal', texto: 'Preparo o seu cadastro no emissor e realizo a emissão das notas para os seus clientes.'},
      {titulo: 'Guia mensal', texto: 'Emito o DAS e acompanho o vencimento, para evitar que o imposto do mês fique em atraso.'},
      {titulo: 'Declaração anual', texto: 'Reúno o faturamento do ano e entrego a DASN-SIMEI dentro do prazo.'}
    ],
    fim: {titulo: 'Obrigações organizadas e em dia.', texto: 'Você se dedica ao negócio. Eu acompanho a rotina fiscal.'}
  },

  // do mais antigo para o mais novo: marco novo entra no fim
  trajetoria: [
    {quando: 'Março de 2026', titulo: 'Ingresso no curso de Ciências Contábeis', texto: 'Início da graduação no Centro Universitário Augusto Motta (UNISUAM).'},
    {quando: '1º período', titulo: 'Projeto Formaliza', texto: 'Aprovação em todas as disciplinas do módulo de Empreendedorismo e Sustentabilidade, com carga horária de 325 horas.'},
    {quando: 'Setembro de 2026', titulo: 'Início do estágio fiscal e contábil', texto: 'Atuação na rotina fiscal, área em que pretendo me especializar.'},
    {quando: '2º período', titulo: 'Liderança do projeto CALEX', texto: 'Módulo de Ambiente Corporativo e Estrutura Organizacional.'}
  ],

  // horasTotais é o total registrado na faculdade; a lista mostra só as principais
  formacao: {
    horasTotais: 84.5,
    itens: [
      {nome: 'Enquadramento Tributário', horas: 10},
      {nome: 'Contabilidade Empresarial', horas: 10},
      {nome: 'Contabilidade Geral', horas: 2.5},
      {nome: 'Excel Básico e Intermediário', horas: 20},
      {nome: 'Fluência em Inteligência Artificial', horas: 10},
      {nome: 'Smart Summit 2026', horas: 10}
    ]
  }
};
