/* ===========================
   CONFIGURAÇÃO DO PROJETO
   Edite aqui os dados da escolinha: o site inteiro lê deste arquivo.
   =========================== */

export const projectConfig = {
  name: 'Coração Valente - Escolinha de Futebol',
  version: '2.0.0',
  description: 'Site da Escolinha de Futebol Coração Valente',

  // Informações da escolinha
  company: {
    name: 'Escolinha de Futebol Coração Valente',
    shortName: 'Coração Valente',
    tagline: 'Associação Desportiva',
    phone: '(71) 99322-2791', // mesmo número do link do WhatsApp abaixo
    email: 'nandotudodeucerto@gmail.com',
    address: 'Rua Baixa de Santo Antônio, 213',
    reference: 'Perto da casa de materiais de construção',
    district: 'São Gonçalo - Salvador, BA - CEP 41185-270',
    foundedYear: 1999, // ano que aparece no escudo
    students: 500,
    championships: 50,
    instructors: 10,
  },

  // Redes sociais
  socialMedia: {
    facebook: 'https://facebook.com/coracaovalente',
    instagram: 'https://instagram.com/coracaovalente',
    whatsapp: 'https://wa.me/5571993222791', // o formulário "Agende sua avaliação" envia para este número
    youtube: 'https://youtube.com/@coracaovalente',
  },

  // Categorias
  categories: [
    {
      id: 'mirim',
      name: 'Mirim',
      ages: '6–8',
      ageRange: '6 a 8 anos',
      price: 50,
      level: 'Iniciante',
      description:
        'Iniciação ao futebol com foco na coordenação motora e diversão. Aprendizado dos fundamentos básicos.',
      theme: 'mirim',
    },
    {
      id: 'infantil',
      name: 'Infantil',
      ages: '9–11',
      ageRange: '9 a 11 anos',
      price: 50,
      level: 'Intermediário',
      description:
        'Desenvolvimento técnico e tático. Introdução a conceitos de posicionamento e jogo em equipe.',
      theme: 'infantil',
    },
    {
      id: 'juvenil',
      name: 'Juvenil',
      ages: '12–17',
      ageRange: '12 a 17 anos',
      price: 50,
      level: 'Avançado',
      description:
        'Treinamento intensivo com foco em competições. Preparação para seleções e oportunidades profissionais.',
      theme: 'juvenil',
    },
  ],

  // Horários dos treinos (um item por dia)
  schedule: [
    { day: 'Segunda-feira', time: '16h30' },
    { day: 'Quinta-feira', time: '17h30' },
    { day: 'Sábado', time: '15h30' },
  ],

  // Depoimentos
  testimonials: [
    {
      text: 'Meu filho transformou completamente desde que começou na Coração Valente. Não só melhorou suas habilidades no futebol, mas também ganhou confiança e amizades que levará para a vida toda.',
      name: 'Maria Santos',
      role: 'Mãe do aluno Lucas',
      initials: 'MS',
    },
    {
      text: 'Os instrutores são incríveis! Ensinam não apenas técnica de futebol, mas também trabalho em equipe, respeito e disciplina. Recomendo muito!',
      name: 'Pedro Costa',
      role: 'Aluno - Categoria Juvenil',
      initials: 'PC',
    },
    {
      text: 'Profissionalismo e dedicação. Essa é a marca da Coração Valente. Nosso filho está aprendendo com profissionais que realmente se importam.',
      name: 'Carlos Rocha',
      role: 'Pai do aluno Felipe',
      initials: 'CR',
    },
    {
      text: 'Já treinei em várias escolinhas, mas a qualidade do ensino aqui é superior. Os treinos são bem estruturados e os instrutores conhecem muito de futebol.',
      name: 'Ana Julia Silva',
      role: 'Aluna - Categoria Infantil',
      initials: 'AJ',
    },
  ],

  // Navegação
  navigation: [
    { label: 'Início', href: '#hero' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Categorias', href: '#categorias' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ],

  // Cores (tiradas do escudo)
  colors: {
    primary: '#09482d',
    primaryBright: '#1f9a5f',
    primaryDark: '#062b1b',
    accent: '#f4c542',
    white: '#ffffff',
  },
};

export const yearsOfHistory = () => new Date().getFullYear() - projectConfig.company.foundedYear;

export default projectConfig;
