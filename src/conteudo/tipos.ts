/**
 * Tipos do conteúdo do memorial.
 *
 * O conteúdo (textos, datas, fotos, referências e links) fica nos arquivos desta pasta,
 * separado dos componentes visuais. Para atualizar o site, normalmente basta editar
 * os arquivos de dados; a interface se ajusta sozinha.
 */
import type { ImageMetadata } from 'astro';

/** Período narrativo: a vida de Luana ou a memória e a luta após sua morte. */
export type Periodo = 'vida' | 'memoria';

/** Referência externa: reportagem, vídeo, documento, publicação. */
export interface Referencia {
  rotulo: string;
  url?: string;
}

export interface Fotografia {
  /** Arquivo importado de src/assets. Ausente = imagem provisória (placeholder). */
  src?: ImageMetadata;
  /** Texto alternativo: descreve o que se vê na imagem. */
  alt: string;
  /** Legenda curta mostrada junto à imagem. */
  legenda?: string;
  /** Autoria / crédito fotográfico. */
  credito?: string;
  /** Quando true, a imagem é provisória e deve ser substituída. */
  provisoria?: boolean;
  /** Ponto da imagem que fica à vista quando ela é recortada (CSS object-position). */
  posicao?: string;
}

export interface Citacao {
  id: string;
  texto: string;
  autor: string;
  contexto?: string;
  data?: string;
  fonte: string;
  url?: string;
}

export interface Marco {
  id: string;
  /** Rótulo no indicador de progresso. */
  rotulo: string;
  /** Ano a partir do qual os acontecimentos pertencem a este marco. */
  aPartirDe: number;
}

export interface Acontecimento {
  id: string;
  /** Data de ordenação no formato AAAA-MM-DD (use 01 quando dia/mês forem desconhecidos). */
  ordenacao: string;
  /** Data ou período como aparece na tela. */
  exibicao: string;
  titulo: string;
  descricao: string;
  periodo: Periodo;
  /** Marca a passagem da vida para a memória (13 de abril de 2016). */
  transicao?: boolean;
  /** Marco relacionado. Se omitido, é deduzido pelo ano da data de ordenação. */
  marco?: string;
  fotos?: Fotografia[];
  /** id de uma citação em citacoes.ts */
  citacao?: string;
  fonte?: string;
  referencias?: Referencia[];
  /** Observação editorial interna (não aparece no site). */
  nota?: string;
  /** Conteúdo que ainda precisa de confirmação: aparece com marcação de provisório. */
  provisorio?: boolean;
}

export type TipoPublicacao =
  | 'livro'
  | 'capitulo'
  | 'artigo'
  | 'tese'
  | 'dissertacao'
  | 'trabalho-academico'
  | 'reportagem'
  | 'documentario'
  | 'verbete'
  | 'outra';

export interface Publicacao {
  id: string;
  titulo: string;
  autores?: string[];
  ano?: number;
  tipo: TipoPublicacao;
  descricao: string;
  capa?: Fotografia;
  referencia?: string;
  /** Endereço público. Sem ele, o botão "Acessar publicação" não aparece. */
  url?: string;
  /** Trecho da publicação que menciona Luana. */
  trecho?: string;
  /** A publicação trata diretamente do caso (true) ou o cita de passagem. */
  central?: boolean;
}
