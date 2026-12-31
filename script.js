'use strict';

/* ------------------------------------------------------------------
   CONTEÚDO
   Para mudar um curso, edite só esta lista. Cada imagem fica em
   assets/images/. Para trocar uma capa, substitua o arquivo mantendo
   o mesmo nome.
------------------------------------------------------------------- */
const TRILHAS = [
  {
    nome: 'Trilha 1 – Primeiros Passos', nivel: 'Iniciante', tom: '#ff7a94',
    cursos: [
      {
        id: 'baloes-equipamentos', titulo: 'Conhecendo Balões e Equipamentos', minutos: 32, img: 't1-01-baloes-equipamentos.jpg',
        sinopse: 'Látex, metalizado, bubble ou canudo: entenda para que serve cada balão, quais tamanhos comprar primeiro e quais equipamentos valem o investimento de quem está começando.',
        topicos: ['Tipos de balão e onde usar cada um', 'Tamanhos em polegadas e quantidades por projeto', 'Bomba manual ou inflador elétrico'],
        materiais: ['Balões de látex de 5, 9, 12 e 16 polegadas', '1 balão metalizado e 1 bubble para comparar', 'Bomba manual de dupla ação', 'Inflador elétrico de dois bicos', 'Fita métrica e tesoura']
      },
      {
        id: 'inflagem-calibragem', titulo: 'Inflagem e Calibragem', minutos: 41, img: 't1-02-inflagem-calibragem.jpg',
        sinopse: 'Balões do mesmo tamanho são a diferença entre um arco torto e um acabamento profissional. Aprenda a inflar no ponto certo e a repetir a medida quantas vezes precisar.',
        topicos: ['O ponto certo: formato redondo, não de gota', 'Como montar e usar uma caixa medidora', 'Alívio de pressão para evitar estouros'],
        materiais: ['30 balões de látex de 9 polegadas', '20 balões de látex de 12 polegadas', 'Inflador elétrico ou bomba manual', 'Caixa medidora (ou papelão grosso e estilete para fazer a sua)', 'Fita métrica']
      },
      {
        id: 'nos-duplas-clusters', titulo: 'Nós, Duplas e Clusters', minutos: 38, img: 't1-03-nos-duplas-clusters.jpg',
        sinopse: 'Quase toda estrutura com balões nasce de uma dupla bem amarrada. Pratique o nó rápido, a dupla e o cluster de quatro até sair sem pensar.',
        topicos: ['Nó simples sem machucar os dedos', 'Duplas amarradas pelo pescoço', 'Clusters de quatro e de cinco balões'],
        materiais: ['50 balões de látex de 5 polegadas', '50 balões de látex de 9 polegadas', 'Amarrador de balões (opcional)', 'Bomba manual ou inflador elétrico', 'Tesoura']
      },
      {
        id: 'conservacao-brilho', titulo: 'Conservação e Spray de Brilho', minutos: 29, img: 't1-04-conservacao-brilho.jpg',
        sinopse: 'O látex oxida e fica fosco com o tempo, o sol e o calor. Veja como aplicar o spray de brilho, transportar as peças e manter a decoração bonita até o fim da festa.',
        topicos: ['Por que o balão perde o brilho', 'Aplicação do spray em camadas finas', 'Transporte e montagem em dias quentes'],
        materiais: ['Spray de brilho próprio para látex', 'Pano de microfibra', 'Luvas de nitrila', 'Lona para proteger o piso', 'Sacos plásticos grandes para transporte']
      }
    ]
  },
  {
    nome: 'Trilha 2 – Estruturas Clássicas e Desconstruídas', nivel: 'Intermediário', tom: '#ffb27a',
    cursos: [
      {
        id: 'amarracao-trancado', titulo: 'Amarração e Trançado', minutos: 47, img: 't2-01-amarracao-trancado.jpg',
        sinopse: 'Prenda os clusters no fio com firmeza e controle a direção da espiral. É a base de colunas, arcos e guirlandas que não giram nem escorregam.',
        topicos: ['Trançado de clusters no fio de nylon', 'Espirais de duas e de quatro cores', 'Coluna completa com base e topo'],
        materiais: ['80 balões de látex de 9 polegadas em 4 cores', 'Fio de nylon 0,60 mm', 'Haste e base para coluna', 'Caixa medidora', 'Tesoura']
      },
      {
        id: 'arcos-guirlandas', titulo: 'Arcos e Guirlandas Tradicionais', minutos: 55, img: 't2-02-arcos-guirlandas.jpg',
        sinopse: 'O arco espiral continua sendo o mais pedido em festas e inaugurações. Calcule a quantidade de balões, monte a estrutura e faça um arco simétrico que fica de pé.',
        topicos: ['Cálculo de balões por metro', 'Estrutura, encaixe e contrapeso', 'Montagem do arco espiral completo'],
        materiais: ['160 balões de látex de 9 polegadas', 'Estrutura desmontável para arco', '2 bases com contrapeso', 'Fio de nylon 0,60 mm', 'Inflador elétrico de dois bicos', 'Escada estável']
      },
      {
        id: 'guirlandas-organicas', titulo: 'Guirlandas Orgânicas', minutos: 58, img: 't2-03-guirlandas-organicas.jpg',
        sinopse: 'Misture tamanhos, cores e texturas até a guirlanda parecer que cresceu sozinha. Você monta, do primeiro cluster ao acabamento, uma composição assimétrica para painel redondo.',
        topicos: ['Paleta e proporção entre tamanhos', 'Montagem da base em clusters irregulares', 'Preenchimento com mini balões e fixação no painel'],
        materiais: ['60 balões de 5, 50 de 9, 30 de 12 e 8 de 18 polegadas', 'Fita para guirlanda ou fio de nylon', 'Cola em pontos para balões', 'Painel redondo com suporte', 'Abraçadeiras de nylon', 'Inflador elétrico']
      },
      {
        id: 'paredes-paineis', titulo: 'Paredes e Painéis (Balloon Walls)', minutos: 64, img: 't2-04-paredes-paineis.jpg',
        sinopse: 'Um fundo inteiro de balões rende a foto mais disputada da festa. Aprenda a montar a grade, distribuir as cores e fechar os vãos.',
        topicos: ['Grade com balões de conexão', 'Desenho e gradiente de cores no papel', 'Fixação segura em parede ou estrutura'],
        materiais: ['200 balões de látex de 12 polegadas', '60 balões de conexão de 6 polegadas', 'Estrutura de fundo de 2 x 2 m', 'Abraçadeiras de nylon', 'Papel quadriculado e lápis de cor', 'Escada estável']
      }
    ]
  },
  {
    nome: 'Trilha 3 – Efeitos Visuais e Balões Especiais', nivel: 'Avançado', tom: '#7fe0e6',
    cursos: [
      {
        id: 'double-stuffing', titulo: 'Double Stuffing (Cores Exclusivas)', minutos: 44, img: 't3-01-double-stuffing.jpg',
        sinopse: 'Um balão dentro do outro cria tons que não existem na cartela de nenhum fabricante. Combine camadas e registre receitas de cor para repetir em qualquer evento.',
        topicos: ['Como inserir um balão no outro sem rasgar', 'Combinações de cor interna e externa', 'Inflagem das duas camadas sem bolhas de ar'],
        materiais: ['30 balões de 12 polegadas em cores claras', '30 balões de 12 polegadas em cores fortes', 'Haste fina de ponta arredondada', 'Bomba manual', 'Caderno para anotar as receitas de cor']
      },
      {
        id: 'baloes-bubble', titulo: 'Balões Bubble e Personalização', minutos: 50, img: 't3-02-baloes-bubble.jpg',
        sinopse: 'Transparente, durável e cheio de possibilidades: monte um bubble com mini balões e confete dentro e finalize com nome em vinil adesivo.',
        topicos: ['Esticar e inflar o bubble sem marcas', 'Recheio com mini balões, plumas e confete', 'Aplicação de nome em vinil adesivo'],
        materiais: ['2 balões bubble de 24 polegadas', '15 mini balões de 5 polegadas', 'Confete metalizado ou plumas', 'Nome recortado em vinil adesivo', 'Papel de transferência e espátula', 'Fita de cetim']
      },
      {
        id: 'pintura-texturizacao', titulo: 'Pintura e Texturização', minutos: 46, img: 't3-03-pintura-texturizacao.jpg',
        sinopse: 'Efeito mármore, respingos dourados e folha metálica aplicados direto no balão, com tintas que não atacam o látex.',
        topicos: ['Tintas à base de água e o que evitar', 'Efeito mármore com esponja e filme plástico', 'Respingos e folha metálica'],
        materiais: ['15 balões de látex de 12 polegadas', 'Tinta acrílica à base de água', 'Pincel macio e esponja', 'Filme plástico', 'Folha metálica dourada e cola para folha', 'Luvas de nitrila']
      },
      {
        id: 'arranjos-flutuantes', titulo: 'Arranjos Flutuantes (Gás Hélio)', minutos: 52, img: 't3-04-arranjos-flutuantes.jpg',
        sinopse: 'Buquês que flutuam na altura certa e duram a festa inteira. Inclui o manuseio seguro do cilindro: ele fica sempre preso e em pé, e o gás nunca deve ser inalado.',
        topicos: ['Cilindro, regulador e segurança', 'Tempo de flutuação e gel selante', 'Buquê em alturas escalonadas com peso'],
        materiais: ['Cilindro de hélio com regulador para balões', '12 balões de látex de 12 polegadas', '3 balões metalizados', 'Gel selante para látex', 'Fitilho e peso para buquê', 'Corrente ou suporte para prender o cilindro']
      }
    ]
  },
  {
    nome: 'Trilha 4 – Esculturas e Modelagem Avançada', nivel: 'Especialista', tom: '#a99cff',
    cursos: [
      {
        id: 'modelagem-260', titulo: 'Modelagem 260 (Twisting)', minutos: 57, img: 't4-01-modelagem-260.jpg',
        sinopse: 'Do cachorrinho clássico às peças de encaixe: domine as torções do balão 260 e entenda quanto ar deixar na ponta para ele não estourar.',
        topicos: ['Torção básica, trava e orelha', 'Cachorro, espada e flor', 'Junção de vários balões em uma peça'],
        materiais: ['1 pacote de balões 260 em cores sortidas', 'Bomba manual para canudo', 'Caneta permanente', 'Tesoura sem ponta', 'Óculos de proteção']
      },
      {
        id: 'tecnica-distorcao', titulo: 'Técnica de Distorção', minutos: 49, img: 't4-02-tecnica-distorcao.jpg',
        sinopse: 'Mude a forma natural do balão redondo com dobras, pressão e amarrações internas para criar pétalas, corações e volumes que ninguém espera ver em látex.',
        topicos: ['Como o látex cede sob pressão', 'Pétalas com vinco e corações', 'Flor gigante em duas camadas'],
        materiais: ['20 balões de látex de 12 polegadas', '10 balões de látex de 16 polegadas', '1 pacote de balões 260', 'Cola em pontos para balões', 'Bomba manual', 'Fio de nylon']
      },
      {
        id: 'esculturas-tematicas', titulo: 'Esculturas Orgânicas e Temáticas (Polvo, Personagens)', minutos: 72, img: 't4-03-esculturas-tematicas.jpg',
        sinopse: 'Transforme um desenho em escultura. O projeto da aula é um polvo de chão, com tentáculos articulados e olhos expressivos, e o método serve para qualquer personagem original.',
        topicos: ['Do esboço ao mapa de balões', 'Corpo, tentáculos e sustentação interna', 'Expressão: olhos, boca e acabamento'],
        materiais: ['1 balão de látex de 36 polegadas', '80 balões de 5 polegadas e 40 de 9', 'Arame revestido ou haste flexível', 'Base com contrapeso', 'Cola em pontos para balões', 'Papel e lápis para o esboço']
      },
      {
        id: 'grande-porte', titulo: 'Engenharia e Estruturas de Grande Porte', minutos: 85, img: 't4-04-grande-porte.jpg',
        sinopse: 'Túneis, palcos e fachadas exigem planejamento de obra: cálculo de carga, vento, equipe e cronograma. Saiba também quando chamar um engenheiro responsável.',
        topicos: ['Projeto, orçamento e quantidade de balões', 'Treliça, ancoragem e efeito do vento', 'Equipe, cronograma e desmontagem'],
        materiais: ['Treliça ou estrutura metálica com ancoragem', 'Infladores elétricos de alto volume', 'Contrapesos e cabos de aço', 'Capacete, luvas e cinto para trabalho em altura', 'Plataforma ou andaime certificado', 'Planta do local com medidas']
      }
    ]
  }
];
const CURSO_DESTAQUE = 'guirlandas-organicas';
const VELOCIDADE = 10; // na simulação, 1 segundo real avança 10 segundos de aula

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const IMG = 'assets/images/';
const CURSOS = TRILHAS.flatMap((t, i) => t.cursos.map(c => ({ ...c, trilha: t.nome, nivel: t.nivel, tom: t.tom, grau: i + 1 })));
const achar = id => CURSOS.find(c => c.id === id);
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const duracao = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}`;
const relogio = s => {
  s = Math.floor(s);
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), seg = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${seg}` : `${m}:${seg}`;
};
const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };
const gravar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegação privada */ } };

