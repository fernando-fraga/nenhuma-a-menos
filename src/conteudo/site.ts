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
    palavras: ['Mulher.', 'Negra.', 'Lésbica.', 'Mãe.', 'Artista.', 'Resistência.'],
  },

  /**
   * Campanha do movimento para a presença no julgamento (publicação no Instagram).
   * Vazio = o botão aparece marcado como pendente.
   */
  vaquinhaUrl: 'https://www.instagram.com/p/DgxnkCpm2ZH/',

  /**
   * Mostra no site as marcações "provisório" em conteúdos que aguardam confirmação.
   * Desligue apenas quando todo o conteúdo tiver sido revisado.
   */
  mostrarMarcacoesProvisorias: true,
} as const;
