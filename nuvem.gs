// Agenda na nuvem: roda na sua conta do Google e recebe os dados do app.
// Cria no Drive a pasta "Agenda Josué Soares", com a planilha, os arquivos anexados e uma cópia por dia.
// O endereço deste app da Web funciona como senha: não divulgue.
const PASTA = 'Agenda Josué Soares', DIAS = 30;
const memo = PropertiesService.getScriptProperties();

function doGet() {
  return HtmlService.createHtmlOutput('<p style="font:20px sans-serif;margin:32px">Funcionou. Copie o endereço desta página e cole no app, em Mais, Planilha na nuvem.</p>');
}

function doPost(e) {
  const trava = LockService.getScriptLock();
  let r;
  try {
    trava.waitLock(30000);
    const p = JSON.parse(e.postData.contents);
    if (!Object.prototype.hasOwnProperty.call(ACOES, p.acao)) throw new Error('Pedido desconhecido');
    r = ACOES[p.acao](p);
    SpreadsheetApp.flush();
  } catch (x) { r = {erro: String(x && x.message || x)}; }
  finally { trava.releaseLock(); }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

const ACOES = {
  // O que já existe na nuvem.
  ver() {
    const f = arquivo('copia');
    return {ok: true, rev: memo.getProperty('rev') || '', temCopia: !!f, itens: +(memo.getProperty('itens') || 0), planilha: f ? planilha().getUrl() : ''};
  },
  // Recebe a agenda inteira. Se outro aparelho mudou a nuvem depois da última leitura, não grava por cima.
  salvar(p) {
    const rev = memo.getProperty('rev') || '';
    if (rev && rev !== p.base && memo.getProperty('aparelho') !== p.aparelho) return {conflito: true};
    const texto = JSON.stringify(p.dados), hoje = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    gravar('copia', 'agenda-copia.json', texto);
    gravar('dia_' + hoje, 'agenda-' + hoje + '.json', texto, subpasta('Cópias por dia'));
    limparDias();
    const usados = {};
    p.dados.arquivos.forEach(a => { usados['anexo_' + a.id] = true; });
    memo.getKeys().filter(k => k.indexOf('anexo_') === 0 && !usados[k]).forEach(apagar);
    p.abas.forEach(escrever);
    const nova = Utilities.getUuid();
    memo.setProperties({rev: nova, aparelho: p.aparelho, itens: String(p.dados.trabalhos.length)});
    return {ok: true, rev: nova, planilha: planilha().getUrl(), faltam: p.dados.arquivos.map(a => a.id).filter(id => !arquivo('anexo_' + id))};
  },
  // Linhas da aba Entrada que o app ainda não leu.
  entrada(p) {
    const s = entrada(p.colunas), n = s.getLastRow() - 1;
    if (n < 1) return {ok: true, linhas: []};
    const area = s.getRange(2, 1, n, s.getLastColumn()), titulos = s.getRange(1, 1, 1, s.getLastColumn()).getDisplayValues()[0];
    const cod = titulos.indexOf('Código'), sit = titulos.indexOf('Situação'), linhas = [];
    if (cod < 0 || sit < 0) throw new Error('A aba Entrada perdeu os títulos Código ou Situação');
    area.getDisplayValues().forEach((v, i) => {
      if (v[sit].trim() || !v.some((x, k) => k !== cod && x.trim())) return;
      if (!v[cod]) s.getRange(i + 2, cod + 1, 1, 1).setValues([[v[cod] = Utilities.getUuid()]]);
      const o = {}; titulos.forEach((t, k) => { o[t] = v[k].trim(); });
      linhas.push(o);
    });
    return {ok: true, linhas: linhas};
  },
  // Escreve na coluna Situação o que o app fez com cada linha.
  entrou(p) {
    const s = entrada(p.colunas), n = s.getLastRow() - 1, titulos = s.getRange(1, 1, 1, s.getLastColumn()).getDisplayValues()[0];
    if (n < 1) return {ok: true};
    s.getRange(2, titulos.indexOf('Código') + 1, n, 1).getDisplayValues().forEach((v, i) => {
      if (Object.prototype.hasOwnProperty.call(p.situacao, v[0])) s.getRange(i + 2, titulos.indexOf('Situação') + 1, 1, 1).setValues([[p.situacao[v[0]]]]);
    });
    return {ok: true};
  },
  anexo(p) {
    if (!arquivo('anexo_' + p.id)) {
      const f = subpasta('Arquivos').createFile(Utilities.newBlob(Utilities.base64Decode(p.conteudo), p.tipo || 'application/octet-stream', p.nome));
      memo.setProperty('anexo_' + p.id, f.getId());
    }
    return {ok: true};
  },
  trazer() {
    const f = arquivo('copia');
    if (!f) throw new Error('Ainda não há cópia na nuvem');
    return {ok: true, rev: memo.getProperty('rev') || '', dados: JSON.parse(f.getBlob().getDataAsString('UTF-8'))};
  },
  pegar(p) {
    const f = arquivo('anexo_' + p.id);
    return f ? {ok: true, conteudo: Utilities.base64Encode(f.getBlob().getBytes())} : {falta: true};
  }
};

// ---------- Drive ----------
function pasta() {
  const id = memo.getProperty('pasta');
  if (id) try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (x) {}
  const f = DriveApp.createFolder(PASTA);
  memo.setProperty('pasta', f.getId());
  return f;
}
function subpasta(nome) {
  const l = pasta().getFoldersByName(nome);
  return l.hasNext() ? l.next() : pasta().createFolder(nome);
}
function arquivo(chave) {
  const id = memo.getProperty(chave);
  if (!id) return null;
  try { const f = DriveApp.getFileById(id); return f.isTrashed() ? null : f; } catch (x) { return null; }
}
function gravar(chave, nome, texto, onde) {
  const f = arquivo(chave);
  if (f) f.setContent(texto);
  else memo.setProperty(chave, (onde || pasta()).createFile(nome, texto, 'application/json').getId());
}
function apagar(chave) {
  const f = arquivo(chave);
  if (f) f.setTrashed(true);
  memo.deleteProperty(chave);
}
function limparDias() {
  memo.getKeys().filter(k => k.indexOf('dia_') === 0).sort().slice(0, -DIAS).forEach(apagar);
}

// ---------- planilha ----------
let aberta = null;
function planilha() {
  if (aberta) return aberta;
  const f = arquivo('planilha');
  if (f) return aberta = SpreadsheetApp.openById(f.getId());
  aberta = SpreadsheetApp.create(PASTA);
  aberta.setSpreadsheetLocale('pt_BR');
  DriveApp.getFileById(aberta.getId()).moveTo(pasta());
  memo.setProperty('planilha', aberta.getId());
  return aberta;
}
function entrada(colunas) {
  let s = planilha().getSheetByName('Entrada');
  if (s) return s;
  s = planilha().insertSheet('Entrada', planilha().getSheets().length);
  s.getRange(1, 1, s.getMaxRows(), colunas.length).setNumberFormat('@');
  s.getRange(1, 1, 1, colunas.length).setValues([colunas]).setFontWeight('bold').setBackground('#a9bda0').setFontColor('#0b0c0b');
  s.setFrozenRows(1);
  return s;
}
const FORMATO = {data: 'dd/mm/yyyy', dinheiro: '"R$" #,##0.00', texto: '@'};
// aba: {nome, colunas: [[título, tipo]], linhas}
function escrever(aba) {
  const p = planilha(), n = aba.colunas.length;
  let s = p.getSheetByName(aba.nome);
  if (!s) {
    const vazia = p.getSheets().filter(x => x.getLastRow() === 0)[0];
    s = vazia && memo.getProperty('planilhaPronta') !== p.getId() ? vazia.setName(aba.nome) : p.insertSheet(aba.nome, p.getSheets().length);
    memo.setProperty('planilhaPronta', p.getId());
  }
  s.clearContents();
  const linhas = aba.linhas.length;
  if (s.getMaxRows() < linhas + 1) s.insertRowsAfter(s.getMaxRows(), linhas + 1 - s.getMaxRows());
  if (s.getMaxColumns() < n) s.insertColumnsAfter(s.getMaxColumns(), n - s.getMaxColumns());
  s.getRange(1, 1, 1, n).setValues([aba.colunas.map(c => c[0])]).setFontWeight('bold').setBackground('#0b0c0b').setFontColor('#f2f3f0');
  s.setFrozenRows(1);
  if (!linhas) return;
  aba.colunas.forEach((c, i) => s.getRange(2, i + 1, linhas, 1).setNumberFormat(FORMATO[c[1]]));
  s.getRange(2, 1, linhas, n).setValues(aba.linhas);
}
