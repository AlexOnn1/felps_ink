export type Style = 'anime' | 'blackgrey' | 'fineline'

export type Work = {
  id: string
  /** Personagem ou obra. Vazio até a legenda real ser confirmada. */
  title: string
  /** Vazio até o estilo ser confirmado pela legenda/destaque. */
  style?: Style
  healed?: boolean
  bodyPart: string
  date: string
  instagram: string
  /** Caminho em /public/works (WebP/AVIF 4:5). Vazio = foto pendente. */
  src?: string
  video?: string
}

export const styleLabel: Record<Style, string> = {
  anime: 'Anime',
  blackgrey: 'Black & Grey',
  fineline: 'Fineline',
}

// Posts reais do @felps_ink (links e datas conferidos em 05/12/2026).
// Estilo, cicatrizada, local do corpo e foto entram quando o Alex enviar
// os arquivos; nada disso é chutado.
const ig = (path: string) => `https://www.instagram.com/felps_ink/${path}/`

export const works: Work[] = [
  { id: 'DgkOrWXu0ab', title: '', bodyPart: '', date: '2026-12-05', instagram: ig('reel/DgkOrWXu0ab') },
  { id: 'DgdUnZOm6kt', title: '', bodyPart: '', date: '2026-12-02', instagram: ig('p/DgdUnZOm6kt') },
  { id: 'DgbIDCovngH', title: '', bodyPart: '', date: '2026-12-01', instagram: ig('reel/DgbIDCovngH') },
  { id: 'DfkNNCjvVHE', title: '', bodyPart: '', date: '2026-11-10', instagram: ig('p/DfkNNCjvVHE') },
  { id: 'DbEIvFkFtMT', title: '', bodyPart: '', date: '2026-07-21', instagram: ig('p/DbEIvFkFtMT') },
  { id: 'DalAU-TB37u', title: '', bodyPart: '', date: '2026-07-09', instagram: ig('reel/DalAU-TB37u') },
  { id: 'DZ1DQLRFruO', title: '', bodyPart: '', date: '2026-06-20', instagram: ig('p/DZ1DQLRFruO') },
  { id: 'DY-zcqPhaS8', title: '', bodyPart: '', date: '2026-05-30', instagram: ig('reel/DY-zcqPhaS8') },
  { id: 'DYuZKgBlFpg', title: '', bodyPart: '', date: '2026-05-24', instagram: ig('p/DYuZKgBlFpg') },
  { id: 'DYPjU1CuACB', title: '', bodyPart: '', date: '2026-05-12', instagram: ig('p/DYPjU1CuACB') },
  { id: 'DYHysBxBPvu', title: '', bodyPart: '', date: '2026-05-09', instagram: ig('reel/DYHysBxBPvu') },
  { id: 'DX2YXaOtHnH', title: '', bodyPart: '', date: '2026-05-02', instagram: ig('reel/DX2YXaOtHnH') },
]

// Depoimentos reais (prints do destaque "Feedback" ou avaliações do Google).
// Vazio de propósito: a seção some até existir conteúdo verdadeiro.
export const testimonials: { quote: string; author: string; source: string }[] = []
