/* ===================== PROTEÇÃO DE ACESSO ===================== */
(function verificarLogin() {
  if (sessionStorage.getItem('ruralzao_logado') !== '1') {
    window.location.replace('../index.html');
  }
})();

/* ===================== DADOS DO CAMPEONATO ===================== */
const grupos = [
  { letra: 'A', times: [
    { nome: 'Palmeira',  j:3, v:3, e:0, d:0, gp:11, gc:3 },
    { nome: 'Boca jr',   j:3, v:2, e:0, d:1, gp:4,  gc:6 },
    { nome: 'Caiçara',   j:3, v:0, e:1, d:2, gp:5,  gc:6 },
    { nome: 'Engenhão',  j:3, v:0, e:1, d:2, gp:10, gc:10 },
  ]},
  { letra: 'B', times: [
    { nome: 'Barro dos lopes', j:3, v:3, e:0, d:0, gp:9, gc:0 },
    { nome: 'Lagoa FC',        j:3, v:2, e:0, d:1, gp:2, gc:2 },
    { nome: 'Barcelona',       j:3, v:0, e:1, d:2, gp:3, gc:6 },
    { nome: 'Lapa',            j:3, v:0, e:1, d:2, gp:1, gc:7 },
  ]},
  { letra: 'C', times: [
    { nome: 'Juventus',      j:3, v:2, e:1, d:0, gp:13, gc:1 },
    { nome: 'Cantinho',      j:3, v:2, e:1, d:0, gp:5,  gc:2 },
    { nome: 'Buriti grande', j:3, v:1, e:0, d:2, gp:10, gc:4 },
    { nome: 'Confiança',     j:3, v:0, e:0, d:3, gp:1,  gc:23 },
  ]},
  { letra: 'D', times: [
    { nome: 'Serrano',     j:3, v:2, e:1, d:0, gp:11, gc:1 },
    { nome: 'Catimbeiros', j:3, v:2, e:0, d:1, gp:3,  gc:3 },
    { nome: 'Cipó',        j:3, v:1, e:1, d:1, gp:0,  gc:5 },
    { nome: 'Péquis',      j:3, v:0, e:0, d:3, gp:1,  gc:14 },
  ]},
  { letra: 'E', times: [
    { nome: 'Verdão',     j:3, v:2, e:1, d:0, gp:5, gc:2 },
    { nome: 'Arara city', j:3, v:2, e:0, d:1, gp:5, gc:4 },
    { nome: 'Voadores',   j:3, v:1, e:1, d:1, gp:5, gc:6 },
    { nome: 'Vale FC',    j:2, v:0, e:0, d:2, gp:1, gc:6 },
  ]},
  { letra: 'F', times: [
    { nome: 'River plate', j:3, v:1, e:1, d:1, gp:2, gc:3 },
    { nome: 'Placas',      j:3, v:2, e:0, d:1, gp:6, gc:2 },
    { nome: 'Terra dura',  j:3, v:1, e:1, d:1, gp:2, gc:2 },
    { nome: 'Carnaúba',    j:3, v:0, e:2, d:1, gp:2, gc:5 },
  ]},
  { letra: 'G', times: [
    { nome: 'santana',      j:3, v:2, e:0, d:1, gp:4, gc:4 },
    { nome: 'real rodrigo', j:3, v:2, e:0, d:1, gp:7, gc:5 },
    { nome: 'Real madruga', j:3, v:1, e:0, d:1, gp:2, gc:1 },
    { nome: 'Juventude',    j:3, v:0, e:0, d:2, gp:1, gc:15 },
  ]},
  { letra: 'H', times: [
    { nome: 'Real barça',   j:3, v:3, e:0, d:0, gp:11, gc:0 },
    { nome: 'Real balde',   j:3, v:1, e:1, d:1, gp:4, gc:4 },
    { nome: 'Cancão',       j:3, v:1, e:0, d:2, gp:2, gc:7 },
    { nome: 'Real caiçara', j:3, v:0, e:1, d:2, gp:0, gc:5 },
  ]}
];

const LOCAIS_QUARTAS = [
  { confronto: 1, ida: 'Campo do real rodrigo', volta: 'Campo do Cantinho', dataIda: '26/06/2026', dataVolta: '19/07/2026' },
  { confronto: 2, ida: 'Campo do Juventus',     volta: 'Campo do Palmeira', dataIda: '26/06/2026', dataVolta: '19/07/2026' },
  { confronto: 3, ida: 'Campo do Barro dos Lopes', volta: 'Campo do Serrano', dataIda: '27/06/2026', dataVolta: '19/07/2026' },
  { confronto: 4, ida: 'Campo do Boca jr',      volta: 'Campo do Verdão', dataIda: '27/06/2026', dataVolta: '19/07/2026' },
];

const LOCAIS_SEMI = [
  { jogo: 1, local: 'Estádio Municipal José Teixeira Santos - Arena do Guerreiro', data: '02/08/2026' },
  { jogo: 2, local: 'Estádio Municipal José Teixeira Santos - Arena do Guerreiro', data: '02/08/2026' },
];

