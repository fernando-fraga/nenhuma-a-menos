import type { Fotografia } from './tipos';

/**
 * Seção "A história de Luana".
 *
 * PROVISÓRIO: rascunho escrito só com fatos que têm fonte nos materiais do projeto
 * (base de dados do briefing e trabalhos acadêmicos). O texto definitivo será feito
 * a partir de entrevistas, depoimentos e documentos da família.
 */
export const biografia = {
  titulo: 'Uma vida inteira',
  provisorio: true,

  abertura:
    'Luana Barbosa dos Reis nasceu em 12 de novembro de 1981, dois dias depois de seu pai, Luis, ser assassinado em São Paulo.',

  paragrafos: [
    'Cresceu em Ribeirão Preto, criada pela mãe, Eurípedes, em meio à pobreza. Foi uma mulher negra, lésbica e mãe, moradora do Jardim Paiva II, na periferia da zona norte da cidade.',
    'A adolescência e a juventude foram atravessadas pelo sistema de punição: passou pela Febem e, já adulta, pela prisão. Essas passagens fazem parte de sua história, mas não a resumem.',
    'Ao sair, trabalhou como faxineira, garçonete, vendedora e em bufês. Em 2009, concluiu o ensino médio e tirou a carteira de motorista. Ainda no cárcere, participou de um projeto de produção artística, e um de seus desenhos foi publicado no livro "O Direito do Olhar".',
    'Em 2013, ajudou a encontrar o túmulo do pai que não chegou a conhecer. Em 2014, com o dinheiro do próprio trabalho, comprou a motocicleta com que levava o filho às aulas.',
  ],

  fecho: 'É essa mulher, com a sua história inteira, que este memorial quer lembrar.',

  fontes: [
    'Base de dados inicial do projeto (a confrontar com documentos)',
    'Gender and Racial Violence Against Afro-Brazilian LGBTQ+ Women, Oxford Research Encyclopedia',
  ],

  /** Espaços reservados para materiais que ainda serão enviados. */
  pendentes: {
    depoimento: {
      rotulo: 'Depoimento de familiar',
      descricao: 'Espaço reservado para um depoimento da família de Luana, com autorização.',
    },
    desenho: {
      alt: 'Desenho de Luana publicado no livro "O Direito do Olhar".',
      legenda: 'Desenho de Luana',
      provisoria: true,
    } satisfies Fotografia,
  },
};
