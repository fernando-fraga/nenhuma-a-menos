import type { Acontecimento } from './tipos';
import { fotos } from './fotos';

/**
 * Acontecimentos da linha do tempo.
 *
 * A ordem na tela segue o campo `ordenacao`, não a ordem deste arquivo.
 * Para incluir um acontecimento, adicione um objeto. O marco é deduzido pelo ano,
 * a menos que `marco` seja informado.
 *
 * Fonte "Base inicial do projeto" = dados de docs/referencias/projeto.md, seção 7.
 * Segundo o próprio briefing, eles ainda precisam ser confrontados com os documentos.
 */
const BASE = 'Base inicial do projeto (a confrontar com documentos)';

export const acontecimentos: Acontecimento[] = [
  // ——— A vida de Luana ———
  {
    id: 'nascimento',
    ordenacao: '1981-11-12',
    exibicao: '12 de novembro de 1981',
    titulo: 'Nascimento',
    descricao:
      'Luana nasce em 12 de novembro, dois dias após a morte de seu pai, Luis, assassinado em São Paulo.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'infancia',
    ordenacao: '1982-01-01',
    exibicao: 'Década de 1980',
    titulo: 'Infância',
    descricao: 'Passa a infância em situação de pobreza, sob os cuidados da mãe, Eurípedes.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'adolescencia',
    ordenacao: '1995-01-01',
    exibicao: 'Década de 1990',
    titulo: 'Adolescência',
    descricao:
      'Em Ribeirão Preto, aproxima-se de grupos de garotas e é apreendida por roubos. Passa pela Febem entre os 15 e os 17 anos.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'sistema-prisional',
    ordenacao: '1997-06-01',
    exibicao: '1997',
    titulo: 'Primeiro contato com o sistema prisional',
    descricao: 'É acusada de roubo e porte ilegal de armas e conhece o sistema prisional pela primeira vez.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'penitenciaria',
    ordenacao: '2003-01-01',
    exibicao: '2003',
    titulo: 'Penitenciária Feminina da Capital',
    descricao: 'Volta a ser detida, desta vez na Penitenciária Feminina da Capital, em São Paulo.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'trabalho',
    ordenacao: '2006-01-01',
    exibicao: '2006',
    titulo: 'Trabalho e novos caminhos',
    descricao: 'Deixa a prisão e passa a trabalhar como faxineira, garçonete e vendedora.',
    periodo: 'vida',
    fonte: BASE,
    nota: 'Divergência: um vídeo da planilha (nº 10) indica saída da prisão em 2009.',
  },
  {
    id: 'formacao',
    ordenacao: '2009-01-01',
    exibicao: '2009',
    titulo: 'Formação e conquistas',
    descricao: 'Conclui o ensino médio e tira sua carteira de motorista.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'arte',
    ordenacao: '2010-01-01',
    exibicao: '2010',
    titulo: 'Arte e expressão',
    descricao:
      'Participa de um projeto de produção artística no cárcere. Um desenho seu é publicado no livro "O Direito do Olhar".',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'pai',
    ordenacao: '2013-01-01',
    exibicao: '2013',
    titulo: 'A memória de seu pai',
    descricao: 'Ajuda a localizar o túmulo do pai, morto em 1981.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'motocicleta',
    ordenacao: '2014-01-01',
    exibicao: '2014',
    titulo: 'Uma conquista pessoal',
    descricao: 'Compra uma motocicleta com o dinheiro do trabalho em bufês.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'abordagens',
    ordenacao: '2015-01-01',
    exibicao: '2015',
    titulo: 'Abordagens policiais',
    descricao: 'Passa a ser abordada sucessivas vezes pela polícia ao pilotar sua motocicleta.',
    periodo: 'vida',
    fonte: BASE,
  },
  {
    id: 'violencia',
    ordenacao: '2016-04-08',
    exibicao: '8 de abril de 2016',
    titulo: 'Violência policial',
    descricao:
      'Perto de casa, no Jardim Paiva II, zona norte de Ribeirão Preto, Luana é abordada por três policiais militares enquanto levava o filho a uma aula. Segundo a família, ela pediu para ser revistada por uma policial mulher e foi brutalmente espancada.',
    periodo: 'vida',
    fonte: BASE,
    referencias: [
      {
        rotulo: 'Gender and Racial Violence Against Afro-Brazilian LGBTQ+ Women (Oxford Research Encyclopedia)',
        url: 'https://doi.org/10.1093/acrefore/9780190228637.013.1700',
      },
      {
        rotulo: 'Ponte Jornalismo: a história de Luana',
        url: 'https://ponte.org/a-historia-de-luana-mae-negra-pobre-e-lesbica-ela-morreu-apos-ser-espancada-por-tres-pms/',
      },
    ],
  },
  {
    id: 'falecimento',
    ordenacao: '2016-04-13',
    exibicao: '13 de abril de 2016',
    titulo: 'Falecimento',
    descricao:
      'Após cinco dias internada, Luana morre em decorrência das agressões sofridas. Tinha 34 anos.',
    periodo: 'memoria',
    transicao: true,
    fotos: [fotos.luanaDiploma],
    fonte: BASE,
  },

  // ——— Após a morte de Luana ———
  {
    id: 'tribuna-livre',
    ordenacao: '2016-04-19',
    exibicao: '19 de abril de 2016',
    titulo: 'Roseli na Câmara Municipal',
    descricao:
      'Na Tribuna Livre da Câmara de Ribeirão Preto, Roseli Barbosa dos Reis, irmã de Luana, relata a violência sofrida pela irmã.',
    periodo: 'memoria',
    fonte: 'Vídeo "Tribuna Livre — Roseli Barbosa dos Reis", canal Beto Cangussu',
    referencias: [{ rotulo: 'Assistir ao vídeo', url: 'https://www.youtube.com/watch?v=krZ8116VoTE' }],
  },
  {
    id: 'denuncia',
    ordenacao: '2016-04-20',
    exibicao: 'Abril de 2016',
    titulo: 'Denúncia e repercussão',
    descricao:
      'A família denuncia o caso. A imprensa noticia a morte de Luana e os indícios de violência policial.',
    periodo: 'memoria',
    fotos: [fotos.jornalOab],
    fonte: BASE,
  },
  {
    id: 'ato-23-abril',
    ordenacao: '2016-04-23',
    exibicao: '23 de abril de 2016',
    titulo: 'Ato contra o racismo e a lesbofobia',
    descricao:
      'Na Esplanada do Teatro Pedro II, em Ribeirão Preto, movimentos de mulheres, coletivos negros e LGBT se reúnem "em defesa da vida".',
    periodo: 'memoria',
    fotos: [fotos.esplanadaCartazes],
    fonte: 'Cartaz de convocação do ato; vídeo do Blog O Calçadão',
    referencias: [{ rotulo: 'Vídeo do protesto (Blog O Calçadão)', url: 'https://www.youtube.com/watch?v=A6vDKs34ylA' }],
  },
  {
    id: 'mocao-27',
    ordenacao: '2016-04-27',
    exibicao: '27 de abril de 2016',
    titulo: '"Viva Luana!"',
    descricao:
      'Na Conferência LGBT, em Brasília, delegadas e delegados aprovam a moção nº 27, de repúdio à ação da Polícia Militar no caso de Luana.',
    periodo: 'memoria',
    fotos: [fotos.mocao27],
    fonte: 'Formulário da moção nº 27, Conferência LGBT, Brasília',
  },
  {
    id: 'ato-paulista',
    ordenacao: '2016-05-03',
    exibicao: '3 de maio de 2016',
    titulo: 'A Avenida Paulista pede justiça',
    descricao:
      'Em São Paulo, manifestantes ocupam a Avenida Paulista. O coletivo Sóelas convoca o ato "A carne mais marcada pelo sistema é a carne negra".',
    periodo: 'memoria',
    fonte: 'Ponte Jornalismo; Projeto 111',
    referencias: [
      { rotulo: 'Manifestantes pedem justiça para Luana (Ponte)', url: 'https://www.youtube.com/watch?v=kCatd3ys7PA' },
      { rotulo: '"A carne mais marcada pelo sistema é a carne negra" (Projeto 111)', url: 'https://www.youtube.com/watch?v=Cf4jgsNXCJc' },
    ],
  },
  {
    id: 'onu',
    ordenacao: '2016-05-10',
    exibicao: 'Maio de 2016',
    titulo: 'Repercussão internacional',
    descricao:
      'O inquérito é enviado à Justiça Militar. ONU Mulheres e o Alto Comissariado da ONU para os Direitos Humanos pedem uma investigação imparcial.',
    periodo: 'memoria',
    citacao: 'onu-2016',
    fonte: BASE,
  },
  {
    id: 'audiencia-publica',
    ordenacao: '2016-05-16',
    exibicao: '16 de maio de 2016',
    titulo: 'Audiência pública',
    descricao:
      'A Câmara Municipal de Ribeirão Preto realiza uma audiência pública sobre o caso, com entidades de direitos humanos, a OAB, a Polícia Militar, a família e a comunidade.',
    periodo: 'memoria',
    fonte: 'Câmara Municipal de Ribeirão Preto',
    referencias: [{ rotulo: 'Gravação da audiência', url: 'https://www.youtube.com/watch?v=TixZp68EZrw' }],
  },
  {
    id: 'caminhada-sp',
    ordenacao: '2016-05-28',
    exibicao: '28 de maio de 2016',
    titulo: 'Caminhada Lésbica e Bissexual',
    descricao:
      'Cerca de mil mulheres percorrem o centro de São Paulo na 14ª Caminhada Lésbica e Bissexual, que homenageia Luana. Roseli discursa.',
    periodo: 'memoria',
    citacao: 'caminhada-2016',
    fonte: 'Jck Mídia; Esquerda Diário',
    referencias: [{ rotulo: 'Vídeo da caminhada', url: 'https://www.youtube.com/watch?v=7GEsAFix-Gk' }],
  },
  {
    id: 'caminhada-rp',
    ordenacao: '2016-06-18',
    exibicao: '18 de junho de 2016',
    titulo: 'Caminhada em Ribeirão Preto',
    descricao:
      'Coletivos negros, LGBT e feministas organizam a Caminhada de Lésbicas e Bissexuais Negras e reivindicam que os policiais sejam julgados pela Justiça Comum.',
    periodo: 'memoria',
    fonte: 'Panfleto de convocação "Nenhuma Luana a Menos", concentração na Praça Sete de Setembro',
    provisorio: true,
    nota: 'O ano não aparece no panfleto. 18 de junho caiu num sábado em 2016, como diz o panfleto. Confirmar.',
  },
  {
    id: 'arquivamento',
    ordenacao: '2017-01-15',
    exibicao: 'Início de 2017',
    titulo: 'Arquivamento na Justiça Militar',
    descricao:
      'A Justiça Militar arquiva o caso. Após recurso, ele é enviado à Justiça Comum.',
    periodo: 'memoria',
    fonte: BASE,
    nota: 'Divergência: a base indica janeiro de 2017; o vídeo nº 10 da planilha indica 03/02/2017.',
  },
  {
    id: 'semana-unesp',
    ordenacao: '2017-06-13',
    exibicao: 'Junho de 2017',
    titulo: 'Uma semana com o nome de Luana',
    descricao:
      'A Unesp de Araraquara realiza a II Semana de Sexualidade e Gênero "Luana Barbosa dos Reis": cinco dias de debates, oficinas e atividades culturais.',
    periodo: 'memoria',
    fonte: 'Alma Preta Jornalismo',
    referencias: [{ rotulo: 'Reportagem em vídeo (Alma Preta)', url: 'https://www.youtube.com/watch?v=tQwv05DmXMk' }],
  },
  {
    id: 'centro-cidadania',
    ordenacao: '2017-09-06',
    exibicao: '2017',
    titulo: 'Um centro com o nome de Luana',
    descricao:
      'O Centro de Cidadania LGBT da Zona Norte de São Paulo, equipamento público municipal, leva o nome de Luana Barbosa dos Reis.',
    periodo: 'memoria',
    fonte: 'TV Omindaré',
    referencias: [{ rotulo: 'Vídeo sobre o Centro (TV Omindaré)', url: 'https://www.youtube.com/watch?v=IIARWKlMspA' }],
  },
  {
    id: 'inquerito',
    ordenacao: '2018-04-01',
    exibicao: 'Abril de 2018',
    titulo: 'Conclusão do inquérito',
    descricao:
      'A Polícia Civil conclui o inquérito e atribui aos policiais militares o crime de lesão corporal seguida de morte.',
    periodo: 'memoria',
    fonte: BASE,
  },
  {
    id: 'denuncia-mp',
    ordenacao: '2018-05-01',
    exibicao: 'Maio de 2018',
    titulo: 'Denúncia do Ministério Público',
    descricao:
      'O Ministério Público denuncia os policiais militares por homicídio qualificado. A Justiça nega o pedido de prisão preventiva.',
    periodo: 'memoria',
    fonte: BASE,
  },
  {
    id: 'primeira-audiencia',
    ordenacao: '2018-07-18',
    exibicao: 'Julho de 2018',
    titulo: 'Primeira audiência',
    descricao:
      'Acontece a primeira audiência do caso na Justiça de Ribeirão Preto. Em frente ao Fórum, um ato público faz vigília por justiça.',
    periodo: 'memoria',
    fonte: BASE,
    referencias: [{ rotulo: 'Registro do ato em frente ao Fórum (dOCUMENTAbr)', url: 'https://www.youtube.com/watch?v=JfcZ8zZ4sqc' }],
  },
  {
    id: 'depoimento',
    ordenacao: '2019-08-01',
    exibicao: 'Agosto de 2019',
    titulo: 'Depoimento dos policiais',
    descricao: 'Os policiais militares depõem e reafirmam a versão de legítima defesa.',
    periodo: 'memoria',
    fonte: BASE,
  },
  {
    id: 'juri-popular',
    ordenacao: '2020-02-22',
    exibicao: 'Fevereiro de 2020',
    titulo: 'Júri popular',
    descricao:
      'A Justiça decide que os policiais militares irão a júri popular por homicídio qualificado.',
    periodo: 'memoria',
    fonte: BASE,
    referencias: [
      {
        rotulo: 'g1 Ribeirão Preto e Franca',
        url: 'https://g1.globo.com/sp/ribeirao-preto-franca/noticia/2020/02/22/caso-luana-pms-acusados-de-espancamento-e-morte-irao-a-juri-popular-em-ribeirao-preto-sp.ghtml',
      },
    ],
  },
  {
    id: 'onu-2021',
    ordenacao: '2021-05-19',
    exibicao: 'Maio de 2021',
    titulo: 'A ONU pede informações',
    descricao:
      'A ONU pede ao governo brasileiro informações sobre a investigação. Em julho, o Alto Comissariado divulga o depoimento de Roseli, que segue buscando justiça.',
    periodo: 'memoria',
    fonte: 'SBT Ribeirão Preto; UN Human Rights',
    referencias: [
      { rotulo: 'SBT Verdade, 19/05/2021', url: 'https://www.youtube.com/watch?v=fb04q6UojqA' },
      { rotulo: 'Roseli dos Santos: Seeking justice (UN Human Rights)', url: 'https://www.youtube.com/watch?v=xOwEzmtIW8o' },
    ],
  },
  {
    id: 'tjsp',
    ordenacao: '2021-09-01',
    exibicao: 'Setembro de 2021',
    titulo: 'Decisão do TJ-SP',
    descricao:
      'O Tribunal de Justiça de São Paulo mantém o júri popular, mas desconsidera as qualificadoras do crime.',
    periodo: 'memoria',
    fonte: BASE,
    referencias: [
      {
        rotulo: 'Ponte Jornalismo',
        url: 'https://ponte.org/para-justica-pms-que-espancaram-mulher-negra-ate-a-morte-nao-agiram-com-crueldade/',
      },
    ],
  },
  {
    id: 'indenizacao',
    ordenacao: '2022-04-13',
    exibicao: 'Abril de 2022',
    titulo: 'Indenização à família',
    descricao: 'A Justiça condena o Estado de São Paulo a indenizar a família de Luana.',
    periodo: 'memoria',
    fonte: BASE,
    referencias: [
      {
        rotulo: 'ACidadeON Ribeirão Preto',
        url: 'https://www.acidadeon.com/ribeiraopreto/cotidiano/Estado-e-condenado-a-pagar-indenizacao-para-familia-de-Luana-Barbosa-20220413-0005.html',
      },
    ],
  },
  {
    id: 'sete-anos',
    ordenacao: '2023-04-13',
    exibicao: '13 de abril de 2023',
    titulo: 'Sete anos sem julgamento',
    descricao:
      'Sete anos depois, o caso segue sem julgamento e os policiais, em liberdade. A Coletiva Luana Barbosa, nascida com a luta por justiça, divulga um trecho do documentário "Eu sou a próxima".',
    periodo: 'memoria',
    citacao: 'coletiva-2023',
    fonte: 'Revista Afirmativa; Coletiva Luana Barbosa',
    referencias: [
      {
        rotulo: 'Revista Afirmativa',
        url: 'https://revistaafirmativa.com.br/assassinato-de-luana-barbosa-completa-7-anos-sem-julgamento-e-com-policiais-em-liberdade/',
      },
      { rotulo: 'Trecho de "Eu sou a próxima"', url: 'https://www.youtube.com/watch?v=5cnn71TYRa0' },
    ],
  },
  {
    id: 'hoje',
    ordenacao: '9999-12-31',
    exibicao: 'Dias atuais',
    titulo: 'A luta por justiça continua',
    descricao:
      'Pelas informações disponíveis até agora, o caso ainda aguarda o julgamento definitivo dos policiais militares.',
    periodo: 'memoria',
    marco: 'hoje',
    provisorio: true,
    nota: 'Confirmar a situação processual atual antes da publicação e atualizar este texto.',
  },
];
