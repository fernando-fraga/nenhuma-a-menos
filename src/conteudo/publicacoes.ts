import type { Publicacao, TipoPublicacao } from './tipos';

/**
 * Acervo: publicações que mencionam Luana Barbosa dos Reis ou têm seu caso como objeto.
 * Origem: aba "Trabalhos acadêmicos" da planilha "Memórias — Jamais Esqueceremos".
 *
 * PENDENTE: a planilha não informa autoria nem ano. Os campos `autores` e `ano` ficam vazios
 * até serem confirmados na fonte; não devem ser deduzidos.
 * O tipo foi inferido pela própria descrição do trabalho ("este artigo", "trabalho de conclusão
 * de curso"…). Itens sem essa indicação estão como "outra".
 * Fora do acervo, por falta de dados: "livro Interseccionalidade" (só o título na planilha).
 */

export const rotuloTipo: Record<TipoPublicacao, string> = {
  livro: 'Livro',
  capitulo: 'Capítulo de livro',
  artigo: 'Artigo',
  tese: 'Tese',
  dissertacao: 'Dissertação',
  'trabalho-academico': 'Trabalho acadêmico',
  reportagem: 'Reportagem',
  documentario: 'Documentário',
  verbete: 'Verbete de enciclopédia',
  outra: 'Produção acadêmica',
};