let lista = ler('sopro:lista', []);          // ids salvos em Meus Cursos
let progresso = ler('sopro:progresso', {});  // id -> segundos assistidos

/* ---------- Modelos de HTML ---------- */
const FORMA = 'M12 1.500c5 0 8.500 3.800 8.500 8.800 0 5.400-4.600 9.700-7.500 10.500l1.200 2.200H9.800L11 20.800C8.100 20 3.500 15.700 3.500 10.300 3.500 5.300 7 1.500 12 1.500z';
const CHEIO = [0, .42, .62, .82, 1]; // quanto o balão enche em cada nível
const medidor = (grau, nivel, tom) =>
  `<span class="level" style="--tone:${tom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="shell" d="${FORMA}"/><path class="air" d="${FORMA}" transform="translate(${12 - 12 * CHEIO[grau]} ${23 - 23 * CHEIO[grau]}) scale(${CHEIO[grau]})"/></svg>${nivel}</span>`;

function card(c) {
  const visto = progresso[c.id] || 0, total = c.minutos * 60, pct = Math.min(100, visto / total * 100);
  const estado = pct >= 100 ? 'Concluída' : pct > 0 ? `Faltam ${duracao(Math.ceil((total - visto) / 60))}` : duracao(c.minutos);
  return `<li><button class="card" type="button" data-curso="${c.id}" aria-haspopup="dialog">
    <span class="thumb"><img src="${IMG + c.img}" alt="" width="1280" height="720" loading="lazy" draggable="false">${pct ? `<i style="--done:${pct}%"></i>` : ''}</span>
    <span class="card-title">${c.titulo}</span><span class="card-time">${estado}</span></button></li>`;
}
const seta = (lado, rotulo, d) => `<button class="arrow ${lado}" type="button" aria-label="${rotulo}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
const carrossel = cursos => `<div class="carousel">${seta('prev', 'Cursos anteriores', 'm15 5-7 7 7 7')}<ul class="track">${cursos.map(card).join('')}</ul>${seta('next', 'Próximos cursos', 'm9 5 7 7-7 7')}</div>`;

/* ---------- Carrosséis ---------- */
function ligarCarrossel(el) {
  const trilho = el.querySelector('.track'), [antes, depois] = el.querySelectorAll('.arrow');
  const atualizar = () => {
    antes.disabled = trilho.scrollLeft < 4;
    depois.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 4;
  };
  const rolar = dir => trilho.scrollBy({ left: dir * trilho.clientWidth * .8, behavior: 'smooth' });
  antes.addEventListener('click', () => rolar(-1));
  depois.addEventListener('click', () => rolar(1));
  trilho.addEventListener('scroll', atualizar, { passive: true });
  trilho.addEventListener('keydown', e => {
    const passo = { ArrowRight: 'nextElementSibling', ArrowLeft: 'previousElementSibling' }[e.key];
    const vizinho = passo && e.target.closest('li')?.[passo];
    if (!vizinho) return;
    e.preventDefault();
    vizinho.firstElementChild.focus({ preventScroll: true });
    vizinho.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  });
  new ResizeObserver(atualizar).observe(trilho);
}

function desenharTrilhas() {
  $('trilhas').innerHTML = TRILHAS.map((t, i) => `<section class="row" aria-labelledby="t${i + 1}">
    <div class="row-head"><h2 id="t${i + 1}">${t.nome}</h2>${medidor(i + 1, t.nivel, t.tom)}</div>
    ${carrossel(t.cursos)}</section>`).join('');
  $('trilhas').querySelectorAll('.carousel').forEach(ligarCarrossel);
}

function desenharMeusCursos() {
  const meus = CURSOS.filter(c => lista.includes(c.id) || progresso[c.id]);
  $('meus-cursos').innerHTML = `<div class="row-head"><h2 id="mine-title">Meus Cursos</h2></div>` + (meus.length
    ? carrossel(meus)
    : '<p class="empty">Você ainda não salvou nenhum curso. Abra um curso e use “Adicionar a Meus Cursos”, ou comece uma aula: ela aparece aqui com o seu progresso.</p>');
  $('meus-cursos').querySelectorAll('.carousel').forEach(ligarCarrossel);
}

// Atualiza os cards de um curso sem redesenhar as fileiras (mantém a rolagem)
function atualizarCards(id) {
  document.querySelectorAll(`#trilhas [data-curso="${id}"], #results-grid [data-curso="${id}"]`).forEach(b => {
    const novo = document.createElement('template');
    novo.innerHTML = card(achar(id));
    b.replaceChildren(...novo.content.querySelector('button').childNodes);
  });
}

