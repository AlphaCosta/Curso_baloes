'use strict';

/* ==================================================================
   BALÃOFLIX: CONTEÚDO DO SITE
   Este é o único arquivo que você precisa editar para mudar aulas,
   links de afiliado e a chamada do sistema financeiro.

   CAMPOS DE CADA AULA
   id         apelido único, sem espaços (não mude depois de publicar:
              é ele que guarda a aula em "Meus Cursos")
   video      link do YouTube (watch, youtu.be, shorts) ou só o ID
   canal      nome do canal, exibido como crédito
   duracao    como aparece no YouTube, por exemplo '19:29'
   capa       opcional: arquivo em assets/images/. Sem capa, o site usa
              a miniatura oficial do YouTube
   sinopse    texto curto do modal
   materiais  lista que aceita dois formatos, misturados à vontade:
                'Tesoura'
                { nome: 'Inflador elétrico', linkAfiliado: 'https://...' }
              O segundo mostra o botão "Ver material".
=================================================================== */

/* Aceita youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/...
   (também embed e live) ou o ID puro. Devolve o VIDEO_ID, ou '' se o
   texto não for um vídeo válido. */
function extrairVideoId(url) {
  const texto = String(url ?? '').trim();
  const idValido = /^[\w-]{11}$/;
  if (idValido.test(texto)) return texto;
  let endereco;
  try { endereco = new URL(/^https?:\/\//i.test(texto) ? texto : 'https://' + texto); } catch { return ''; }
  const site = endereco.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
  const partes = endereco.pathname.split('/').filter(Boolean);
  let id = '';
  if (site === 'youtu.be') id = partes[0];
  else if (site === 'youtube.com' || site === 'youtube-nocookie.com') {
    id = ['shorts', 'embed', 'live'].includes(partes[0]) ? partes[1] : endereco.searchParams.get('v');
  }
  return idValido.test(id ?? '') ? id : '';
}

/* Aula exibida no banner principal (use o id dela) */
const CURSO_DESTAQUE = 'arco-organico-volumoso';

const TRILHAS = [
  {
    nome: 'Trilha 1 – Primeiros Passos', nivel: 'Iniciante', tom: '#ff7a94',
    cursos: [
      {
        id: 'reducao-calibragem', titulo: 'Redução e Calibragem de Balões',
        video: 'm9c1HOaPKfM', canal: 'Tudo Para Sua Festa', duracao: '0:34', capa: 't1-02-inflagem-calibragem.jpg',
        sinopse: 'Veja como reduzir um balão de 9 polegadas para 4,5 e deixar todos do mesmo tamanho, o passo que dá acabamento profissional à decoração.',
        materiais: ['Balões de látex de 9 polegadas', 'Bomba manual ou inflador elétrico', 'Medidor de balões']
      },
      {
        id: 'como-calibrar', titulo: 'Como Calibrar Corretamente',
        video: 'kwl9NGEIMrQ', canal: 'Globomundo Puebla', duracao: '1:01',
        sinopse: 'Reforce a calibragem com a demonstração de outro profissional e compare os jeitos de chegar à mesma medida em todos os balões. Vídeo em espanhol.',
        materiais: ['Balões de látex', 'Bomba manual ou inflador elétrico', 'Medidor de balões']
      },
      {
        id: 'centro-de-mesa', titulo: 'Centro de Mesa Completo',
        video: 'uulWUmgTNtY', canal: 'Balões São Roque', duracao: '57:12',
        sinopse: 'Uma aula longa para praticar com calma um centro de mesa com balões, um bom primeiro projeto para montar e vender.',
        materiais: ['Balões de látex em tamanhos variados', 'Base ou suporte para centro de mesa', 'Bomba manual ou inflador elétrico', 'Fitilho ou fio de nylon', 'Tesoura']
      }
    ]
  },
  {
    nome: 'Trilha 2 – Estruturas Clássicas e Desconstruídas', nivel: 'Intermediário', tom: '#ffb27a',
    cursos: [
      {
        id: 'arco-organico-volumoso', titulo: 'Arco Orgânico Volumoso',
        video: '9-BuIsCzV-w', canal: 'Balões São Roque', duracao: '19:29', capa: 't2-03-guirlandas-organicas.jpg',
        sinopse: 'O arco orgânico mistura tamanhos e foge da simetria. Nesta aula o assunto é volume: aquele aspecto cheio que valoriza qualquer painel.',
        materiais: ['Balões de látex em tamanhos variados', 'Inflador elétrico', 'Fio de nylon ou fita para arco', 'Suporte ou painel para fixação', 'Tesoura']
      },
      {
        id: 'arco-organico-parte-1', titulo: 'Arco de Balões Orgânico (Parte 1)',
        video: 'PVy3JYaD-F4', canal: 'Regiane DecorBaloes', duracao: '17:38',
        sinopse: 'Primeira parte de uma aula de arco orgânico, para acompanhar a montagem com atenção antes de tentar em casa.',
        materiais: ['Balões de látex em tamanhos variados', 'Bomba manual ou inflador elétrico', 'Fio de nylon ou fita para arco', 'Tesoura']
      },
      {
        id: 'arco-organico-rapido', titulo: 'Arco Orgânico Rápido',
        video: 'dL_OspL3MN0', canal: 'Regiane DecorBaloes', duracao: '1:01',
        sinopse: 'O arco orgânico em cerca de um minuto, ideal para rever antes de começar uma montagem.',
        materiais: ['Balões de látex em tamanhos variados', 'Bomba manual ou inflador elétrico', 'Fio de nylon ou fita para arco']
      },
      {
        id: 'arco-organico-facil', titulo: 'Arco Orgânico Fácil',
        video: 'g7eIKndz-PE', canal: 'Daiana Roma Baloes', duracao: '1:25',
        sinopse: 'Uma versão descomplicada do arco orgânico, boa para quem vai montar o primeiro.',
        materiais: ['Balões de látex em tamanhos variados', 'Bomba manual ou inflador elétrico', 'Fio de nylon ou fita para arco']
      }
    ]
  },
  {
    nome: 'Trilha 3 – Efeitos Visuais e Balões Especiais', nivel: 'Avançado', tom: '#7fe0e6',
    cursos: [
      {
        id: 'balao-encapsulado', titulo: 'Balão Encapsulado Passo a Passo',
        video: 'fdSyVH3y8uA', canal: 'Deh Beccalu', duracao: '11:01', capa: 't3-02-baloes-bubble.jpg',
        sinopse: 'Balões dentro de um balão transparente: um passo a passo do encapsulado, efeito muito pedido em festas infantis e chás.',
        materiais: ['Balão transparente', 'Mini balões de látex', 'Bomba manual', 'Fita ou laço para acabamento', 'Tesoura']
      },
      {
        id: 'encapsulados-organicos', titulo: 'Balões Encapsulados e Orgânicos',
        video: 'wmxYkvgaLj0', canal: 'Bruna Honório / Mary Decor', duracao: '0:30',
        sinopse: 'Uma aula de meio minuto sobre balões encapsulados, para combinar com a composição orgânica na mesma decoração.',
        materiais: ['Balões transparentes', 'Balões de látex em tamanhos variados', 'Bomba manual ou inflador elétrico']
      },
      {
        id: 'customizados-candy-color', titulo: 'Balões Customizados Tons Candy Color',
        video: 'wFyBnc2SRVA', canal: 'Personalize', duracao: '0:41',
        sinopse: 'Ideias de balões customizados na paleta candy color, com tons claros e doces.',
        materiais: ['Balões de látex em tons candy color', 'Bomba manual ou inflador elétrico']
      },
      {
        id: 'double-stuffing', titulo: 'Double Stuffing (Cores Exclusivas)',
        video: 'wd3Za4eq6uc', canal: 'CV Linens', duracao: '2:28', capa: 't3-01-double-stuffing.jpg',
        sinopse: 'Um balão dentro do outro cria tons que não existem na cartela dos fabricantes. Veja a técnica para montar as suas próprias cores. Vídeo em inglês.',
        materiais: ['Balões de látex claros para a camada externa', 'Balões de látex coloridos para a camada interna', 'Haste fina de ponta arredondada', 'Bomba manual']
      }
    ]
  },
  {
    nome: 'Trilha 4 – Esculturas e Modelagem Avançada', nivel: 'Especialista', tom: '#a99cff',
    cursos: [
      {
        id: 'cachorrinho-260', titulo: 'Cachorrinho com Balão 260 (Completo)',
        video: 'yLwmqXRmhGQ', canal: 'Aprendi.net - Esculturas de Balões', duracao: '5:14', capa: 't4-01-modelagem-260.jpg',
        sinopse: 'O cachorrinho é a porta de entrada da modelagem: com ele você treina as torções que voltam em quase todas as outras esculturas.',
        materiais: ['Balões 260 (canudo)', 'Bomba manual para balão canudo']
      },
      {
        id: 'cachorro-escultura', titulo: 'Cachorro — Escultura de Balões',
        video: 'waOxd9ygZHY', canal: 'umComo', duracao: '1:45',
        sinopse: 'O mesmo clássico em menos de dois minutos, para fixar a ordem das dobras.',
        materiais: ['Balões 260 (canudo)', 'Bomba manual para balão canudo']
      },
      {
        id: 'cachorro-bexiga', titulo: 'Cachorro com Bexiga',
        video: 'MhVGmUM-Nmk', canal: 'Eduque com todo amor', duracao: '1:00',
        sinopse: 'Um minuto de cachorro com bexiga, para praticar e repetir junto com as crianças, sempre com um adulto por perto.',
        materiais: ['Balões 260 (canudo)', 'Bomba manual para balão canudo']
      }
    ]
  }
];

/* Trilha 5: chamada do sistema financeiro, exibida depois da Trilha 4.
   Preencha "link" com o endereço de venda ou de cadastro. Enquanto ele
   estiver vazio, o botão aparece como "Em breve" e não leva a lugar algum. */
const SISTEMA_FINANCEIRO = {
  trilha: 'Trilha 5 – Gestão e Lucro',
  titulo: 'Sistema de Controle Financeiro para Decoradores',
  texto: 'Decoração bonita também precisa dar lucro. Registre o que entra e o que sai de cada festa e saiba quanto sobra de verdade, na web ou no app.',
  botao: 'Conhecer o sistema',
  link: '',
  imagem: 't2-04-paredes-paineis.jpg'
};