const LOCAL_FINAL = 'Estádio Municipal José Teixeira Santos - Arena do Guerreiro';
const DATA_FINAL = '11/08/2026';

const QUARTAS_FIXAS = [
  { q: 1, casa: 'real rodrigo', fora: 'Cantinho' },
  { q: 2, casa: 'Juventus',     fora: 'Palmeira' },
  { q: 3, casa: 'Barro dos lopes', fora: 'Serrano' },
  { q: 4, casa: 'Boca jr',      fora: 'Verdão' },
];

/* ===================== FUNÇÕES AUXILIARES ===================== */
function calcPts(t) { return t.v * 3 + t.e; }
function calcSG(t)  { return t.gp - t.gc; }

function sortTimes(times) {
  return [...times].sort((a, b) => {
    const ptsDiff = calcPts(b) - calcPts(a);
    if (ptsDiff !== 0) return ptsDiff;
    const sgDiff = calcSG(b) - calcSG(a);
    if (sgDiff !== 0) return sgDiff;
    return b.gp - a.gp;
  });
}

function getClassificados() {
  return grupos.map(g => {
    const sorted = sortTimes(g.times);
    return { grupo: g.letra, primeiro: sorted[0], segundo: sorted[1] };
  });
}

function getOitavasConfrontos() {
  const cl = getClassificados();
  const find = (l) => cl.find(x => x.grupo === l);
  return [
    { jogo: 1, casa: { time: find('A').primeiro, grupo: 'A', pos: '1º' }, fora: { time: find('H').segundo, grupo: 'H', pos: '2º' }, local: 'Campo do Palmeira', data: '28/06/2026' },
    { jogo: 2, casa: { time: find('B').primeiro, grupo: 'B', pos: '1º' }, fora: { time: find('G').segundo, grupo: 'G', pos: '2º' }, local: 'Campo do Barro dos Lopes', data: '28/06/2026' },
    { jogo: 3, casa: { time: find('C').primeiro, grupo: 'C', pos: '1º' }, fora: { time: find('F').segundo, grupo: 'F', pos: '2º' }, local: 'Campo do Juventus', data: '28/06/2026' },
    { jogo: 4, casa: { time: find('D').primeiro, grupo: 'D', pos: '1º' }, fora: { time: find('E').segundo, grupo: 'E', pos: '2º' }, local: 'Campo do Serrano', data: '29/06/2026' },
    { jogo: 5, casa: { time: find('E').primeiro, grupo: 'E', pos: '1º' }, fora: { time: find('D').segundo, grupo: 'D', pos: '2º' }, local: 'Campo do Verdão', data: '29/06/2026' },
    { jogo: 6, casa: { time: find('F').primeiro, grupo: 'F', pos: '1º' }, fora: { time: find('C').segundo, grupo: 'C', pos: '2º' }, local: 'Campo do Placas', data: '29/06/2026' },
    { jogo: 7, casa: { time: find('G').primeiro, grupo: 'G', pos: '1º' }, fora: { time: find('B').segundo, grupo: 'B', pos: '2º' }, local: 'Campo do santana', data: '30/06/2026' },
    { jogo: 8, casa: { time: find('H').primeiro, grupo: 'H', pos: '1º' }, fora: { time: find('A').segundo, grupo: 'A', pos: '2º' }, local: 'Campo do Real barça', data: '30/06/2026' },
  ];
}

function popularSelectTimes(selectId) {
  const todosTimes = grupos.flatMap(g => g.times.map(t => t.nome)).sort((a, b) => a.localeCompare(b));
  const sel = document.getElementById(selectId);
  if (sel) {
    sel.innerHTML = todosTimes.map(nome => `<option value="${nome}">${nome}</option>`).join('');
  }
}

/* ===================== STORAGE ===================== */
function storageKey(fase, id) { return `ruralzao_${fase}_${id}`; }
function salvarResultado(fase, id, gcasa, gfora, penalti = false) {
  localStorage.setItem(storageKey(fase, id), JSON.stringify({ gcasa, gfora, penalti }));
}
function limparResultado(fase, id) {
  localStorage.removeItem(storageKey(fase, id));
}
function getResultado(fase, id) {
  const val = localStorage.getItem(storageKey(fase, id));
  return val ? JSON.parse(val) : null;
}