/* ---------- Modal e reprodução simulada ---------- */
const modal = $('modal'), player = $('player');
let atual = null, posicao = 0, timer = null, veioDeMeusCursos = false;

function abrirCurso(id, tocar = false) {
  veioDeMeusCursos = Boolean(document.activeElement?.closest('#meus-cursos'));
  atual = achar(id);
  const total = atual.minutos * 60;
  posicao = progresso[id] >= total ? 0 : progresso[id] || 0;
  modal.style.setProperty('--tone', atual.tom);
  $('modal-img').src = IMG + atual.img;
  $('modal-title').textContent = atual.titulo;
  $('modal-track').textContent = atual.trilha;
  $('modal-level').innerHTML = medidor(atual.grau, atual.nivel, atual.tom);
  $('modal-duration').textContent = duracao(atual.minutos);
  $('modal-synopsis').textContent = atual.sinopse;
  $('modal-topics').innerHTML = atual.topicos.map(t => `<li>${t}</li>`).join('');
  $('modal-materials').innerHTML = atual.materiais.map(m => `<li>${m}</li>`).join('');
  $('seek').max = total;
  player.classList.remove('started', 'playing');
  $('caption').textContent = '';
  mostrarSalvo();
  mostrarPosicao();
  modal.showModal();
  modal.scrollTop = 0;
  if (tocar) reproduzir(); else $('modal-title').focus({ preventScroll: true });
}

