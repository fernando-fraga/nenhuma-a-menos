/**
 * Configurações gerais do memorial.
 * Itens marcados como PROVISÓRIO precisam ser confirmados antes da publicação.
 */
export const site = {
  titulo: 'Nenhuma Luana a Menos',
  descricao:
    'Memorial digital em homenagem a Luana Barbosa dos Reis (1981–2016): sua vida, sua memória e a luta por justiça.',
  /** Endereço final do site (usado em metadados de compartilhamento). PROVISÓRIO. */
  url: 'https://fernando-fraga.github.io/nenhuma-a-menos/',
  idioma: 'pt-BR',

  homenageada: {
    nome: 'Luana Barbosa dos Reis',
    periodoDeVida: '1981–2016',
    palavras: ['Mulher.', 'Negra.', 'Lésbica.', 'Mãe.', 'Resistência.'],
  },

  /**
   * Vaquinha organizada pelo movimento para a mobilização em torno do julgamento.
   * PROVISÓRIO: deixe vazio enquanto não houver o link atual; o botão aparece marcado como pendente.
   * (O único link encontrado nos materiais, vaka.me/eetyvv, é de 2018 e não foi usado.)
   */
  vaquinhaUrl: '',

  /**
   * Mostra no site as marcações "provisório" em conteúdos que aguardam confirmação.
   * Desligue apenas quando todo o conteúdo tiver sido revisado.
   */
  mostrarMarcacoesProvisorias: true,
} as const;
