/* ===========================
   PROJECT CONFIGURATION
   =========================== */

export const projectConfig = {
  name: 'Coração Valente - Escolinha de Futebol',
  version: '1.0.0',
  description: 'Site profissional da Escolinha de Futebol Coração Valente',
  
  // Informações da Empresa
  company: {
    name: 'Escolinha de Futebol Coração Valente',
    phone: '(11) 98765-4321',
    email: 'info@coracaovalente.com.br',
    address: 'Av. Principal, 1000 - São Paulo, SP',
    foundedYear: 2015,
    students: 500,
    championships: 50,
  },

  // Redes Sociais
  socialMedia: {
    facebook: 'https://facebook.com/coracaovalente',
    instagram: 'https://instagram.com/coracaovalente',
    whatsapp: 'https://wa.me/5511987654321',
    youtube: 'https://youtube.com/@coracaovalente',
  },

  // Categorias
  categories: [
    {
      id: 'mirim',
      name: 'Mirim',
      ageRange: '6-8 anos',
      price: 150,
      level: 'Iniciante',
      description: 'Iniciação ao futebol com foco na coordenação motora e diversão.',
      emoji: '🧒',
      color: 'linear-gradient(135deg, #fecaca, #fca5a5)',
    },
    {
      id: 'infantil',
      name: 'Infantil',
      ageRange: '9-11 anos',
      price: 180,
      level: 'Intermediário',
      description: 'Desenvolvimento técnico e tático com posicionamento.',
      emoji: '👦',
      color: 'linear-gradient(135deg, #fed7aa, #fdba74)',
    },
    {
      id: 'juvenil',
      name: 'Juvenil',
      ageRange: '12-17 anos',
      price: 220,
      level: 'Avançado',
      description: 'Treinamento intensivo com foco em competições profissionais.',
      emoji: '👨',
      color: 'linear-gradient(135deg, #bfdbfe, #93c5fd)',
    },
  ],

  // Horários
  schedule: {
    weekday: {
      start: '15:00',
      end: '20:00',
      days: 'Segunda a Sexta',
    },
    weekend: {
      start: '08:00',
      end: '17:00',
      days: 'Sábado e Domingo',
    },
  },

  // Navegação
  navigation: [
    { label: 'Home', href: '#hero' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Categorias', href: '#servicos' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ],

  // Cores
  colors: {
    primary: '#dc2626',
    primaryDark: '#991b1b',
    primaryLight: '#fecaca',
    secondary: '#1f2937',
    accent: '#0ea5e9',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
  },

  // Animações
  animations: {
    enabled: true,
    duration: 300,
  },

  // SEO
  seo: {
    title: 'Coração Valente - Escolinha de Futebol Profissional',
    description: 'Escolinha de futebol em São Paulo. Desenvolvemos talentos com técnica, tática e valores humanos. Categorias: Mirim, Infantil e Juvenil.',
    keywords: ['futebol', 'escolinha', 'esportes', 'treinamento', 'crianças', 'São Paulo'],
  },
};

export default projectConfig;
