/**
 * Registro das fotografias usadas no memorial.
 *
 * Origem: apresentação "Luana - Fotos - Videos.pptx" (ver docs/analise-inicial.md, seção 2).
 * As imagens posteriores à morte de Luana são exibidas em preto e branco pela interface;
 * os arquivos são mantidos com as cores originais.
 *
 * CRÉDITOS: a autoria da maior parte das fotos ainda não foi identificada. Preencha `credito`
 * assim que confirmada, e confirme também as autorizações de uso.
 */
import type { Fotografia } from './tipos';

import esplanadaCartazes from '../assets/acervo/ato-2016-04-23/cartazes-esplanada.jpg';
import amorEterno from '../assets/acervo/ato-2016-04-23/camisetas-amor-eterno.jpg';
import marchaFunebre from '../assets/acervo/ato-2016-04-23/marcha-funebre.jpg';
import vigilia from '../assets/acervo/ato-2016-04-23/vigilia-direitos-das-mulheres.jpg';
import cartazesEscadaria from '../assets/acervo/ato-2016-04-23/cartazes-escadaria.jpg';
import justicaPorLuana from '../assets/acervo/ato-2016-04-23/justica-por-luana.jpg';

import faixaNenhuma from '../assets/acervo/mobilizacao/faixa-nenhuma-luana-a-menos.jpg';
import caminhadaRua from '../assets/acervo/mobilizacao/caminhada-rua.jpg';
import caminhadaAvenida from '../assets/acervo/mobilizacao/caminhada-avenida.jpg';
import faixaLuana from '../assets/acervo/mobilizacao/faixa-luana.jpg';
import chaoJustica from '../assets/acervo/mobilizacao/chao-justica-comum-ja.jpg';
import estadoGenocida from '../assets/acervo/mobilizacao/estado-genocida.jpg';
import falaCoreto from '../assets/acervo/mobilizacao/fala-no-coreto.jpg';
import performanceCoreto from '../assets/acervo/mobilizacao/performance-coreto.jpg';
import cartazTrabalhadora from '../assets/acervo/mobilizacao/cartaz-trabalhadora-da-periferia.jpg';
import naoEsquecemos from '../assets/acervo/mobilizacao/nao-esquecemos.jpg';
import dancaRua from '../assets/acervo/mobilizacao/danca-na-rua.jpg';
import bandeiraRua from '../assets/acervo/mobilizacao/bandeira-na-rua.jpg';
import presenteEscadaria from '../assets/acervo/mobilizacao/luana-presente-escadaria.jpg';
import spPunhos from '../assets/acervo/mobilizacao/sp-punhos-erguidos.jpg';
import spGrito from '../assets/acervo/mobilizacao/sp-grito.jpg';
import spAbraco from '../assets/acervo/mobilizacao/sp-abraco.jpg';
import spRoda from '../assets/acervo/mobilizacao/sp-roda.jpg';
import lembraremos from '../assets/acervo/mobilizacao/cartaz-lembraremos-de-voce.jpg';

import mocao27 from '../assets/acervo/documentos/mocao-27-conferencia-lgbt.png';
import jornalOab from '../assets/acervo/documentos/jornal-a-cidade-oab.jpg';

const CREDITO_A_CONFIRMAR = 'Autoria a confirmar';

