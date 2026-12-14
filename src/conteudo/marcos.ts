import type { Marco } from './tipos';

/**
 * Marcos principais: pontos fixos do indicador de progresso da linha do tempo.
 * São independentes dos acontecimentos: um novo acontecimento não exige um novo marco.
 * Cada acontecimento pertence ao último marco cujo `aPartirDe` é menor ou igual ao seu ano.
 */
export const marcos: Marco[] = [
  { id: '1981', rotulo: '1981', aPartirDe: 1981 },
  { id: '1990', rotulo: '1990', aPartirDe: 1990 },
  { id: '2000', rotulo: '2000', aPartirDe: 2000 },
  { id: '2010', rotulo: '2010', aPartirDe: 2010 },
  { id: '2016', rotulo: '2016', aPartirDe: 2016 },
  { id: '2018', rotulo: '2018', aPartirDe: 2018 },
  { id: '2022', rotulo: '2022', aPartirDe: 2022 },
  { id: 'hoje', rotulo: 'Hoje', aPartirDe: 9999 },
];