export const publicacoes: Publicacao[] = [
  // ——— Trabalhos sobre o caso ———
  {
    id: 'lesbianidades-enlutadas',
    titulo: 'Lesbianidades negras, periféricas e enlutadas em compromisso com a memória: o caso Luana Barbosa',
    tipo: 'trabalho-academico',
    central: true,
    descricao:
      'Acompanha a Coletiva Luana Barbosa para compreender as versões em disputa sobre o "caso Luana": o luto, o medo da repetição e os embates com as rotinas judiciárias.',
  },
  {
    id: 'abolicao-inacabada',
    titulo: 'O corpo negro como uma abolição inacabada',
    tipo: 'artigo',
    central: true,
    descricao:
      'Analisa o assassinato de Luana como expressão do genocídio antinegro contra corpos que não se conformam às normas de gênero, e a gestão da justiça no sistema criminal brasileiro.',
  },
  {
    id: 'analise-interseccional',
    titulo: 'Uma análise interseccional da morte: Luana Barbosa e a insubordinação às estruturas',
    tipo: 'artigo',
    central: true,
    descricao:
      'Lê a violência sofrida por Luana com lentes feministas e interseccionais e analisa como cinco periódicos brasileiros noticiaram sua morte.',
  },
  {
    id: 'antinegritude-territorio',
    titulo: 'Antinegritude, sexo/gênero e território: o caso Luana Barbosa dos Reis',
    tipo: 'outra',
    central: true,
    descricao: 'Trabalho dedicado ao caso de Luana. Resumo e referência completa a incluir.',
  },
  {
    id: 'eu-sou-a-proxima',
    titulo: 'Eu sou a próxima',
    autores: ['Coletiva Luana Barbosa'],
    tipo: 'documentario',
    central: true,
    descricao:
      'Documentário autônomo produzido pela Coletiva Luana Barbosa como forma de protesto, para chamar atenção para o caso de Luana e para outros lesbocídios noticiados em 2016.',
    url: 'https://www.youtube.com/watch?v=5cnn71TYRa0',
  },

  // ——— Trabalhos que discutem o caso ———
  {
    id: 'oxford-afro-brazilian-lgbtq',
    titulo: 'Gender and Racial Violence Against Afro-Brazilian LGBTQ+ Women',
    tipo: 'verbete',
    descricao:
      'Discute a violência de Estado contra mulheres LGBTQ+ afro-brasileiras e seu ativismo, e reconstitui em detalhe a abordagem que vitimou Luana.',
    url: 'https://doi.org/10.1093/acrefore/9780190228637.013.1700',
    trecho:
      'On April 8, 2016, Luana Barbosa dos Reis Santos, 34, left her home in the Jardim Paiva II neighborhood, north of Ribeirão Preto […] with her 14-year old son […] to take him to a computer class in the center of the city.',
  },
  {
    id: 'respeita-a-policia',
    titulo: '"Respeita a polícia": a violência policial como uma manifestação da violência contra mulheres no Brasil',
    autores: ['Daiane Carvalho'],
    ano: 2022,
    tipo: 'artigo',
    descricao:
      'Nascido de um trabalho de conclusão de curso na UFRGS, investiga as formas de violência praticadas por agentes do Estado contra mulheres, a partir de notícias, diante da insuficiência das estatísticas oficiais.',
    // Versão publicada na Revista Contraponto (UFRGS). O registro do TCC no LUME
    // (http://hdl.handle.net/10183/243142) não respondia em dezembro de 2026.
    url: 'https://seer.ufrgs.br/index.php/contraponto/article/view/129102',
    trecho:
      'A motivação da violência decorreu pela negação da vítima em ser revistada pelo policial homem.',
  },
  {
    id: 'funk-festas-lesbicas',
    titulo: 'Espaços físicos e afetivos do funk: o musicar local das festas lésbicas de São Paulo',
    tipo: 'artigo',
    ano: 2021,
    descricao:
      'Etnografia das festas lésbicas do centro de São Paulo. Registra o nascimento da Coletiva Luana Barbosa e as festas que financiaram as caravanas às audiências em Ribeirão Preto.',
    url: 'https://doi.org/10.11606/issn.2525-3123.gis.2021.175893',
  },
  {
    id: 'mulheres-negras-psicologia',
    titulo: 'Mulheres negras, violência de gênero e psicologia: caminhos reflexivos sobre a prática profissional',
    autores: ['Luíza Helena de Sousa Boretes'],
    ano: 2020,
    tipo: 'artigo',
    descricao:
      'Artigo teórico sobre a prática da psicologia diante da violência de gênero contra mulheres negras, a partir da Psicologia Afrocentrada.',
    url: 'https://repositorio.uniceub.br/items/d9626f85-723f-48e8-a0d6-282cdcbfb5db',
  },
  {
    id: 'coletivos-interior-paulista',
    titulo: 'Coletivos de mulheres negras no interior paulista: modos de mobilização, organização e ações',
    autores: ['Milena Bezerra de Oliveira'],
    ano: 2022,
    tipo: 'trabalho-academico',
    descricao:
      'Pesquisa sobre coletivos de mulheres negras em Araraquara, Bauru, Campinas e Ribeirão Preto. Registra o "Grupo de Estudos Luana Barbosa dos Reis: identidade, memória e cotidiano".',
    url: 'https://repositorio.unisagrado.edu.br/items/63101573-cc38-456e-ab91-2003aac812c5',
  },
  {
    id: 'forma-cidio',
    titulo: 'A forma-cídio e suas articulações morfológicas sob o ponto de vista da enunciação',
    autores: ['Thalita Nogueira Dias'],
    ano: 2019,
    tipo: 'artigo',
    descricao:
      'Estudo semântico de palavras como feminicídio e lesbocídio. Cita o caso de Luana como um dos que deram visibilidade ao termo lesbocídio.',
    url: 'https://periodicos.sbu.unicamp.br/ojs/index.php/lil/article/view/8657787',
  },
  {
    id: 'vive-em-mim-marielle',
    titulo: 'Vive em mim toda Marielle Franco: repressão, resistência, arqueopoesia e a materialidade das vivências de mulheres negras',
    tipo: 'artigo',
    descricao:
      'Observa a produção de materiais de memória e resistência após o assassinato de Marielle Franco. Nomeia Luana entre as mulheres negras mortas pela violência de Estado.',
    url: 'https://doi.org/10.11606/issn.2448-1750.revmae.2020.163772',
  },
  {
    id: 'ideologia-familista',
    titulo: 'Violência contra as mulheres, reação violenta ao gênero e ideologia de gênero familista',
    tipo: 'artigo',
    descricao:
      'Discute a reação ao conceito de gênero e as ameaças à Lei Maria da Penha e à lei do feminicídio.',
    url: 'https://civilistica.emnuvens.com.br/redc/article/view/403',
  },
  {
    id: 'movimentos-sociais-contemporaneos',
    titulo: 'Movimentos sociais contemporâneos',
    tipo: 'artigo',
    descricao:
      'Levantamento de dez anos (2008–2018) de teses e dissertações em antropologia sobre movimentos sociais urbanos, incluindo violência policial, gênero e movimento negro.',
    url: 'https://bibanpocs.emnuvens.com.br/revista/article/view/512',
  },
  {
    id: 'apreensao-em-flagrante',
    titulo: 'Violência na apreensão em flagrante e a dicotomia do sistema: uma discussão sobre as oitivas informais de adolescentes e as audiências de custódia',
    tipo: 'artigo',
    descricao:
      'Discute a violência policial no momento da apreensão e o papel das audiências de custódia na justiça juvenil.',
    url: 'https://www.e-publicacoes.uerj.br/index.php/revistaceaju/article/view/72119',
  },
  {
    id: 'diversidade-sexual-violencia',
    titulo: 'Diversidade sexual e de gênero e violência: situando reflexões e pesquisas',
    tipo: 'outra',
    descricao:
      'Situa três casos de violência letal em São Paulo, entre eles o de Luana, e destaca o papel das famílias e do movimento social na denúncia.',
  },
  {
    id: 'lesbianidades-politicas-publicas',
    titulo: 'Lesbianidades negras: da invisibilidade à luta por políticas públicas',
    tipo: 'artigo',
    descricao:
      'Reflexão histórica sobre a lesbofobia e a invisibilidade das mulheres lésbicas negras. Cita a Coletiva Luana Barbosa, fundada em 2016.',
  },
  {
    id: 'cultura-pulsao-psicanalise',
    titulo: 'Construções sobre a cultura e a pulsão nas situações de invisibilização e violência de mulheres lésbicas à luz da psicanálise',
    tipo: 'trabalho-academico',
    descricao:
      'Investiga a invisibilização e a violência contra mulheres lésbicas. O caso de Luana é um dos três analisados.',
  },
  {
    id: 'raca-interseccionalidade',
    titulo: 'Raça, interseccionalidade e violência: corpos e processos de subjetivação em mulheres negras e lésbicas',
    tipo: 'artigo',
    descricao:
      'Reflexão crítica sobre os modos de vida, os desafios e os enfrentamentos de mulheres negras e lésbicas no Brasil.',
  },
  {
    id: 'corpografias-raciais',
    titulo: 'Corpografias raciais: uma etnografia das captividades femininas negras em São Paulo',
    tipo: 'outra',
    descricao:
      'Etnografia sobre o aparato punitivista e o racismo antinegro nas experiências de mulheres negras no acesso à justiça em São Paulo.',
  },
  {
    id: 'retratos-tipograficos',
    titulo: 'Retratos tipográficos in memoriam: homenagem a dez vítimas do genocídio negro no Brasil',
    tipo: 'trabalho-academico',
    descricao:
      'Projeto de design com dez retratos tipográficos de pessoas negras vitimadas pela violência policial ou militar no Brasil, para que não sejam esquecidas.',
  },
  {
    id: 'cara-do-enquadro',
    titulo: 'A cara do enquadro: abordagem policial racializada e a juventude negra em Aracaju',
    tipo: 'trabalho-academico',
    descricao: 'Analisa a abordagem policial racializada e a percepção da juventude negra de Aracaju.',
  },
  {
    id: 'distincao-policial-militar',
    titulo: 'A "distinção policial militar": por uma compreensão da violência policial militar a partir da série "Black Mirror"',
    tipo: 'artigo',
    descricao: 'Discute o "senso de distinção" construído pela socialização militar dos policiais.',
  },
  {
    id: 'tinha-que-ser-preta',
    titulo: 'Tinha que ser preta: mulheres pretas, identidades e movimentos nas periferias de Franca (SP)',
    tipo: 'trabalho-academico',
    descricao:
      'Trabalho de conclusão de curso em Serviço Social sobre a construção de identidades e movimentos de cinco mulheres pretas em Franca.',
  },
  {
    id: 'emicida-mck',
    titulo: 'Emicida e MCK entre a rima e a luta: uma leitura do rap em Angola e no Brasil',
    tipo: 'outra',
    descricao: 'Lê as obras "Rap Crespo", de MCK, e "Ismália", de Emicida, por uma perspectiva decolonial.',
  },
  {
    id: 'ignorancia-branca',
    titulo: 'Ignorância branca e suas correlações com o racismo ambiental no Brasil',
    tipo: 'artigo',
    descricao: 'Relaciona a ignorância como fenômeno epistêmico às formas de vulnerabilização ambiental.',
  },
  {
    id: 'semana-mulheres-negras',
    titulo: 'Semana das Mulheres Negras: memória do projeto cultural',
    tipo: 'trabalho-academico',
    descricao: 'Memorial do projeto cultural Semana das Mulheres Negras, realizado em Salvador em 2019.',
    url: 'http://repositorio.ufba.br/ri/handle/ri/28402',
  },
  {
    id: 'lazer-turismo-travestis',
    titulo: 'Políticas públicas: lazer e turismo como instrumento de inserção social de travestis e transexuais em vulnerabilidade social',
    tipo: 'outra',
    descricao:
      'Analisa o abrigo Centro de Acolhida Especial Florescer, em São Paulo, e o uso do lazer e do turismo como ação educativa.',
  },
  {
    id: 'antigonas-afro-amerindias',
    titulo: 'A perseguição e o feminicídio político das Antígonas afro-ameríndias',
    tipo: 'outra',
    descricao: 'Resumo e referência completa a incluir.',
  },
];
