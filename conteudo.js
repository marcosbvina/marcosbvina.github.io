// Textos e dados do site que mudam sempre. Depois de mexer: node ferramentas/checar.mjs
window.CONTEUDO = {
  perfil: {
    frase: 'Estudante de Ciências Contábeis na UNISUAM. Cuido da regularização e da rotina fiscal de quem é MEI.',
    whatsapp: '5521966288205',          // só números, com 55 e o DDD. Vazio: os botões levam ao fim da página
    mensagem: 'Olá, Marcos! Vim pelo seu site e preciso de ajuda com meu MEI.',
    instagram: 'marcosbvina',
    // endereço do programa que recebe e mostra as avaliações (ferramentas/avaliacoes.gs)
    avaliacoes: 'https://script.google.com/macros/s/AKfycbx-VJWzuf31sJCJag1Pty7GkAujDSIrGTpnUKMObBXR_gzKeYsI4omah1aoviR6ic5F0Q/exec'
  },

  // a cena tem quatro documentos desenhados: sempre quatro itens, nesta ordem
  servicos: {
    abertura: {titulo: 'Ser MEI dá mais papel do que parece.', texto: 'Cadastro, nota, guia do mês, declaração do ano. Quando um atrasa, os outros vêm atrás.'},
    itens: [
      {titulo: 'Regularização', texto: 'Vejo o que está pendente no seu CNPJ, explico o que significa e acerto o que ficou para trás.'},
      {titulo: 'Nota fiscal', texto: 'Deixo o seu cadastro no emissor pronto e cuido da emissão das notas para os seus clientes.'},
      {titulo: 'Guia mensal', texto: 'Emito o DAS e acompanho o vencimento, para o imposto do mês não virar dívida.'},
      {titulo: 'Declaração anual', texto: 'Reúno o faturamento do ano e entrego a DASN-SIMEI dentro do prazo.'}
    ],
    fim: {titulo: 'Tudo em dia, num lugar só.', texto: 'Você cuida do negócio. A papelada fica comigo.'}
  },

  // do mais antigo para o mais novo: marco novo entra no fim
  trajetoria: [
    {quando: 'Março de 2026', titulo: 'Entrada em Ciências Contábeis', texto: 'Começo da graduação no Centro Universitário Augusto Motta, a UNISUAM.'},
    {quando: '1º período', titulo: 'O projeto Formaliza', texto: 'Aprovado em todas as disciplinas do módulo de Empreendedorismo e Sustentabilidade, com 325 horas.'},
    {quando: 'Setembro de 2026', titulo: 'Começo do estágio: rotina fiscal de verdade', texto: 'Estagiário fiscal e contábil, na área em que quero me especializar.'},
    {quando: '2º período', titulo: 'A liderança do projeto CALEX', texto: 'Módulo de Ambiente Corporativo e Estrutura Organizacional.'}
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
