/**
 * Movimento de entrada.
 *
 * - [data-entrada]: os elementos sobem e aparecem ao entrar na tela, em sequência dentro de cada lote.
 *   [data-entrada="fade"]: só aparecem, sem subir (linhas de cartaz coladas umas nas outras).
 *   Usa a propriedade `translate`, que se soma às rotações dos impressos (cartão, lambe-lambes).
 * - [data-obturador]: a imagem se abre de baixo para cima, como um obturador, enquanto a foto
 *   se acomoda de 1.12 para a escala normal. Usado uma vez por imagem principal.
 *
 * O conteúdo nunca fica escondido à espera do script: a animação parte de um estado oculto
 * só quando começa, e começa um pouco antes de o elemento entrar na tela (rootMargin positiva).
 * Sem script, com movimento reduzido ou num salto de página, tudo já está visível.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Links internos (#secao) rolam suavemente. Feito por script, e não com scroll-behavior no CSS,
 * porque o CSS suaviza também os ajustes do ScrollTrigger e faz a linha do tempo "patinar".
 */
export function iniciarLinksSuaves() {
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.classList.contains('pular') || e.defaultPrevented) return;
    const id = decodeURIComponent(link.hash.slice(1));
    const alvo = id ? document.getElementById(id) : null;
    if (!alvo) return;
    e.preventDefault();
    alvo.scrollIntoView({ behavior: reduzido.matches ? 'auto' : 'smooth', block: 'start' });
    history.pushState(null, '', link.hash);
  });
}

export function iniciarEntradas() {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('js-anima')) return;

  if (!('IntersectionObserver' in window)) {
    raiz.classList.remove('js-anima');
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      const visiveis = entradas.filter((e) => e.isIntersecting);
      visiveis.forEach((e, i) => {
        const el = e.target as HTMLElement;
        observador.unobserve(el);

        if (el.hasAttribute('data-obturador')) {
          abrirObturador(el);
          return;
        }

        const subir = el.dataset.entrada !== 'fade';
        el.animate(
          subir
            ? [
                { opacity: 0, translate: '0 28px' },
                { opacity: 1, translate: '0 0' },
              ]
            : [{ opacity: 0 }, { opacity: 1 }],
          { duration: 800, delay: i * 80, easing: EASE, fill: 'backwards' },
        );
        el.removeAttribute('data-entrada');
      });
    },
    { rootMargin: '0px 0px 12% 0px', threshold: 0 },
  );

  document
    .querySelectorAll<HTMLElement>('[data-entrada], [data-obturador]')
    .forEach((el) => observador.observe(el));
}

function abrirObturador(el: HTMLElement) {
  const quadro = el.querySelector<HTMLElement>('.foto__quadro') ?? el;
  const miolo = quadro.querySelector<HTMLElement>('img, .foto__vaga');

  quadro.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
    duration: 1100,
    easing: EASE,
    fill: 'backwards',
  });
  miolo?.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], {
    duration: 1400,
    easing: EASE,
  });
  el.removeAttribute('data-obturador');
}
