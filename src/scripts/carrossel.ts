/**
 * Carrossel do acervo: setas, arrastar com o mouse, toque (nativo via scroll) e teclado.
 * Sem script, a estante continua rolável horizontalmente.
 */
export function iniciarCarrossel() {
  document.querySelectorAll<HTMLElement>('[data-carrossel]').forEach((raiz) => {
    const estante = raiz.querySelector<HTMLElement>('[data-estante]')!;
    const itens = [...estante.querySelectorAll<HTMLElement>('[data-publicacao]')];
    const [anterior, proxima] = [...raiz.querySelectorAll<HTMLButtonElement>('[data-direcao]')];
    const contagem = raiz.querySelector<HTMLElement>('[data-contagem]');
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');

    const passo = () => {
      const primeiro = itens[0];
      const gap = parseFloat(getComputedStyle(estante).columnGap) || 0;
      const porTela = Math.max(1, Math.floor(estante.clientWidth / (primeiro.offsetWidth + gap)) - 1);
      return porTela * (primeiro.offsetWidth + gap);
    };

    const rolar = (direcao: number) =>
      estante.scrollBy({ left: direcao * passo(), behavior: reduzido.matches ? 'auto' : 'smooth' });

    const atualizar = () => {
      const max = estante.scrollWidth - estante.clientWidth - 2;
      anterior.disabled = estante.scrollLeft <= 2;
      proxima.disabled = estante.scrollLeft >= max;
      if (contagem) {
        const inicio = estante.getBoundingClientRect().left;
        const primeiroVisivel = itens.findIndex((i) => i.getBoundingClientRect().right > inicio + 40);
        contagem.textContent = `${Math.max(1, primeiroVisivel + 1)} de ${itens.length} publicações`;
      }
    };

    anterior.addEventListener('click', () => rolar(-1));
    proxima.addEventListener('click', () => rolar(1));

    estante.addEventListener('keydown', (e) => {
      if (e.target !== estante) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        rolar(e.key === 'ArrowRight' ? 1 : -1);
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        estante.scrollTo({ left: e.key === 'Home' ? 0 : estante.scrollWidth, behavior: 'smooth' });
      }
    });

    // Arrastar com o mouse (o toque já é tratado pelo scroll nativo).
    let inicioX = 0;
    let inicioScroll = 0;
    let arrastou = false;
    let ativo = false;

    estante.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      ativo = true;
      arrastou = false;
      inicioX = e.clientX;
      inicioScroll = estante.scrollLeft;
    });

    window.addEventListener('pointermove', (e) => {
      if (!ativo) return;
      const dx = e.clientX - inicioX;
      if (!arrastou && Math.abs(dx) > 6) {
        arrastou = true;
        estante.classList.add('arrastando');
      }
      if (arrastou) estante.scrollLeft = inicioScroll - dx;
    });

    const soltar = () => {
      if (!ativo) return;
      ativo = false;
      if (arrastou) {
        estante.classList.remove('arrastando');
        // Reaplica o encaixe suave no item mais próximo.
        const alvo = itens.reduce((melhor, item) =>
          Math.abs(item.offsetLeft - estante.scrollLeft - itens[0].offsetLeft) <
          Math.abs(melhor.offsetLeft - estante.scrollLeft - itens[0].offsetLeft)
            ? item
            : melhor,
        );
        estante.scrollTo({ left: alvo.offsetLeft - itens[0].offsetLeft, behavior: 'smooth' });
      }
    };
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);

    // Um arrasto não deve disparar o clique em links e botões.
    estante.addEventListener(
      'click',
      (e) => {
        if (arrastou) {
          e.preventDefault();
          e.stopPropagation();
          arrastou = false;
        }
      },
      true,
    );
    estante.addEventListener('dragstart', (e) => e.preventDefault());

    estante.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  });
}
