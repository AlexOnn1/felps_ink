// Fatos reais, tirados do Instagram e do Linktree do Felps (05/12/2026).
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
  // TODO(Alex): número de WhatsApp com DDI e DDD, só dígitos. Ex.: 5582999999999
  whatsapp: '',
} as const

export function whatsappLink(text: string) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}
