'use strict';

/* O conteúdo (trilhas, aulas e links) fica em dados.js, carregado antes deste arquivo. */

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const IMG = 'assets/images/';
const CURSOS = TRILHAS.flatMap((t, i) => t.cursos.map(c => ({ ...c, videoId: extrairVideoId(c.video), trilha: t.nome, nivel: t.nivel, tom: t.tom, grau: i + 1 })));
const achar = id => CURSOS.find(c => c.id === id);
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const linkSeguro = url => /^https?:\/\//i.test(url ?? '') ? url : '';
const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };
const gravar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegação privada */ } };

let lista = ler('balaoflix:lista', []);  // ids das aulas em Meus Cursos

/* ---------- Capas: arquivo local ou miniatura oficial do YouTube ---------- */
const miniatura = c => c.videoId ? `https://i.ytimg.com/vi/${c.videoId}/hqdefault.jpg` : '';
const capa = c => c.capa ? IMG + c.capa : miniatura(c);
// Se o arquivo local não existir, troca pela miniatura (erros de imagem só são ouvidos na fase de captura)
document.addEventListener('error', e => {
  const reserva = e.target.dataset?.reserva;
  if (reserva && e.target.getAttribute('src') !== reserva) e.target.src = reserva;
}, true);

/* ---------- Modelos de HTML ---------- */
const FORMA = 'M12 1.500c5 0 8.500 3.800 8.500 8.800 0 5.400-4.600 9.700-7.500 10.500l1.200 2.200H9.800L11 20.800C8.100 20 3.500 15.700 3.500 10.300 3.500 5.300 7 1.500 12 1.500z';
const CHEIO = [0, .42, .62, .82, 1]; // quanto o balão enche em cada nível
const medidor = (grau, nivel, tom) =>
  `<span class="level" style="--tone:${tom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="shell" d="${FORMA}"/><path class="air" d="${FORMA}" transform="translate(${12 - 12 * CHEIO[grau]} ${23 - 23 * CHEIO[grau]}) scale(${CHEIO[grau]})"/></svg>${nivel}</span>`;

function card(c) {
  return `<li><button class="card" type="button" data-curso="${esc(c.id)}" aria-haspopup="dialog">
    <span class="thumb"><img src="${esc(capa(c))}" data-reserva="${miniatura(c)}" alt="" width="1280" height="720" loading="lazy" draggable="false"></span>
    <span class="card-title">${esc(c.titulo)}</span><span class="card-meta">${esc(c.duracao)}<span>${esc(c.canal)}</span></span></button></li>`;
}
const seta = (lado, rotulo, d) => `<button class="arrow ${lado}" type="button" aria-label="${rotulo}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
const carrossel = cursos => `<div class="carousel">${seta('prev', 'Aulas anteriores', 'm15 5-7 7 7 7')}<ul class="track">${cursos.map(card).join('')}</ul>${seta('next', 'Próximas aulas', 'm9 5 7 7-7 7')}</div>`;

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

// Trilha 5: chamada do sistema financeiro
function chamadaSistema(s) {
  const link = linkSeguro(s.link);
  return `<section class="row" id="gestao" aria-labelledby="t-gestao">
    <div class="row-head"><h2 id="t-gestao">${esc(s.trilha)}</h2></div>
    <div class="promo"><div class="promo-text"><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p>${link
      ? `<a class="btn btn-dark" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(s.botao)}</a>`
      : '<p class="promo-soon">Em breve</p>'}</div>
      <img src="${IMG + esc(s.imagem)}" alt="" width="1280" height="720" loading="lazy"></div></section>`;
}

function desenharTrilhas() {
  $('trilhas').innerHTML = TRILHAS.map((t, i) => `<section class="row" aria-labelledby="t${i + 1}">
    <div class="row-head"><h2 id="t${i + 1}">${t.nome}</h2>${medidor(i + 1, t.nivel, t.tom)}</div>
    ${carrossel(CURSOS.filter(c => c.grau === i + 1))}</section>`).join('') + chamadaSistema(SISTEMA_FINANCEIRO);
  $('trilhas').querySelectorAll('.carousel').forEach(ligarCarrossel);
}

function desenharMeusCursos() {
  const meus = CURSOS.filter(c => lista.includes(c.id));
  $('meus-cursos').innerHTML = `<div class="row-head"><h2 id="mine-title">Meus Cursos</h2></div>` + (meus.length
    ? carrossel(meus)
    : '<p class="empty">Sua lista está vazia. Abra uma aula e use “Adicionar a Meus Cursos”. As aulas que você assistir também aparecem aqui.</p>');
  $('meus-cursos').querySelectorAll('.carousel').forEach(ligarCarrossel);
}

/* ---------- Modal e player do YouTube ---------- */
const modal = $('modal'), player = $('player');
let atual = null, veioDeMeusCursos = false;

function abrirCurso(id, tocar = false) {
  veioDeMeusCursos = Boolean(document.activeElement?.closest('#meus-cursos'));
  atual = achar(id);
  modal.style.setProperty('--tone', atual.tom);
  $('modal-img').dataset.reserva = miniatura(atual);
  $('modal-img').src = capa(atual);
  $('modal-title').textContent = atual.titulo;
  $('modal-track').textContent = atual.trilha;
  $('modal-level').innerHTML = medidor(atual.grau, atual.nivel, atual.tom);
  $('modal-duration').textContent = atual.duracao;
  $('modal-channel').textContent = atual.canal;
  $('modal-synopsis').textContent = atual.sinopse;
  $('modal-youtube').href = `https://www.youtube.com/watch?v=${atual.videoId}`;
  $('modal-materials').innerHTML = atual.materiais.map(material).join('');
  $('modal-affiliate').hidden = !$('modal-materials').querySelector('a');
  // sem vídeo válido em dados.js, os botões de vídeo não aparecem
  for (const b of ['big-play', 'modal-play', 'modal-youtube']) $(b).hidden = !atual.videoId;
  mostrarSalvo();
  modal.showModal();
  modal.scrollTop = 0;
  if (tocar && atual.videoId) reproduzir(); else $('modal-title').focus({ preventScroll: true });
}

