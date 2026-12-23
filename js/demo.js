// A demonstração da abertura: troca o cliente e o visual do carrossel de exemplo.
// Cada arquivo em img/slides tem os 5 slides lado a lado; o CSS mostra um pedaço por card.
{
  const CLIENTES = {
    forno: {
      pedido: 'Por que o nosso pão demora 24 horas, em 5 slides',
      slides: ['Por que o nosso pão demora 24 horas', 'O fermento trabalha sozinho', 'A casca se decide no forno', 'Como guardar em casa', 'A fornada sai às 7h'],
    },
    serena: {
      pedido: 'Os erros mais comuns com protetor solar, em 5 slides',
      slides: ['Protetor solar: onde quase todo mundo erra', 'Passar pouco', 'Esquecer de repassar', 'Os lugares esquecidos', 'Qual é o protetor da sua pele?'],
    },
    pedal: {
      pedido: 'O que conferir na bike antes de sair, em 5 slides',
      slides: ['O check de 2 minutos antes de pedalar', 'Aperte os pneus', 'Teste os freios parado', 'Leve sempre com você', 'Sua bike está em dia?'],
    },
  };

  const demo = document.getElementById('demo');
  const tira = document.getElementById('tira');
  const pedido = document.getElementById('pedido');
  const imagens = [...tira.querySelectorAll('img')];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const arquivo = (cliente, visual) => `img/slides/${cliente}-${visual}.webp`;
  let vez = 0;

  const carregar = (src) => {
    const imagem = new Image();
    imagem.src = src;
    return imagem.decode().catch(() => {});
  };

  demo.addEventListener('submit', (evento) => evento.preventDefault());

  demo.addEventListener('change', async (evento) => {
    const { cliente, visual } = Object.fromEntries(new FormData(demo));
    const src = arquivo(cliente, visual);
    const minha = ++vez;
    await carregar(src);
    // Quem clicou de novo antes de carregar só vê a última escolha.
    if (minha !== vez) return;
    pedido.textContent = CLIENTES[cliente].pedido;
    imagens.forEach((imagem, indice) => {
      imagem.src = src;
      imagem.alt = CLIENTES[cliente].slides[indice];
      if (!calmo.matches) {
        imagem.animate(
          [{ opacity: 0, transform: 'translateY(18px) rotate(1.5deg)' }, { opacity: 1, transform: 'none' }],
          { duration: 320, delay: indice * 45, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' },
        );
      }
    });
    if (evento.target.name === 'cliente') tira.scrollTo({ left: 0, behavior: calmo.matches ? 'auto' : 'smooth' });
  });

  // Setas: um card por clique.
  const andar = (passo) => {
    const largura = tira.children[1].offsetLeft - tira.children[0].offsetLeft;
    tira.scrollBy({ left: passo * largura, behavior: calmo.matches ? 'auto' : 'smooth' });
  };
  const botoes = [...demo.querySelectorAll('[data-passo]')];
  for (const botao of botoes) botao.addEventListener('click', () => andar(Number(botao.dataset.passo)));
  tira.addEventListener('keydown', (evento) => {
    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;
    evento.preventDefault();
    andar(evento.key === 'ArrowLeft' ? -1 : 1);
  });
  const conferirSetas = () => {
    botoes[0].disabled = tira.scrollLeft < 8;
    botoes[1].disabled = tira.scrollLeft + tira.clientWidth > tira.scrollWidth - 8;
  };
  tira.addEventListener('scroll', conferirSetas, { passive: true });
  addEventListener('resize', conferirSetas);
  conferirSetas();
}
