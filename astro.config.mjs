// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Publicado no GitHub Pages em https://fernando-fraga.github.io/nenhuma-a-menos/
 * O `base` é o nome do repositório: todos os caminhos do site ficam sob /nenhuma-a-menos/.
 * Se o memorial ganhar um domínio próprio, troque `site` pelo domínio e apague `base`.
 */
export default defineConfig({
  site: 'https://fernando-fraga.github.io',
  base: '/nenhuma-a-menos',
  trailingSlash: 'ignore',
  compressHTML: true,
});