// Material em texto simples ou { nome, linkAfiliado }
function material(m) {
  const { nome, linkAfiliado } = typeof m === 'string' ? { nome: m } : m;
  const link = linkSeguro(linkAfiliado);
  return `<li><span>${esc(nome)}</span>${link ? `<a class="buy" href="${esc(link)}" target="_blank" rel="noopener noreferrer" aria-label="Ver material: ${esc(nome)} (nova aba)">Ver material</a>` : ''}</li>`;
}

function mostrarSalvo() {
  $('modal-save').textContent = lista.includes(atual.id) ? 'Remover de Meus Cursos' : 'Adicionar a Meus Cursos';
}
function salvar(id, dentro) {
  lista = lista.filter(x => x !== id);
  if (dentro) lista.push(id);
  gravar('balaoflix:lista', lista);
  mostrarSalvo();
}

function reproduzir() {
  const f = document.createElement('iframe');
  f.title = `Aula: ${atual.titulo}`;
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin'; // sem isso o YouTube recusa o vídeo (erro 153)
  f.src = `https://www.youtube.com/embed/${atual.videoId}?rel=0&modestbranding=1`;
  $('frame').replaceChildren(f);
  player.classList.add('playing');
  salvar(atual.id, true);
  modal.scrollTo({ top: 0, behavior: 'smooth' });
  f.focus({ preventScroll: true });
}

// Limpa o src para o áudio parar na hora e remove o iframe
function pararVideo() {
  const f = $('frame').querySelector('iframe');
  if (f) { f.src = ''; f.remove(); }
  player.classList.remove('playing');
}

$('big-play').addEventListener('click', reproduzir);
$('modal-play').addEventListener('click', reproduzir);
$('modal-save').addEventListener('click', () => salvar(atual.id, !lista.includes(atual.id)));
$('modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => {
  pararVideo();
  desenharMeusCursos();
  // essa fileira foi redesenhada: devolve o foco ao card que abriu o modal
  if (veioDeMeusCursos) document.querySelector(`#meus-cursos [data-curso="${atual.id}"]`)?.focus({ preventScroll: true });
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-curso]');
  if (b) abrirCurso(b.dataset.curso);
});
$('hero-play').addEventListener('click', () => abrirCurso(CURSO_DESTAQUE, true));
$('hero-info').addEventListener('click', () => abrirCurso(CURSO_DESTAQUE));

/* ---------- Busca ---------- */
const campo = $('search-input');
const indice = CURSOS.map(c => [c, semAcento([c.titulo, c.trilha, c.nivel, c.canal, c.sinopse, ...c.materiais.map(m => m.nome ?? m)].join(' '))]);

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
  $('results-title').textContent = achados.length ? `${achados.length} ${achados.length === 1 ? 'aula' : 'aulas'} para “${termo}”` : `Nenhuma aula para “${termo}”`;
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
$('hero-title').textContent = destaque.titulo;
$('hero-meta').innerHTML = `${medidor(destaque.grau, destaque.nivel, destaque.tom)}<span>${esc(destaque.duracao)}</span><span>${esc(destaque.canal)}</span>`;
desenharTrilhas();
desenharMeusCursos();
aoRolar();
