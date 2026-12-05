export type Style = 'anime' | 'blackgrey' | 'fineline'

export type Work = {
  id: string
  /** Personagem, como está na legenda do post. */
  title: string
  /** Obra de origem. */
  series: string
  styles: Style[]
  /** true só quando a legenda diz que a foto é da tatuagem cicatrizada. */
  healed?: boolean
  /** Lido da foto; vazio quando não dá para ter certeza. */
  bodyPart: string
  /** Data do post, quando conferida. */
  date?: string
  instagram: string
  /** Arquivos em /public/works: <slide>-640.webp e <slide>-1200.webp. A primeira é a capa. */
  slides: string[]
  note?: string
}

export const styleLabel: Record<Style, string> = {
  anime: 'Anime',
  blackgrey: 'Black & Grey',
  fineline: 'Fineline',
}

export const imgSrc = (slide: string, w: 640 | 1200 = 640) => `/works/${slide}-${w}.webp`
export const imgSrcSet = (slide: string) => `${imgSrc(slide, 640)} 640w, ${imgSrc(slide, 1200)} 1200w`

const ig = (path: string) => `https://www.instagram.com/felps_ink/${path}/`
const s = (id: string, n: number, cover = 1) => {
  const all = Array.from({ length: n }, (_, i) => `${id}-${i + 1}`)
  return [all[cover - 1], ...all.filter((_, i) => i !== cover - 1)]
}

// Posts reais do @felps_ink, baixados em 05/12/2026. Personagem e obra vêm da
// legenda; estilo e parte do corpo foram lidos das fotos e devem ser conferidos.
export const works: Work[] = [
  { id: 'DVRzBddEUTr', title: 'Jiraiya', series: 'Naruto', styles: ['anime'], bodyPart: 'Antebraço', instagram: ig('p/DVRzBddEUTr'), slides: s('DVRzBddEUTr', 3, 3) },
  { id: 'DUQunUBkRzF', title: 'Sung Jin-Woo', series: 'Solo Leveling', styles: ['anime'], bodyPart: 'Antebraço', instagram: ig('p/DUQunUBkRzF'), slides: s('DUQunUBkRzF', 4) },
  { id: 'DOMBW1OEbnW', title: 'Kakashi ANBU', series: 'Naruto', styles: ['anime'], bodyPart: 'Braço', instagram: ig('p/DOMBW1OEbnW'), slides: s('DOMBW1OEbnW', 3) },
  { id: 'DVdn472lq7D', title: 'Gogeta vs Broly', series: 'Dragon Ball', styles: ['anime', 'blackgrey'], bodyPart: 'Perna', instagram: ig('p/DVdn472lq7D'), slides: s('DVdn472lq7D', 3), note: 'Premiado na Expo Tattoo Milênio' },
  { id: 'DgdUnZOm6kt', title: 'Kakashi, Jiraiya e Gojo', series: 'Naruto · Jujutsu Kaisen', styles: ['anime', 'blackgrey'], bodyPart: 'Antebraço', date: '2026-12-02', instagram: ig('p/DgdUnZOm6kt'), slides: s('DgdUnZOm6kt', 3) },
  { id: 'DKpOvKXRBiX', title: 'Luffy Gear 4 Snakeman', series: 'One Piece', styles: ['anime', 'blackgrey'], bodyPart: 'Braço', instagram: ig('p/DKpOvKXRBiX'), slides: s('DKpOvKXRBiX', 5) },
  { id: 'DfkNNCjvVHE', title: 'Uchiha Itachi', series: 'Naruto', styles: ['anime'], bodyPart: 'Antebraço', date: '2026-11-10', instagram: ig('p/DfkNNCjvVHE'), slides: s('DfkNNCjvVHE', 1) },
  { id: 'DbEIvFkFtMT', title: 'Gohan SSJ2', series: 'Dragon Ball Z', styles: ['anime'], bodyPart: '', date: '2026-07-21', instagram: ig('p/DbEIvFkFtMT'), slides: s('DbEIvFkFtMT', 3) },
  { id: 'DDiNOz8Pghf', title: 'Minato Namikaze', series: 'Naruto', styles: ['anime', 'blackgrey'], bodyPart: 'Braço', instagram: ig('p/DDiNOz8Pghf'), slides: s('DDiNOz8Pghf', 3, 2) },
  { id: 'DP9WYlhEYI5', title: 'Levi Ackerman', series: 'Attack on Titan', styles: ['anime', 'fineline'], bodyPart: 'Perna', instagram: ig('p/DP9WYlhEYI5'), slides: s('DP9WYlhEYI5', 2) },
  { id: 'DV_ORfMli1S', title: 'Gohan Beast', series: 'Dragon Ball Super', styles: ['anime', 'blackgrey'], bodyPart: '', instagram: ig('p/DV_ORfMli1S'), slides: s('DV_ORfMli1S', 3, 3) },
  { id: 'DZ1DQLRFruO', title: 'Hatake Kakashi', series: 'Naruto', styles: ['anime', 'blackgrey'], bodyPart: 'Antebraço', date: '2026-06-20', instagram: ig('p/DZ1DQLRFruO'), slides: s('DZ1DQLRFruO', 3) },
  { id: 'DG8rGfHJCJB', title: 'Mirai Trunks', series: 'Dragon Ball Z', styles: ['anime', 'blackgrey'], bodyPart: 'Braço', instagram: ig('p/DG8rGfHJCJB'), slides: s('DG8rGfHJCJB', 3, 3) },
  { id: 'DYPjU1CuACB', title: 'Mikasa Ackerman', series: 'Attack on Titan', styles: ['anime'], bodyPart: '', date: '2026-05-12', instagram: ig('p/DYPjU1CuACB'), slides: s('DYPjU1CuACB', 1) },
  { id: 'DVV84i1FkhV', title: 'Gastly, Haunter e Gengar', series: 'Pokémon', styles: ['anime', 'blackgrey'], bodyPart: 'Antebraço', instagram: ig('p/DVV84i1FkhV'), slides: s('DVV84i1FkhV', 5, 2) },
  { id: 'DLS54WtJUrb', title: 'Chopper', series: 'One Piece', styles: ['anime', 'blackgrey'], bodyPart: '', instagram: ig('p/DLS54WtJUrb'), slides: s('DLS54WtJUrb', 3) },
  { id: 'DTNtYozkU7F', title: 'Braum', series: 'League of Legends', styles: ['blackgrey'], bodyPart: 'Antebraço', instagram: ig('p/DTNtYozkU7F'), slides: s('DTNtYozkU7F', 6) },
  { id: 'DYuZKgBlFpg', title: 'Gengar Nº094', series: 'Pokémon', styles: ['anime', 'blackgrey'], bodyPart: 'Antebraço', date: '2026-05-24', instagram: ig('p/DYuZKgBlFpg'), slides: s('DYuZKgBlFpg', 1) },
  { id: 'DGl5zuzpAoM', title: 'Meowth Nº0052', series: 'Pokémon', styles: ['anime', 'blackgrey'], bodyPart: '', instagram: ig('p/DGl5zuzpAoM'), slides: s('DGl5zuzpAoM', 1) },
  { id: 'DOObeEFEXiJ', title: 'King', series: 'Tekken', styles: ['blackgrey'], bodyPart: '', instagram: ig('p/DOObeEFEXiJ'), slides: s('DOObeEFEXiJ', 1) },
  { id: 'DSWDaiUDDIY', title: 'Angewomon', series: 'Digimon', styles: ['anime'], bodyPart: '', instagram: ig('p/DSWDaiUDDIY'), slides: s('DSWDaiUDDIY', 1) },
  { id: 'DF-1B3FJz1W', title: 'Marca da Maldição', series: 'Naruto', styles: ['anime'], bodyPart: 'Ombro', instagram: ig('p/DF-1B3FJz1W'), slides: s('DF-1B3FJz1W', 2) },
]