function mostrarSalvo() {
  const salvo = lista.includes(atual.id);
  $('modal-save').textContent = salvo ? 'Remover de Meus Cursos' : 'Adicionar a Meus Cursos';
  $('modal-save').setAttribute('aria-pressed', salvo);
}

function mostrarPosicao() {
  const total = atual.minutos * 60, tocando = timer !== null;
  $('seek').value = posicao;
  $('seek').setAttribute('aria-valuetext', `${relogio(posicao)} de ${relogio(total)}`);
  $('time').textContent = `${relogio(posicao)} / ${relogio(total)}`;
  $('modal-play').textContent = tocando ? 'Pausar aula' : posicao >= total ? 'Assistir de novo' : posicao > 0 ? 'Continuar aula' : 'Assistir aula';
  $('toggle').setAttribute('aria-label', tocando ? 'Pausar' : 'Reproduzir');
  if (player.classList.contains('started')) {
    const legenda = posicao >= total ? 'Aula concluída' : atual.topicos[Math.floor(posicao / total * atual.topicos.length)];
    if ($('caption').textContent !== legenda) $('caption').textContent = legenda;
  }
}

function reproduzir() {
  if (posicao >= atual.minutos * 60) posicao = 0;
  player.classList.add('started', 'playing');
  clearInterval(timer);
  timer = setInterval(() => {
    posicao = Math.min(posicao + VELOCIDADE / 4, atual.minutos * 60);
    if (posicao >= atual.minutos * 60) pausar(); else mostrarPosicao();
  }, 250);
  mostrarPosicao();
  if (!player.contains(document.activeElement)) $('toggle').focus({ preventScroll: true });
  modal.scrollTo({ top: 0, behavior: 'smooth' });
}

