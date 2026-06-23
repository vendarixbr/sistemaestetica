import type { LandingCopy, LinktreeCopy } from './types'

export const defaultLandingCopy: LandingCopy = {
  meta: {
    title: 'Meu Site',
    description: 'Bem-vindo ao meu site.',
  },
  navbar: {
    brand: 'Meu Site',
  },
  hero: {
    headline: 'Título Principal da Sua Página',
    subheadline:
      'Escreva aqui uma frase de impacto que convença o visitante a tomar uma ação.',
    ctaText: 'Fale Conosco',
    whatsapp: 'https://wa.me/5511999999999',
  },
  differentials: [
    { icon: 'star', title: 'Experiência', value: '10', unit: 'anos' },
    { icon: 'users', title: 'Clientes', value: '500', unit: '+' },
    { icon: 'award', title: 'Avaliação', value: '5,0', unit: '⭐' },
    { icon: 'clock', title: 'Atendimento', value: 'Seg–Sex', unit: '09h–18h' },
  ],
  about: {
    title: 'Sobre Mim',
    text: 'Conte a sua história aqui. Fale sobre sua experiência, formação e o que te diferencia dos demais profissionais da sua área. Este texto aparecerá ao lado da sua foto.',
  },
  services: [
    { title: 'Serviço 1', description: 'Descreva o primeiro serviço que você oferece.' },
    { title: 'Serviço 2', description: 'Descreva o segundo serviço que você oferece.' },
    { title: 'Serviço 3', description: 'Descreva o terceiro serviço que você oferece.' },
  ],
  testimonials: [
    {
      name: 'Maria Silva',
      text: 'Excelente profissional! Me senti muito bem atendida e o resultado superou minhas expectativas.',
      rating: 5,
      role: 'Cliente',
    },
    {
      name: 'João Souza',
      text: 'Atendimento impecável, muito atencioso e competente. Super recomendo!',
      rating: 5,
      role: 'Cliente',
    },
  ],
  faq: [
    {
      question: 'Como funciona o atendimento?',
      answer: 'Descreva aqui como funciona o seu processo de atendimento do início ao fim.',
    },
    {
      question: 'Quais são as formas de pagamento?',
      answer: 'Informe aqui as formas de pagamento aceitas (cartão, PIX, boleto, etc.).',
    },
    {
      question: 'Atende em qual região?',
      answer: 'Informe aqui sua localização e área de atuação.',
    },
  ],
  location: {
    address: 'Rua Exemplo, 123 — Bairro, Cidade – Estado',
    mapUrl: 'https://www.google.com/maps?q=São+Paulo,+SP&output=embed',
  },
  contact: {
    phone: '(11) 99999-9999',
    email: 'contato@exemplo.com',
    whatsapp: 'https://wa.me/5511999999999',
    hours: 'Seg a Sex · 09h–18h',
  },
}

export const defaultLinktreeCopy: LinktreeCopy = {
  name: 'Meu Nome',
  bio: 'Sua bio aqui — algumas palavras sobre você ou sua marca.',
  primaryColor: '#7C3AED',
  bgColor: '#0F0F0F',
  links: [
    { title: 'Meu Site', url: 'https://example.com', icon: 'globe' },
    { title: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    { title: 'WhatsApp', url: 'https://wa.me/5511999999999', icon: 'message-circle' },
  ],
}
