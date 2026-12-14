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

  /** Quem sustenta a luta. Cada item precisa de fonte. */
  frentes: [
    {
      nome: 'A família',
      texto:
        'A irmã de Luana, Roseli Barbosa dos Reis, levou o caso à Câmara de Ribeirão Preto, às ruas de São Paulo e às Nações Unidas.',
      fonte: 'Câmara Municipal de Ribeirão Preto; Esquerda Diário; UN Human Rights',
    },
    {
      nome: 'Coletiva Luana Barbosa',
      texto:
        'Nascida em 2016, em São Paulo, organiza rodas de conversa, festas e caravanas para levar mulheres às audiências em Ribeirão Preto. Produziu o documentário "Eu sou a próxima".',
      fonte: 'Coletiva Luana Barbosa; "Espaços físicos e afetivos do funk" (2021)',
    },
    {
      nome: 'Mulheres negras em caravana',
      texto:
        'Coletivos como o Adelinas e a Coletiva Luana Barbosa se juntaram para alugar transporte, acompanhar as audiências e fortalecer a família.',
      fonte: 'Descrição do vídeo da 2ª audiência de instrução do caso',
    },
    {
      nome: 'Memória em Ribeirão Preto',
      texto:
        'Coletivos da cidade criaram o Grupo de Estudos Luana Barbosa dos Reis: identidade, memória e cotidiano, com encontros abertos em praça pública.',
      fonte: '"Coletivos de mulheres negras no interior paulista"',
    },
  ],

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
    titulo: 'Esteja presente no julgamento',
    texto:
      'A vaquinha organizada pelo movimento ajuda a garantir transporte e presença popular durante o julgamento dos policiais.',
    botao: 'Saiba como ajudar',
  },
};
