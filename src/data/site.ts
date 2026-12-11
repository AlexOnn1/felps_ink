// Fatos reais, tirados do Instagram (05/12/2026), do Linktree e da ficha do Google Maps
// que o Linktree aponta (11/12/2026).
// Nada aqui pode ser inventado: números, depoimentos e preços só entram com fonte.
export const site = {
  name: 'Felps Ink',
  city: 'Maceió - AL',
  bioClaim: 'O tatuador mais bem avaliado de Alagoas',
  instagram: { handle: '@felps_ink', url: 'https://www.instagram.com/felps_ink/' },
  booking: { handle: '@ink.felps', url: 'https://www.instagram.com/ink.felps/' },
  followers: '15,7 mil',
  agenda: { open: true, label: 'Janeiro' },
  linktree: 'https://linktr.ee/Felps_ink',
  googleReviews: 'https://g.page/r/CVa-VUlaTPSoEBM/review',
  maps: 'https://maps.app.goo.gl/xXiNuxsozqC9vUyg7',
  // Ficha do Google: nota e nº de avaliações conferidos em 11/12/2026. Atualizar antes de enviar.
  google: { rating: '5,0', reviews: 491 },
  whatsapp: '5582988949137',
  phone: '(82) 98894-9137',
  tiktok: { handle: '@felps.ink', url: 'https://www.tiktok.com/@felps.ink' },
  telegram: { handle: 'Felps_Ink', url: 'https://t.me/Felps_Ink' },
  address: {
    street: 'R. Eng. Mário de Gusmão, 90 · Sala 810',
    district: 'Ponta Verde, Maceió - AL',
    zip: '57035-000',
  },
  // Recado do Felps para a seção Sobre, com as palavras dele. Enquanto for null,
  // o site mostra um espaço reservado (tracejado) para pedir a frase a ele.
  authorNote: null as string | null,
  hours: [
    ['Seg a sex', '10h às 18h'],
    ['Sábado', '10h às 14h'],
    ['Domingo', 'Fechado'],
  ],
} as const

export function whatsappLink(text: string) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}