export const fotos = {
  /**
   * PROVISÓRIO: fotografia de Luana segurando seu diploma.
   * Substitua por: src: import da foto original (ex.: '../assets/luana/diploma.jpg').
   */
  luanaDiploma: {
    alt: 'Luana Barbosa dos Reis segurando seu diploma.',
    legenda: 'Luana em sua formatura.',
    provisoria: true,
  },

  // Ato contra o racismo e a lesbofobia — Ribeirão Preto, 23/04/2016
  esplanadaCartazes: {
    src: esplanadaCartazes,
    alt: 'Mulheres em frente a um prédio histórico seguram cartazes com os dizeres "Ato contra o racismo" e "Justiça por Luana".',
    legenda: 'Ato contra o racismo e a lesbofobia, Ribeirão Preto, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },
  amorEterno: {
    src: amorEterno,
    alt: 'Mulheres com camisetas brancas estampadas com a foto de Luana e a frase "Amor eterno" caminham com cartazes pedindo justiça.',
    legenda: 'Familiares e amigas com camisetas em memória de Luana, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },
  marchaFunebre: {
    src: marchaFunebre,
    alt: 'Manifestantes erguem cartazes com os dizeres "A marcha fúnebre prossegue" e "Não à lesbofobia".',
    legenda: 'Ribeirão Preto, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },
  vigilia: {
    src: vigilia,
    alt: 'Faixa preta com a frase "Vigília em defesa dos direitos humanos das mulheres" à frente de uma multidão.',
    legenda: 'Vigília em defesa dos direitos humanos das mulheres, Ribeirão Preto, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },
  cartazesEscadaria: {
    src: cartazesEscadaria,
    alt: 'Cartazes de protesto enfileirados nos degraus de um prédio público, com frases contra o racismo e a lesbofobia.',
    legenda: 'Cartazes deixados nos degraus durante o ato, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },
  justicaPorLuana: {
    src: justicaPorLuana,
    alt: 'Uma jovem segura um cartaz com um desenho de Luana; ao lado, um homem veste camiseta com a frase "Justiça por Luana".',
    legenda: 'Ribeirão Preto, abril de 2016.',
    credito: CREDITO_A_CONFIRMAR,
  },

  // Mobilização — datas e locais a confirmar
  faixaNenhuma: {
    src: faixaNenhuma,
    alt: 'Manifestantes de camisetas amarelas seguram uma grande faixa preta com os dizeres "Nenhuma Luana a menos".',
    legenda: 'Faixa "Nenhuma Luana a menos", Ribeirão Preto.',
    credito: CREDITO_A_CONFIRMAR,
  },
  caminhadaRua: {
    src: caminhadaRua,
    alt: 'Caminhada ocupa uma rua residencial atrás da faixa "Nenhuma Luana a menos".',
    legenda: 'Caminhada pelas ruas de Ribeirão Preto.',
    credito: CREDITO_A_CONFIRMAR,
  },
  caminhadaAvenida: {
    src: caminhadaAvenida,
    alt: 'Vista ampla de uma caminhada com bandeiras e faixas ocupando uma avenida.',
    legenda: 'Caminhada em Ribeirão Preto.',
    credito: CREDITO_A_CONFIRMAR,
  },
  faixaLuana: {
    src: faixaLuana,
    alt: 'Faixa com o nome LUANA pintado em letras brancas sobre tecido preto, à frente de manifestantes.',
    legenda: 'Ribeirão Preto.',
    credito: CREDITO_A_CONFIRMAR,
  },
  chaoJustica: {
    src: chaoJustica,
    alt: 'Faixa estendida no chão com os dizeres "Nenhuma Luana a menos" e "Justiça comum já", cercada de cartazes.',
    legenda: 'A reivindicação de que o caso fosse julgado pela Justiça Comum.',
    credito: CREDITO_A_CONFIRMAR,
  },
  estadoGenocida: {
    src: estadoGenocida,
    alt: 'Cartazes no chão com as frases "Estado genocida" e "A cada 23 minutos um jovem negro é assassinado".',
    legenda: 'Cartazes do ato.',
    credito: CREDITO_A_CONFIRMAR,
  },
  falaCoreto: {
    src: falaCoreto,
    alt: 'Uma mulher idosa fala ao microfone diante de uma bandeira do arco-íris, vestindo camiseta amarela com o rosto de Luana.',
    legenda: 'Fala no coreto, Ribeirão Preto.',
    credito: CREDITO_A_CONFIRMAR,
  },
  performanceCoreto: {
    src: performanceCoreto,
    alt: 'Mulher de saia vermelha e blusa preta declama com força diante de outras artistas no coreto.',
    legenda: 'Performance artística durante o ato.',
    credito: CREDITO_A_CONFIRMAR,
  },
  cartazTrabalhadora: {
    src: cartazTrabalhadora,
    alt: 'Cartaz com desenho de Luana de capelo e os dizeres "Trabalhadora da periferia, lésbica, negra, mãe".',
    legenda: 'Cartaz em memória de Luana.',
    credito: CREDITO_A_CONFIRMAR,
  },
  naoEsquecemos: {
    src: naoEsquecemos,
    alt: 'Manifestantes erguem cartazes: "Não esquecemos Rafael, Cláudia, Amarildo, Luana" e "Ver o preto pobre, preso ou morto já é cultural".',
    legenda: 'Os nomes que não esquecemos.',
    credito: CREDITO_A_CONFIRMAR,
  },
  dancaRua: {
    src: dancaRua,
    alt: 'Mulheres com saias vermelhas dançam em roda no asfalto, cercadas por manifestantes sentados.',
    legenda: 'Dança no meio da rua durante a caminhada.',
    credito: CREDITO_A_CONFIRMAR,
  },
  bandeiraRua: {
    src: bandeiraRua,
    alt: 'Manifestantes sentados no asfalto ao redor de uma bandeira do arco-íris estendida.',
    legenda: 'Ocupação da rua.',
    credito: CREDITO_A_CONFIRMAR,
  },
  presenteEscadaria: {
    src: presenteEscadaria,
    alt: 'Cartaz com os dizeres "Luana presente! Mulher, negra, lésbica, periférica. Foi espancada e morta pela PM" nos degraus de um prédio público.',
    legenda: '"Luana presente!"',
    credito: CREDITO_A_CONFIRMAR,
  },
  spPunhos: {
    src: spPunhos,
    alt: 'Mulheres vestidas de preto, de costas, erguem os punhos em uma avenida de São Paulo.',
    legenda: 'São Paulo.',
    credito: CREDITO_A_CONFIRMAR,
  },
  spGrito: {
    src: spGrito,
    alt: 'Mulher negra de turbante grita em meio a uma multidão vestida de preto.',
    legenda: 'São Paulo.',
    credito: CREDITO_A_CONFIRMAR,
  },
  spAbraco: {
    src: spAbraco,
    alt: 'Multidão de mulheres se abraça e ergue os braços durante um ato.',
    legenda: 'São Paulo.',
    credito: CREDITO_A_CONFIRMAR,
  },
  spRoda: {
    src: spRoda,
    alt: 'Centenas de pessoas sentadas no asfalto formam uma grande roda em uma avenida.',
    legenda: 'São Paulo.',
    credito: CREDITO_A_CONFIRMAR,
  },
  lembraremos: {
    src: lembraremos,
    alt: 'Mulher de óculos e turbante segura um desenho de Luana com os dizeres "Luana, lembraremos de você com beleza sempre. Justiça já!".',
    legenda: '"Luana, lembraremos de você com beleza sempre."',
    credito: 'Elaine Campos (@elainecampos), a confirmar',
  },

  // Documentos
  mocao27: {
    src: mocao27,
    alt: 'Formulário de moção nº 27, com o título "Viva Luana!", aprovada na Conferência LGBT em Brasília em 27 de abril de 2016.',
    legenda: 'Moção nº 27, "Viva Luana!", Conferência LGBT, Brasília.',
  },
  jornalOab: {
    src: jornalOab,
    alt: 'Página do jornal A Cidade com a manchete "OAB quer PMs acusados pela morte de Luana afastados das ruas".',
    legenda: 'Jornal A Cidade, Ribeirão Preto, 2016.',
  },
} satisfies Record<string, Fotografia>;