function pausar() {
  clearInterval(timer);
  timer = null;
  player.classList.remove('playing');
  mostrarPosicao();
  if (posicao > 0) { progresso[atual.id] = posicao; gravar('sopro:progresso', progresso); }
}
const alternar = () => timer === null ? reproduzir() : pausar();

$('big-play').addEventListener('click', () => { reproduzir(); $('toggle').focus({ preventScroll: true }); });
$('modal-play').addEventListener('click', alternar);
$('toggle').addEventListener('click', alternar);
$('seek').addEventListener('input', e => { posicao = Number(e.target.value); mostrarPosicao(); });
$('modal-save').addEventListener('click', () => {
  const id = atual.id;
  if (lista.includes(id)) {
    lista = lista.filter(x => x !== id);
  } else lista.push(id);
  gravar('sopro:lista', lista);
  mostrarSalvo();
});
$('modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => {
  if (player.classList.contains('started')) pausar();
  atualizarCards(atual.id);
  desenharMeusCursos();
  // essa fileira foi redesenhada: devolve o foco ao card que abriu o modal
  if (veioDeMeusCursos) document.querySelector(`#meus-cursos [data-curso="${atual.id}"]`)?.focus({ preventScroll: true });
});
window.addEventListener('pagehide', () => { if (timer !== null) pausar(); });

