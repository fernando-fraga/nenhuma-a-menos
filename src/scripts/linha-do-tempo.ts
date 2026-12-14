/**
 * Linha do tempo: converte o scroll vertical em deslocamento horizontal (desktop e celular),
 * atualiza o indicador de progresso por marcos e conduz a transição para o preto e branco.
 *
 * Sem script, em telas muito baixas ou com movimento reduzido, a linha do tempo continua
 * sendo uma lista vertical comum, sem nenhum bloqueio de scroll.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MODO_HORIZONTAL = '(min-height: 560px) and (prefers-reduced-motion: no-preference)';

/**
 * Quanto de scroll vertical cada pixel de deslocamento horizontal consome.
 * Abaixo de 1, a trilha anda mais rápido que a roda do mouse: a travessia fica mais curta.
 */
const RITMO = 0.38;
/**
 * Abaixo de 900px cada acontecimento ocupa a largura toda da tela: cada passo consome
 * cerca de 250px de rolagem, seja qual for a largura (celular ou tablet).
 */
const PASSO_CELULAR = 250;
const ritmo = () => (window.innerWidth < 900 ? PASSO_CELULAR / window.innerWidth : RITMO);

const limitar = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function iniciarLinhaDoTempo() {
  const secao = document.querySelector<HTMLElement>('[data-linha-do-tempo]');
  if (!secao) return;

  const palco = secao.querySelector<HTMLElement>('[data-palco]')!;
  const trilho = secao.querySelector<HTMLElement>('[data-trilho]')!;
  // A janela recortada (dentro das margens da página) por onde a trilha passa.
  const janela = trilho.parentElement as HTMLElement;
  const indicador = secao.querySelector<HTMLElement>('[data-indicador]')!;
  const preenchimento = secao.querySelector<HTMLElement>('[data-preenchimento]')!;
  const textoAtual = secao.querySelector<HTMLElement>('[data-atual]')!;
  const eventos = [...secao.querySelectorAll<HTMLElement>('[data-evento]')];
  const botoesMarco = [...secao.querySelectorAll<HTMLButtonElement>('[data-ir-marco]')];
  const botoesPasso = [...secao.querySelectorAll<HTMLButtonElement>('[data-passo]')];
  const ordemMarcos: string[] = JSON.parse(secao.dataset.marcos ?? '[]');
  const transicao = secao.querySelector<HTMLElement>('.tl__evento--transicao');

  // Posição de cada acontecimento no indicador: os marcos ficam em pontos fixos e
  // os acontecimentos intermediários dividem o intervalo até o marco seguinte.
  const posicaoNoIndicador = (() => {
    const porMarco = new Map<string, HTMLElement[]>();
    eventos.forEach((ev) => {
      const id = ev.dataset.marco!;
      porMarco.set(id, [...(porMarco.get(id) ?? []), ev]);
    });
    const passoMarco = ordemMarcos.length > 1 ? 1 / (ordemMarcos.length - 1) : 1;
    return (indice: number, fracao: number) => {
      const ev = eventos[indice];
      if (!ev) return 0;
      const k = ordemMarcos.indexOf(ev.dataset.marco!);
      const grupo = porMarco.get(ev.dataset.marco!) ?? [ev];
      const j = grupo.indexOf(ev);
      const inicio = k * passoMarco;
      if (k === ordemMarcos.length - 1) return 1;
      return limitar(inicio + ((j + fracao) / grupo.length) * passoMarco);
    };
  })();

  let indiceAtual = -1;

  const marcarAtual = (indice: number, valor: number) => {
    preenchimento.style.setProperty('--progresso', valor.toFixed(4));
    const valorPorMarco = ordemMarcos.length > 1 ? 1 / (ordemMarcos.length - 1) : 1;
    const marcoAtual = eventos[indice]?.dataset.marco;
    botoesMarco.forEach((b, k) => {
      b.toggleAttribute('data-passado', k * valorPorMarco <= valor + 0.0001);
      b.setAttribute('aria-current', String(b.dataset.irMarco === marcoAtual));
    });
    if (indice !== indiceAtual) {
      indiceAtual = indice;
      textoAtual.textContent = eventos[indice]?.dataset.rotulo ?? '';
      botoesPasso[0].disabled = indice <= 0;
      botoesPasso[1].disabled = indice >= eventos.length - 1;
    }
  };

  const mm = gsap.matchMedia();

  // ——— Narrativa horizontal guiada pelo scroll ———
  mm.add(MODO_HORIZONTAL, () => {
    secao.classList.add('is-horizontal');
    indicador.hidden = false;

    let medidas: { esquerda: number; largura: number }[] = [];
    let largura = 0;
    const medir = () => {
      largura = janela.clientWidth;
      medidas = eventos.map((ev) => ({ esquerda: ev.offsetLeft, largura: ev.offsetWidth }));
    };
    const distancia = () => Math.max(0, trilho.scrollWidth - janela.clientWidth);

    // Na travessia horizontal as fotos entram rápido: carregá-las já, em vez de sob demanda.
    const carregarFotos = () =>
      trilho.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
    if (document.readyState === 'complete') carregarFotos();
    else window.addEventListener('load', carregarFotos, { once: true });

    const atualizar = (progresso: number) => {
      const deslocamento = progresso * distancia();
      const foco = deslocamento + largura * 0.5;
      let indice = 0;
      medidas.forEach((m, i) => {
        if (m.esquerda <= foco) indice = i;
      });
      const m = medidas[indice];
      const fracao = m ? limitar((foco - m.esquerda) / m.largura) : 0;
      marcarAtual(indice, posicaoNoIndicador(indice, fracao));

      if (transicao) {
        // A cor se retira gradualmente enquanto o 13 de abril de 2016 ocupa a tela;
        // ao voltar, a fotografia recupera suas cores.
        const esquerda = transicao.offsetLeft;
        const cinza = limitar((deslocamento - esquerda + largura * 0.35) / (largura * 0.6));
        transicao.style.setProperty('--cinza', cinza.toFixed(3));
      }
    };

    /** Progresso (0–1) em que cada acontecimento fica centralizado na janela. */
    const pontosDeEncaixe = () => {
      const d = Math.max(1, distancia());
      const pontos = medidas.map((m) => limitar((m.esquerda + m.largura / 2 - largura / 2) / d));
      return [0, ...pontos, 1];
    };

    const animacao = gsap.to(trilho, {
      x: () => -distancia(),
      ease: 'none',
      scrollTrigger: {
        trigger: palco,
        start: 'top top',
        end: () => `+=${Math.round(distancia() * ritmo())}`,
        pin: true,
        scrub: 1,
        // Ao parar de rolar, a trilha assenta no acontecimento mais próximo: nunca fica pela metade.
        snap: {
          snapTo: (valor: number) => {
            const pontos = pontosDeEncaixe();
            return pontos.reduce((a, b) => (Math.abs(b - valor) < Math.abs(a - valor) ? b : a));
          },
          duration: { min: 0.25, max: 0.7 },
          delay: 0.12,
          ease: 'power2.inOut',
          inertia: false,
        },
        invalidateOnRefresh: true,
        onRefresh: (st) => {
          medir();
          atualizar(st.progress);
        },
        onUpdate: (st) => atualizar(st.progress),
      },
    });

    const st = animacao.scrollTrigger!;

    const irPara = (indice: number) => {
      const m = medidas[indice];
      if (!m) return;
      const alvo = limitar(m.esquerda + m.largura / 2 - largura / 2, 0, distancia());
      const y = st.start + (alvo / Math.max(1, distancia())) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: 'smooth' });
    };

    const aoMarco = (e: Event) => {
      const id = (e.currentTarget as HTMLElement).dataset.irMarco;
      const indice = eventos.findIndex((ev) => ev.dataset.marco === id);
      irPara(indice);
    };
    const aoPasso = (e: Event) => {
      const passo = Number((e.currentTarget as HTMLElement).dataset.passo);
      irPara(limitar(indiceAtual + passo, 0, eventos.length - 1));
    };
    // Navegação por teclado: o foco em um link de um acontecimento traz esse acontecimento à tela.
    const aoFoco = (e: FocusEvent) => {
      const ev = (e.target as HTMLElement).closest<HTMLElement>('[data-evento]');
      if (ev) irPara(eventos.indexOf(ev));
    };
    const aoTeclado = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      e.preventDefault();
      irPara(limitar(indiceAtual + (e.key === 'ArrowRight' ? 1 : -1), 0, eventos.length - 1));
    };

    botoesMarco.forEach((b) => b.addEventListener('click', aoMarco));
    botoesPasso.forEach((b) => b.addEventListener('click', aoPasso));
    trilho.addEventListener('focusin', aoFoco);
    palco.addEventListener('keydown', aoTeclado);

    medir();
    atualizar(0);

    return () => {
      botoesMarco.forEach((b) => b.removeEventListener('click', aoMarco));
      botoesPasso.forEach((b) => b.removeEventListener('click', aoPasso));
      trilho.removeEventListener('focusin', aoFoco);
      palco.removeEventListener('keydown', aoTeclado);
      secao.classList.remove('is-horizontal');
      indicador.hidden = true;
      transicao?.style.removeProperty('--cinza');
    };
  });

  // ——— Telas muito baixas (com movimento): lista vertical, e a transição para P&B acompanha o scroll ———
  mm.add('(max-height: 559px) and (prefers-reduced-motion: no-preference)', () => {
    if (!transicao) return;
    const tween = gsap.fromTo(
      transicao,
      { '--cinza': 0 },
      {
        '--cinza': 1,
        ease: 'none',
        scrollTrigger: { trigger: transicao, start: 'top 75%', end: 'center 35%', scrub: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      transicao.style.removeProperty('--cinza');
    };
  });

  // As imagens carregam sob demanda; recalcular as medidas quando terminarem.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