/* ===================== HEADER & LOGOUT ===================== */
function renderHeader(paginaAtiva) {
  const links = [
    { id: 'inicio', label: 'Início', href: '../inicio/index.html' },
    { id: 'grupos', label: 'Grupos', href: '../grupos/index.html' },
    { id: 'classificacao', label: 'Classificação', href: '../classificacao/index.html' },
    { id: 'oitavas', label: 'Oitavas', href: '../oitavas/index.html' },
    { id: 'quartas', label: 'Quartas', href: '../quartas/index.html' },
    { id: 'semifinal', label: 'Semi / Final', href: '../semifinal/index.html' },
    { id: 'artilheiros', label: 'Artilheiros', href: '../artilheiros/index.html' },
    { id: 'cartoes', label: 'Cartões', href: '../cartoes/index.html' },
  ];

  const navHtml = links.map(l =>
    `<a href="${l.href}" class="${l.id === paginaAtiva ? 'active' : ''}">${l.label}</a>`
  ).join('');

  const usuarioLogado = sessionStorage.getItem('ruralzao_usuario') || '';

  document.getElementById('app-header').innerHTML = `
    <div class="header-inner">
      <div class="logo-area">
        <div class="logo-icon">
          <img src="../rural.img.png" alt="Logo Ruralzão">
        </div>
        <div class="logo-text">
          <span class="logo-title">Ruralzão</span>
          <span class="logo-sub">Campeonato do Interior</span>
        </div>
      </div>
      <nav>
        ${navHtml}
        <button class="logout-btn" onclick="doLogout()" title="Sair (${usuarioLogado})">Sair</button>
      </nav>
    </div>`;
}

function doLogout() {
  sessionStorage.removeItem('ruralzao_logado');
  sessionStorage.removeItem('ruralzao_usuario');
  window.location.replace('../index.html');
}

/* ===================== CARD DE JOGO ===================== */
function jogoCardHTML(opts) {
  const { fase, id, label, legBadge, casaNome, foraNome, casaBadge, foraBadge, local, data, isFinal } = opts;
  const resultado = getResultado(fase, id);
  const temResultado = resultado !== null;
  const penalti = temResultado ? (resultado.penalti || false) : false;

  let vencedor = null;
  if (temResultado) {
    if (resultado.gcasa > resultado.gfora) vencedor = 'casa';
    else if (resultado.gfora > resultado.gcasa) vencedor = 'fora';
  }

  const nomeCasaClass = temResultado ? (vencedor === 'casa' ? 'time-nome vencedor' : vencedor === 'fora' ? 'time-nome perdedor' : 'time-nome') : 'time-nome';
  const nomeForaClass = temResultado ? (vencedor === 'fora' ? 'time-nome vencedor' : vencedor === 'casa' ? 'time-nome perdedor' : 'time-nome') : 'time-nome';

  let placarHtml = '';
  if (temResultado) {
    placarHtml = `
      <div class="jogo-placar">
        <span class="placar-num">${resultado.gcasa}</span>
        <span class="placar-sep">×</span>
        <span class="placar-num">${resultado.gfora}</span>
      </div>
      ${penalti ? '<div style="font-family:\'Barlow Condensed\',sans-serif;font-size:10px;letter-spacing:2px;color:#c8940a;text-transform:uppercase;margin-top:2px;">⚡ Pênaltis</div>' : ''}`;
  } else {
    placarHtml = `<div class="vs-text">VS</div>`;
  }

  const legBadgeHtml = legBadge ? `<span class="jogo-leg-badge ${legBadge.cls}">${legBadge.txt}</span>` : '';
  const cardClass = (isFinal ? 'jogo-card final-jogo-card' : 'jogo-card') + (temResultado ? ' tem-resultado' : '');

  return `
    <div class="${cardClass}">
      <div class="jogo-header">
        <div class="jogo-header-left">
          <span class="jogo-num">${label} ${legBadgeHtml}</span>
          <span class="jogo-local">📍 ${local || 'A definir'}</span>
          ${data ? `<span class="jogo-data">🗓️ ${data}</span>` : ''}
        </div>
        <span class="jogo-status ${temResultado ? 'encerrado' : 'aguardando'}">${temResultado ? '✓ Encerrado' : 'Aguardando'}</span>
      </div>
      <div class="jogo-body">
        <div class="jogo-times">
          <div class="jogo-time">
            ${casaBadge ? `<span class="time-grupo-badge">${casaBadge}</span>` : ''}
            <span class="${nomeCasaClass}">${casaNome || '— A definir —'}</span>
          </div>
          <div class="jogo-vs-area">${placarHtml}</div>
          <div class="jogo-time time-direita">
            ${foraBadge ? `<span class="time-grupo-badge">${foraBadge}</span>` : ''}
            <span class="${nomeForaClass}">${foraNome || '— A definir —'}</span>
          </div>
        </div>
        <div class="placar-inputs">
          <input class="placar-input" id="gc-${fase}-${id}" type="number" min="0" max="99" placeholder="0" value="${temResultado ? resultado.gcasa : ''}">
          <span class="placar-input-sep">×</span>
          <input class="placar-input" id="gf-${fase}-${id}" type="number" min="0" max="99" placeholder="0" value="${temResultado ? resultado.gfora : ''}">
          <label class="penalti-check">
            <input type="checkbox" id="pen-${fase}-${id}" ${penalti ? 'checked' : ''}>
            ⚡ Pênalti
          </label>
          <button class="salvar-btn" onclick="salvarJogo('${fase}', ${id})">${temResultado ? '✎ Editar' : '✔ Salvar'}</button>
          ${temResultado ? `<button class="limpar-btn" onclick="limparJogo('${fase}', ${id})">✕</button>` : ''}
        </div>
      </div>
    </div>`;
}
