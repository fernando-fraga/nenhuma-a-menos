import type { Citacao } from './tipos';

/**
 * Citações usadas na narrativa. Toda citação precisa de autor e fonte verificáveis.
 * Não incluir declarações sem fonte correspondente.
 */
export const citacoes: Citacao[] = [
  {
    id: 'onu-2016',
    texto:
      'Emblemático da prevalência e gravidade da violência racista, de gênero e lesbofóbica no Brasil.',
    autor: 'ONU Mulheres e Alto Comissariado da ONU para os Direitos Humanos (ACNUDH)',
    contexto: 'Nota pública sobre o caso de Luana Barbosa dos Reis',
    data: 'Maio de 2016',
    fonte: 'ONU (2016), citada em "Respeita a polícia": a violência policial como uma manifestação da violência contra mulheres no Brasil. Nota original reproduzida por Racismo Ambiental',
    url: 'https://racismoambiental.net.br/2016/05/10/nota-da-onu-sobre-o-assassinato-de-luana-barbosa-dos-reis/',
  },
  {
    id: 'caminhada-2016',
    texto:
      'O grito de resistência das lésbicas e bissexuais periféricas não será mais sufocado! Queremos discutir gênero nas escolas, ser respeitadas na saúde e andar nas ruas sem violência.',
    autor: 'Caminhada Lésbica e Bissexual de São Paulo',
    contexto: 'Chamado da 14ª Caminhada, que homenageou Luana',
    data: '28 de maio de 2016',
    fonte: 'Descrição do vídeo "Roseli Barbosa, irmã de Luana Barbosa, fala sobre a importância da Caminhada Lésbica e Bissexual", Esquerda Diário',
    url: 'https://www.youtube.com/watch?v=-drh6aox2mc',
  },
  {
    id: 'coletiva-2023',
    texto:
      'Esse assassinato bateu tão profundamente em nós que resolvemos nos agarrar nele, e fazer tudo o que tivesse ao nosso alcance para conseguir justiça por Luana.',
    autor: 'Coletiva Luana Barbosa',
    contexto: 'Sete anos da morte de Luana e do nascimento da Coletiva',
    data: '13 de abril de 2023',
    fonte: 'Descrição do vídeo "Trecho do documentário Eu Sou a Próxima", Coletiva Luana Barbosa',
    url: 'https://www.youtube.com/watch?v=5cnn71TYRa0',
  },
  {
    id: 'milena-carneiro-2018',
    texto:
      'Ver o assassinato da Luana me instigou a refletir sobre onde estavam os outros casos.',
    autor: 'Milena Carneiro, estudante de Serviço Social (UERJ)',
    contexto: 'Sobre o projeto que criou para reunir histórias e dados de lesbocídios',
    data: '2018',
    fonte: 'Catraca Livre (2018), citado em "A forma-cídio e suas articulações morfológicas sob o ponto de vista da enunciação"',
    url: 'https://doi.org/10.20396/lil.v0i44.8657787',
  },
];

export const citacaoPorId = (id?: string) => citacoes.find((c) => c.id === id);