document.addEventListener('click', e => {
  const b = e.target.closest('[data-curso]');
  if (b) abrirCurso(b.dataset.curso);
});
$('hero-play').addEventListener('click', () => abrirCurso(CURSO_DESTAQUE, true));
$('hero-info').addEventListener('click', () => abrirCurso(CURSO_DESTAQUE));

/* ---------- Busca ---------- */
const campo = $('search-input');
const indice = CURSOS.map(c => [c, semAcento([c.titulo, c.trilha, c.nivel, c.sinopse, ...c.topicos, ...c.materiais].join(' '))]);

function abrirBusca(aberta) {
  $('search').classList.toggle('open', aberta);
  $('search-btn').setAttribute('aria-expanded', aberta);
  $('search-btn').setAttribute('aria-label', aberta ? 'Fechar busca' : 'Abrir busca');
  if (aberta) campo.focus(); else { campo.value = ''; buscar(); }
}
function buscar() {
  const termos = semAcento(campo.value).split(/\s+/).filter(Boolean), ativa = termos.length > 0;
  const mudou = $('results').hidden === ativa;
  $('home').hidden = ativa;
  $('results').hidden = !ativa;
  if (mudou) window.scrollTo({ top: 0, behavior: 'instant' });
  if (!ativa) return;
  const achados = indice.filter(([, texto]) => termos.every(t => texto.includes(t))).map(([c]) => c);
  const termo = campo.value.trim();
  $('results-title').textContent = achados.length ? `${achados.length} ${achados.length === 1 ? 'curso' : 'cursos'} para “${termo}”` : `Nenhum curso para “${termo}”`;
  $('results-grid').innerHTML = achados.map(card).join('');
  $('results-empty').hidden = achados.length > 0;
}
$('search-btn').addEventListener('click', () => abrirBusca(!$('search').classList.contains('open')));
$('search').addEventListener('submit', e => e.preventDefault());
$('search').addEventListener('keydown', e => { if (e.key === 'Escape') { abrirBusca(false); $('search-btn').focus(); } });
campo.addEventListener('input', buscar);

/* ---------- Navbar ---------- */
const links = [...document.querySelectorAll('.nav-links a')];
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
  if ($('search').classList.contains('open')) abrirBusca(false); // mostra a página antes de rolar até a seção
}));
function aoRolar() {
  $('nav').classList.toggle('solid', window.scrollY > 40 || $('home').hidden);
  if ($('home').hidden) return links.forEach(a => a.removeAttribute('aria-current'));
  const linha = window.innerHeight * .45;
  const fim = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  const ativo = fim ? links[links.length - 1] : links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < linha).pop() || links[0];
  links.forEach(a => a === ativo ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', aoRolar, { passive: true });
campo.addEventListener('input', aoRolar);

/* ---------- Início ---------- */
const destaque = achar(CURSO_DESTAQUE);
$('hero-meta').innerHTML = `${medidor(destaque.grau, destaque.nivel, destaque.tom)}<span>${duracao(destaque.minutos)}</span>`;
desenharTrilhas();
desenharMeusCursos();
aoRolar();
