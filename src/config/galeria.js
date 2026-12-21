/* ===========================
   GALERIA: categorias, caminhos dos arquivos e seleção da home
   A lista de fotos e vídeos fica em galeria-itens.js
   =========================== */
import { galeria } from './galeria-itens';

const BASE = import.meta.env.BASE_URL;

export { galeria };

export const categoriasGaleria = [
  { id: 'todos', label: 'Tudo' },
  { id: 'jogos', label: 'Jogos' },
  { id: 'conquistas', label: 'Conquistas' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'videos', label: 'Vídeos' },
];

/* Caminhos dos arquivos de cada item */
export function arquivos(item) {
  if (item.tipo === 'video') {
    const poster = `${BASE}galeria/videos/${item.id}.webp`;
    return { src: `${BASE}galeria/videos/${item.id}.mp4`, poster, thumb: poster };
  }
  return { src: `${BASE}galeria/fotos/${item.id}.webp`, thumb: `${BASE}galeria/miniaturas/${item.id}.webp` };
}

/* Fotos escolhidas para a home: [id, colunas, linhas] no mosaico de 4 colunas */
export const selecaoHome = [
  ['foto-03', 2, 2], // equipe de uniforme verde
  ['video-01', 1, 2], // vídeo em loop (roda do time)
  ['foto-04', 1, 1], // alunos correndo atrás da bola
  ['foto-06', 1, 1], // aluno comemorando ajoelhado
  ['foto-01', 2, 1], // equipe bi-campeã
  ['foto-05', 1, 2], // troféus e medalhas
  ['foto-02', 1, 1], // arte bi-campeão
  ['foto-08', 2, 1], // comemoração com troféus
  ['foto-09', 1, 1], // abraço coletivo
];

/* Trecho curto e sem som do vídeo da home (toca em loop) */
export const previaHome = `${BASE}galeria/videos/video-01-previa.mp4`;

export const totalFotos = galeria.filter((i) => i.tipo === 'foto').length;
export const totalVideos = galeria.filter((i) => i.tipo === 'video').length;

export const porId = (id) => galeria.find((i) => i.id === id);

export function duracaoTexto(seg = 0) {
  const m = Math.floor(seg / 60);
  const s = String(Math.round(seg % 60)).padStart(2, '0');
  return `${m}:${s}`;
}