// Depoimentos reais (comentários de clientes ou avaliações do Google), com fonte.
// Vazio de propósito: a seção some até existir conteúdo verdadeiro.
/**
 * Comentários públicos dos próprios clientes nos posts das suas tatuagens (Instagram, lidos em 05/12/2026).
 * Texto mantido como escrito; só emojis e menções foram retirados. Nome = primeiro nome citado na legenda do Felps.
 * Antes de lançar, vale o Felps confirmar com cada cliente.
 */
export type Testimonial = { quote: string; author: string; workId: string; url: string }
export const testimonials: Testimonial[] = [
  { quote: 'Obrigado por representar tão bem o Amor e as lembranças felizes que eu tinha com ele. Você é o melhor!', author: 'Pedro', workId: 'DVRzBddEUTr', url: ig('p/DVRzBddEUTr') },
  { quote: 'Não tem palavra certa pra demonstrar o nível de satisfação irmão. Foda demais!!', author: 'Lucas', workId: 'DOMBW1OEbnW', url: ig('p/DOMBW1OEbnW') },
  { quote: 'Insano mano, a tattoo mais elogiada obrigado irmão qualidade nota 1.000000000 você é o melhor', author: 'Marcello', workId: 'DUQunUBkRzF', url: ig('p/DUQunUBkRzF') },
  { quote: 'As 17h mais rápidas da minha vida, até cochilo deu pra tirar', author: 'Gaba', workId: 'DVdn472lq7D', url: ig('p/DVdn472lq7D') },
]
