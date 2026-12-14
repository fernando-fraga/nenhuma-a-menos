import { fotos } from './fotos';

/**
 * Seção "A luta por justiça continua".
 * Todas as fotos desta seção são exibidas em preto e branco (posteriores à morte de Luana).
 */
export const mobilizacao = {
  titulo: 'A luta por justiça continua',
  abertura:
    'Desde abril de 2016, a família de Luana, coletivos de mulheres negras e lésbicas e movimentos de direitos humanos mantêm viva a sua memória e cobram justiça.',

  /** Fotografia principal da seção. */
  destaque: fotos.faixaNenhuma,

  /** Fotografias do ensaio visual, na ordem de exibição. */
  galeria: [
    fotos.caminhadaRua,
    fotos.falaCoreto,
    fotos.naoEsquecemos,
    fotos.spPunhos,
    fotos.dancaRua,
    fotos.lembraremos,
    fotos.chaoJustica,
    fotos.spRoda,
  ],

  /** Citação em destaque (id em citacoes.ts). */
  citacao: 'coletiva-2023',

  chamada: {
    titulo: 'A nossa luta não pode parar',
    texto:
      'A vaquinha organizada pelo movimento ajuda a garantir transporte e presença popular durante o julgamento dos policiais.',
    botao: 'Saiba como ajudar',
    apoio: 'Ajude o movimento a estar presente no julgamento.',
  },
};
