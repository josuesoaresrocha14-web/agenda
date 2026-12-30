'use strict';
{
const $ = s => document.querySelector(s), app = $('#app');
const STATUS = {orcado: 'Orçado', confirmado: 'Confirmado', cancelado: 'Cancelado'};
// Tudo fica na mesma lista. Só "trabalho" tem cliente, valor e assinatura.
const TIPOS = {trabalho: 'Trabalho', igreja: 'Igreja', lazer: 'Lazer', pessoal: 'Pessoal'};
// Logo oficial em contorno (manual da marca): J, ponto verde, nome e profissão.
const LOGO = {j: 'M65.5 12H78.5V58A28.5 28.5 0 0 1 21.5 58H34.5A15.5 15.5 0 0 0 65.5 58Z', nome: 'M87.29 42.5Q83.65 42.5 81.38 40.31Q79.12 38.11 78.83 34.26L82.93 33.79Q83.11 36.35 84.21 37.5Q85.31 38.65 87.29 38.65Q89.56 38.65 90.51 37.18Q91.46 35.7 91.46 33V20.62H81.89V16.91H95.64V33.25Q95.64 36.1 94.63 38.18Q93.62 40.27 91.75 41.39Q89.88 42.5 87.29 42.5ZM107.38 42.32Q104.86 42.32 102.84 41.14Q100.82 39.95 99.69 37.86Q98.56 35.77 98.56 33.11Q98.56 30.44 99.69 28.36Q100.82 26.27 102.82 25.1Q104.82 23.93 107.38 23.93Q109.97 23.93 111.93 25.1Q113.89 26.27 115.04 28.36Q116.2 30.44 116.2 33.11Q116.2 35.77 115.06 37.86Q113.93 39.95 111.93 41.14Q109.93 42.32 107.38 42.32ZM107.41 38.8Q108.89 38.8 109.97 38.11Q111.05 37.43 111.62 36.13Q112.2 34.84 112.2 33.11Q112.2 31.34 111.62 30.07Q111.05 28.79 109.97 28.1Q108.89 27.42 107.41 27.42Q105.86 27.42 104.78 28.12Q103.7 28.82 103.13 30.08Q102.55 31.34 102.55 33.11Q102.55 34.84 103.13 36.13Q103.7 37.43 104.78 38.11Q105.86 38.8 107.41 38.8ZM125.2 42.32Q123.29 42.32 121.81 41.77Q120.34 41.21 119.33 40.34Q118.32 39.48 117.67 38.62L120.41 36.24Q121.09 37.36 122.3 38.22Q123.5 39.08 125.23 39.08Q126.67 39.08 127.52 38.47Q128.36 37.86 128.36 36.96Q128.36 36.17 127.82 35.72Q127.28 35.27 126.42 34.94Q125.56 34.62 124.51 34.37Q123.5 34.12 122.46 33.74Q121.42 33.36 120.53 32.78Q119.65 32.21 119.11 31.31Q118.57 30.41 118.57 29.08Q118.57 26.74 120.37 25.33Q122.17 23.93 125.09 23.93Q127.18 23.93 128.9 24.76Q130.63 25.58 131.6 27.24L129.12 29.15Q128.4 28.07 127.32 27.53Q126.24 26.99 124.98 26.99Q123.83 26.99 123.05 27.46Q122.28 27.92 122.28 28.68Q122.28 29.26 122.64 29.62Q123 29.98 123.76 30.26Q124.51 30.55 125.66 30.84Q126.74 31.09 127.9 31.45Q129.05 31.81 130.04 32.41Q131.03 33 131.66 33.99Q132.29 34.98 132.29 36.53Q132.29 38.26 131.41 39.57Q130.52 40.88 128.92 41.6Q127.32 42.32 125.2 42.32ZM141.36 42.32Q139.27 42.32 137.85 41.5Q136.43 40.67 135.71 39.12Q134.99 37.57 134.99 35.38V24.25H138.98V34.3Q138.98 35.7 139.33 36.73Q139.67 37.75 140.44 38.29Q141.22 38.83 142.55 38.83Q144.1 38.83 144.98 38.02Q145.86 37.21 146.24 35.65Q146.62 34.08 146.62 31.88V24.25H150.61V42H146.62V38.18L147.3 38.44Q146.47 40.45 144.91 41.39Q143.34 42.32 141.36 42.32ZM162.2 42.32Q159.97 42.32 158.33 41.6Q156.7 40.88 155.65 39.59Q154.61 38.29 154.1 36.65Q153.6 35.02 153.6 33.25Q153.6 31.49 154.09 29.81Q154.57 28.14 155.58 26.81Q156.59 25.48 158.17 24.7Q159.76 23.93 161.92 23.93Q163.97 23.93 165.5 24.63Q167.03 25.33 168.04 26.57Q169.04 27.82 169.53 29.4Q170.02 30.98 170.02 32.78Q170.02 33.04 170 33.5Q169.98 33.97 169.91 34.44H157.6Q157.74 36.56 159.04 37.68Q160.33 38.8 162.35 38.8Q163.82 38.8 165.05 38.33Q166.27 37.86 167.28 36.85L169.48 39.52Q168.36 40.52 167.24 41.14Q166.13 41.75 164.92 42.04Q163.72 42.32 162.2 42.32ZM166.09 32.42Q166.16 32.14 166.18 31.85Q166.2 31.56 166.2 31.27Q166.2 30.48 165.93 29.76Q165.66 29.04 165.12 28.48Q164.58 27.92 163.79 27.58Q163 27.24 161.99 27.24Q160.58 27.24 159.63 27.85Q158.68 28.46 158.15 29.42Q157.63 30.37 157.52 31.49H167.39ZM160.48 22.02 164.44 16.91H168.76L163.39 22.02ZM189.78 42.47Q185.82 42.47 183.32 40.42Q180.82 38.36 180.24 34.94L184.31 33.94Q184.7 36.31 186.2 37.54Q187.69 38.76 189.89 38.76Q191.11 38.76 192.08 38.31Q193.06 37.86 193.61 37.03Q194.17 36.2 194.17 35.16Q194.17 34.04 193.56 33.31Q192.95 32.57 191.8 31.97Q190.64 31.38 188.99 30.73Q186.72 29.87 185.14 28.86Q183.55 27.85 182.72 26.47Q181.9 25.08 181.9 23.17Q181.9 21.19 182.87 19.66Q183.84 18.13 185.6 17.27Q187.37 16.4 189.67 16.4Q192.16 16.4 194.06 17.52Q195.97 18.64 197.12 20.9L193.81 22.92Q193.06 21.55 191.98 20.81Q190.9 20.08 189.53 20.08Q188.56 20.08 187.76 20.45Q186.97 20.83 186.52 21.52Q186.07 22.2 186.07 23.1Q186.07 24.04 186.61 24.74Q187.15 25.44 188.29 26.02Q189.42 26.59 191.18 27.28Q193.45 28.14 195.04 29.15Q196.62 30.16 197.47 31.54Q198.31 32.93 198.31 34.91Q198.31 37.1 197.23 38.8Q196.15 40.49 194.23 41.48Q192.3 42.47 189.78 42.47ZM209.15 42.32Q206.63 42.32 204.61 41.14Q202.6 39.95 201.46 37.86Q200.33 35.77 200.33 33.11Q200.33 30.44 201.46 28.36Q202.6 26.27 204.59 25.1Q206.59 23.93 209.15 23.93Q211.74 23.93 213.7 25.1Q215.66 26.27 216.82 28.36Q217.97 30.44 217.97 33.11Q217.97 35.77 216.83 37.86Q215.7 39.95 213.7 41.14Q211.7 42.32 209.15 42.32ZM209.18 38.8Q210.66 38.8 211.74 38.11Q212.82 37.43 213.4 36.13Q213.97 34.84 213.97 33.11Q213.97 31.34 213.4 30.07Q212.82 28.79 211.74 28.1Q210.66 27.42 209.18 27.42Q207.64 27.42 206.56 28.12Q205.48 28.82 204.9 30.08Q204.32 31.34 204.32 33.11Q204.32 34.84 204.9 36.13Q205.48 37.43 206.56 38.11Q207.64 38.8 209.18 38.8ZM232.37 42 232.08 39.01V30.8Q232.08 29.08 231.04 28.19Q229.99 27.31 228.12 27.31Q226.68 27.31 225.29 27.87Q223.91 28.43 222.76 29.58L220.52 26.95Q222.25 25.33 224.2 24.63Q226.14 23.93 228.44 23.93Q232.04 23.93 234.04 25.75Q236.04 27.56 236.04 30.8V42ZM226.86 42.32Q224.88 42.32 223.35 41.6Q221.82 40.88 220.97 39.59Q220.13 38.29 220.13 36.56Q220.13 35.09 220.76 34.01Q221.39 32.93 222.4 32.32Q223.26 31.78 224.41 31.54Q225.56 31.31 226.82 31.31H232.4V34.3H227.4Q226.75 34.3 226.1 34.42Q225.46 34.55 224.95 34.87Q224.59 35.16 224.36 35.59Q224.12 36.02 224.12 36.6Q224.12 37.75 225.01 38.42Q225.89 39.08 227.36 39.08Q228.66 39.08 229.72 38.51Q230.78 37.93 231.43 36.92Q232.08 35.92 232.08 34.66L233.3 36.64Q232.87 38.51 231.94 39.79Q231 41.06 229.7 41.69Q228.41 42.32 226.86 42.32ZM239.6 42V24.25H243.64V29.04L242.88 29.15Q243.06 27.6 243.92 26.43Q244.79 25.26 246.03 24.59Q247.27 23.93 248.5 23.93Q249.36 23.93 250.15 24.14Q250.94 24.36 251.81 24.86L249.86 28.46Q249.47 28.21 248.84 28.05Q248.21 27.89 247.63 27.89Q246.88 27.89 246.14 28.18Q245.4 28.46 244.82 29.06Q244.25 29.65 243.96 30.59Q243.78 31.09 243.69 31.9Q243.6 32.71 243.6 34.15V42ZM260.63 42.32Q258.4 42.32 256.76 41.6Q255.12 40.88 254.08 39.59Q253.03 38.29 252.53 36.65Q252.02 35.02 252.02 33.25Q252.02 31.49 252.51 29.81Q253 28.14 254 26.81Q255.01 25.48 256.6 24.7Q258.18 23.93 260.34 23.93Q262.39 23.93 263.92 24.63Q265.45 25.33 266.46 26.57Q267.47 27.82 267.95 29.4Q268.44 30.98 268.44 32.78Q268.44 33.04 268.42 33.5Q268.4 33.97 268.33 34.44H256.02Q256.16 36.56 257.46 37.68Q258.76 38.8 260.77 38.8Q262.25 38.8 263.47 38.33Q264.7 37.86 265.7 36.85L267.9 39.52Q266.78 40.52 265.67 41.14Q264.55 41.75 263.35 42.04Q262.14 42.32 260.63 42.32ZM264.52 32.42Q264.59 32.14 264.61 31.85Q264.62 31.56 264.62 31.27Q264.62 30.48 264.35 29.76Q264.08 29.04 263.54 28.48Q263 27.92 262.21 27.58Q261.42 27.24 260.41 27.24Q259.01 27.24 258.05 27.85Q257.1 28.46 256.58 29.42Q256.06 30.37 255.95 31.49H265.81ZM277.48 42.32Q275.57 42.32 274.09 41.77Q272.62 41.21 271.61 40.34Q270.6 39.48 269.95 38.62L272.69 36.24Q273.37 37.36 274.58 38.22Q275.78 39.08 277.51 39.08Q278.95 39.08 279.8 38.47Q280.64 37.86 280.64 36.96Q280.64 36.17 280.1 35.72Q279.56 35.27 278.7 34.94Q277.84 34.62 276.79 34.37Q275.78 34.12 274.74 33.74Q273.7 33.36 272.81 32.78Q271.93 32.21 271.39 31.31Q270.85 30.41 270.85 29.08Q270.85 26.74 272.65 25.33Q274.45 23.93 277.37 23.93Q279.46 23.93 281.18 24.76Q282.91 25.58 283.88 27.24L281.4 29.15Q280.68 28.07 279.6 27.53Q278.52 26.99 277.26 26.99Q276.11 26.99 275.33 27.46Q274.56 27.92 274.56 28.68Q274.56 29.26 274.92 29.62Q275.28 29.98 276.04 30.26Q276.79 30.55 277.94 30.84Q279.02 31.09 280.18 31.45Q281.33 31.81 282.32 32.41Q283.31 33 283.94 33.99Q284.57 34.98 284.57 36.53Q284.57 38.26 283.69 39.57Q282.8 40.88 281.2 41.6Q279.6 42.32 277.48 42.32Z', sub: 'M81.02 70V61.03H79.21V59.65H81.02V58.83Q81.02 57.61 81.55 56.8Q82.09 55.99 82.98 55.59Q83.87 55.2 84.92 55.2Q86.01 55.2 86.83 55.45Q87.65 55.7 88.37 56.18L87.53 57.44Q87 57.04 86.37 56.84Q85.74 56.64 85.01 56.64Q83.91 56.64 83.35 57.2Q82.78 57.76 82.78 58.98V59.65H87.21V61.03H82.78V70ZM86.58 70V59.65H88.34V70ZM93.28 70.17Q92.33 70.17 91.75 69.58Q91.16 68.99 91.16 67.71V55.36H92.92V67.38Q92.92 67.98 93.17 68.26Q93.43 68.53 93.85 68.53Q94.04 68.53 94.27 68.49Q94.5 68.45 94.75 68.36V69.87Q94.39 70.02 93.99 70.09Q93.59 70.17 93.28 70.17ZM96.77 70V59.65H98.55V62.31H98.19Q98.38 61.58 98.71 61.04Q99.03 60.51 99.47 60.16Q99.92 59.81 100.43 59.65Q100.94 59.48 101.51 59.48Q102.46 59.48 103.17 59.84Q103.88 60.19 104.35 60.92Q104.81 61.64 104.98 62.76L103.97 62.82Q104.28 61.75 104.77 61Q105.25 60.26 105.97 59.87Q106.7 59.48 107.71 59.48Q108.99 59.48 109.76 60.06Q110.54 60.63 110.9 61.59Q111.26 62.55 111.26 63.7V70H109.49V64.12Q109.49 63.15 109.27 62.46Q109.05 61.77 108.58 61.39Q108.11 61.01 107.31 61.01Q106.55 61.01 106.02 61.39Q105.48 61.77 105.2 62.53Q104.91 63.3 104.91 64.44V70H103.13V63.97Q103.13 62.48 102.58 61.75Q102.04 61.01 100.99 61.01Q100.23 61.01 99.69 61.4Q99.14 61.79 98.84 62.55Q98.55 63.3 98.55 64.44V70ZM114.15 70V59.65H115.94V62.31H115.58Q115.77 61.58 116.1 61.04Q116.42 60.51 116.86 60.16Q117.3 59.81 117.82 59.65Q118.33 59.48 118.9 59.48Q119.84 59.48 120.56 59.84Q121.27 60.19 121.73 60.92Q122.2 61.64 122.36 62.76L121.36 62.82Q121.67 61.75 122.16 61Q122.64 60.26 123.36 59.87Q124.09 59.48 125.09 59.48Q126.38 59.48 127.15 60.06Q127.93 60.63 128.29 61.59Q128.64 62.55 128.64 63.7V70H126.88V64.12Q126.88 63.15 126.66 62.46Q126.44 61.77 125.97 61.39Q125.49 61.01 124.7 61.01Q123.94 61.01 123.4 61.39Q122.87 61.77 122.59 62.53Q122.3 63.3 122.3 64.44V70H120.52V63.97Q120.52 62.48 119.97 61.75Q119.42 61.01 118.38 61.01Q117.62 61.01 117.07 61.4Q116.53 61.79 116.23 62.55Q115.94 63.3 115.94 64.44V70ZM138.35 70 138.22 67.92V63.51Q138.22 62.31 137.56 61.66Q136.9 61.01 135.59 61.01Q134.75 61.01 134.02 61.36Q133.28 61.7 132.59 62.52L131.31 61.43Q132.17 60.42 133.28 59.95Q134.4 59.48 135.72 59.48Q137.76 59.48 138.87 60.53Q139.98 61.58 139.98 63.51V70ZM134.92 70.17Q133.75 70.17 132.88 69.76Q132 69.35 131.53 68.61Q131.06 67.88 131.06 66.91Q131.06 66.05 131.41 65.45Q131.75 64.86 132.3 64.52Q132.84 64.16 133.55 64.03Q134.25 63.89 135.03 63.89H138.39V65.23H135.28Q134.82 65.23 134.31 65.32Q133.81 65.4 133.43 65.67Q133.16 65.88 133 66.2Q132.84 66.51 132.84 66.93Q132.84 67.75 133.45 68.24Q134.06 68.72 135.09 68.72Q135.95 68.72 136.66 68.32Q137.36 67.92 137.79 67.22Q138.22 66.51 138.22 65.63L138.96 66.39Q138.83 67.5 138.28 68.36Q137.74 69.22 136.89 69.7Q136.04 70.17 134.92 70.17ZM149.94 70 146.49 64.67 144.46 66.85V64.56L149.22 59.65H151.51L147.8 63.47L152.06 70ZM142.88 70V55.36H144.67V70ZM157.88 70.17Q156.66 70.17 155.74 69.76Q154.83 69.35 154.23 68.61Q153.63 67.88 153.33 66.92Q153.03 65.97 153.03 64.9Q153.03 63.83 153.32 62.85Q153.61 61.87 154.19 61.12Q154.77 60.36 155.65 59.92Q156.53 59.48 157.71 59.48Q158.91 59.48 159.78 59.89Q160.65 60.3 161.2 61.01Q161.76 61.73 162.03 62.61Q162.31 63.49 162.31 64.44Q162.31 64.52 162.3 64.82Q162.29 65.13 162.24 65.36H154.79Q154.85 66.87 155.67 67.71Q156.49 68.55 157.9 68.55Q158.8 68.55 159.47 68.26Q160.14 67.96 160.73 67.31L161.97 68.4Q161.4 69.01 160.77 69.4Q160.14 69.79 159.44 69.98Q158.74 70.17 157.88 70.17ZM160.54 64.46Q160.59 64.29 160.6 64.12Q160.61 63.95 160.61 63.78Q160.61 63.28 160.43 62.78Q160.25 62.27 159.9 61.86Q159.56 61.45 159.02 61.21Q158.49 60.97 157.75 60.97Q156.85 60.97 156.2 61.39Q155.55 61.81 155.19 62.5Q154.83 63.2 154.77 64.04H161.13ZM164.85 70V59.65H166.63V62.42L166.17 62.52Q166.32 61.6 166.87 60.92Q167.43 60.23 168.18 59.86Q168.92 59.48 169.64 59.48Q170.12 59.48 170.56 59.58Q171 59.69 171.46 59.94L170.58 61.54Q170.33 61.41 169.98 61.33Q169.64 61.24 169.32 61.24Q168.82 61.24 168.32 61.43Q167.83 61.62 167.43 62.02Q167.03 62.42 166.82 63.09Q166.74 63.38 166.69 63.86Q166.63 64.33 166.63 65.15V70Z'};
const symbol = '<svg viewBox="21.5 12 57 74.5" aria-hidden="true"><path d="' + LOGO.j + '" fill="#f2f3f0"/><circle cx="50" cy="56" r="8.5" fill="#a9bda0"/></svg>';
const logo = `<svg class="sign" viewBox="0 6 287.0 77" role="img" aria-label="Josué Soares, filmmaker"><g transform="translate(-21.5 -5)"><path d="${LOGO.j}" fill="#f2f3f0"/><circle cx="50" cy="56" r="8.5" fill="#a9bda0"/></g><path d="${LOGO.nome}" fill="#f2f3f0"/><path d="${LOGO.sub}" fill="#a9bda0"/></svg>`;
const FORMAS = ['Pix', 'Dinheiro', 'Cartão', 'Transferência', 'Boleto'];
const CATS = ['Transporte', 'Equipe', 'Equipamento', 'Alimentação', 'Programas e assinaturas', 'Impostos', 'Outros'];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const money = c => (c / 100).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const fmt = (s, o) => day(s).toLocaleDateString('pt-BR', o);
const short = s => fmt(s, {day: '2-digit', month: '2-digit', year: 'numeric'});
const longDate = s => fmt(s, {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
const cap = s => s.replace(/^./, c => c.toUpperCase());
const hours = j => j.inicio ? j.inicio + (j.fim ? ' às ' + j.fim : '') : '';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const size = n => n < 1e6 ? Math.max(1, Math.round(n / 1e3)) + ' KB' : (n / 1e6).toLocaleString('pt-BR', {maximumFractionDigits: 1}) + ' MB';

// Valores ficam em centavos. Aceita "1500", "1.500", "1.500,50" e "1500.50".
function cents(t) {
  let s = String(t).replace(/R\$|\s/g, '');
  if (!s) return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return /^\d+(\.\d{1,2})?$/.test(s) ? Math.round(+s * 100) : NaN;
}
const inMoney = c => c ? (c / 100).toLocaleString('pt-BR', {minimumFractionDigits: 2}) : '';

// ---------- dados: IndexedDB no próprio aparelho ----------
// jobs: trabalhos, com pagamentos dentro. gastos: despesas. anexos: ficha do arquivo. dados: conteúdo do arquivo.
let db = null;
const S = {jobs: [], gastos: [], anexos: []}, mem = new Map();
const openDb = () => new Promise((ok, no) => {
  const r = indexedDB.open('agenda-trabalhos', 2);
  r.onupgradeneeded = () => { for (const n of ['jobs', 'gastos', 'anexos', 'dados']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, {keyPath: 'id'}); };
  r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); ok(r.result); };
  r.onerror = () => no(r.error);
});
const read = (store, id) => new Promise((ok, no) => {
  const s = db.transaction(store).objectStore(store), r = id ? s.get(id) : s.getAll();
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
// Grava tudo ou nada. ops: [loja, objeto] grava; [loja, id] apaga.
async function save(...ops) {
  if (db) await new Promise((ok, no) => {
    const t = db.transaction(['jobs', 'gastos', 'anexos', 'dados'], 'readwrite');
    for (const [n, x] of ops) typeof x === 'string' ? t.objectStore(n).delete(x) : t.objectStore(n).put(x);
    t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error);
  });
  for (const [n, x] of ops) {
    const id = typeof x === 'string' ? x : x.id;
    if (n === 'dados') { if (!db) x === id ? mem.delete(id) : mem.set(id, x); continue; }
    S[n] = S[n].filter(o => o.id !== id); if (x !== id) S[n].push(x);
  }
  sort(); touch();
}
const sort = () => {
  S.jobs.sort((a, b) => (a.data + (a.inicio || '')).localeCompare(b.data + (b.inicio || '')));
  S.gastos.sort((a, b) => a.data.localeCompare(b.data));
};
// Trabalhos da primeira versão tinham "recebido" e status "pago" no lugar da lista de pagamentos.
function upgrade(j) {
  if (!Object.hasOwn(TIPOS, j.tipo)) j = {...j, tipo: 'trabalho'};
  if (Array.isArray(j.pagamentos)) return j;
  const {recebido, ...r} = j, v = j.status === 'pago' ? j.valor : recebido || 0, t = today();
  return {...r, status: j.status === 'pago' ? 'confirmado' : j.status, pagamentos: v ? [{id: uid(), data: j.data < t ? j.data : t, valor: v, forma: ''}] : []};
}
const work = j => j.tipo === 'trabalho', works = () => S.jobs.filter(work), inKind = j => !kind || j.tipo === kind;
const find = id => S.jobs.find(j => j.id === id);
const files = id => S.anexos.filter(a => a.job === id);
const paid = j => sum(j.pagamentos, p => p.valor);
const due = j => j.status === 'confirmado' ? Math.max(0, j.valor - paid(j)) : 0;
const limit = j => j.vence || j.data;
const late = j => due(j) > 0 && limit(j) < today();
const incomes = () => S.jobs.flatMap(j => j.pagamentos.map(p => ({...p, job: j})));

// ---------- navegação ----------
const TABS = ['agenda', 'ano', 'financeiro', 'mais'];
let view = {name: 'agenda'}, dirty = false;
let month = today().slice(0, 7), picked = '', year = +month.slice(0, 4), query = '', kind = '', fm = month, fy = year, fmode = 'mes';
function show(v, push = true) {
  view = v; dirty = false;
  if (push) try { history.pushState(v, ''); } catch {}
  render(); scrollTo(0, 0);
}
const LEAVE = ['Sair sem salvar o que você preencheu?', 'Sair sem salvar'];
async function go(v) {
  if (dirty && !await ask(...LEAVE)) return;
  // Cada tela lembra de qual aba veio, para o "voltar" levar ao lugar certo.
  v.tab = TABS.includes(v.name) ? v.name : view.tab || view.name;
  show(v);
}
addEventListener('popstate', async e => {
  const to = e.state?.name ? e.state : {name: 'agenda'};
  if (dirty) {
    try { history.pushState(view, ''); } catch {}
    if (!await ask(...LEAVE)) return;
  }
  show(to, false);
});
function ask(text, yes) {
  const d = $('#dlg'); $('#dlgt').textContent = text; $('#dlgy').textContent = yes;
  return new Promise(ok => {
    let r = false;
    $('#dlgy').onclick = () => { r = true; d.close(); };
    $('#dlgn').onclick = () => d.close();
    d.onclose = () => ok(r);
    if (!d.open) d.showModal();
  });
}
let tt;
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 3200); }

// ---------- peças ----------
const TABNAME = {agenda: 'Agenda', ano: 'Ano', financeiro: 'Financeiro', mais: 'Mais'};
const attrs = v => Object.entries(v).filter(([, x]) => x).map(([k, x]) => `data-${k === 'name' ? 'go' : k}="${esc(x)}"`).join(' ');
const back = (v, right = '') => { const to = v || {name: view.tab || 'agenda'}; return `<div class="head"><button class="back" ${attrs(to)}>‹ ${TABNAME[to.name] || 'Voltar'}</button>${right}</div>`; };
const state = j => !work(j) ? `<span class="tag confirmado">${TIPOS[j.tipo]}</span>` : j.status !== 'confirmado' ? `<span class="tag ${j.status}">${STATUS[j.status]}</span>`
  : j.valor && !due(j) ? '<span class="tag pago">Pago</span>'
  : due(j) ? `<span class="tag ${late(j) ? 'atraso' : 'confirmado'}">${late(j) ? 'Atrasado' : 'Falta'} ${money(due(j))}</span>` : '<span class="tag confirmado">Confirmado</span>';
const clip = j => files(j.id).length ? '<svg class="clip" viewBox="0 0 24 24" role="img" aria-label="Tem arquivo anexado"><path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.3 3.3 0 014.7 4.7l-8.500 8.500a1.700 1.700 0 01-2.400-2.400L14.500 7"/></svg>' : '';
const row = j => `<button class="row" data-go="job" data-id="${esc(j.id)}">
  <span class="day ${work(j) ? j.status : 'outro'}"><b>${+j.data.slice(8)}</b>${fmt(j.data, {weekday: 'short'}).replace('.', '')}</span>
  <span class="mid"><strong>${esc(j.titulo)}${clip(j)}</strong><span class="mut small">${esc([work(j) ? j.cliente : j.local, hours(j)].filter(Boolean).join(' · '))}</span>
  <span class="pay">${j.valor ? `<b>${money(j.valor)}</b>` : ''}${state(j)}</span></span></button>`;
const monthName = m => cap(fmt(m + '-01', {month: 'long', year: 'numeric'}));
const shift = (m, n) => { const d = day(m + '-01'); d.setMonth(d.getMonth() + n); return iso(d).slice(0, 7); };
const nav = (label, act, what) => `<div class="head nav"><button data-act="${act}" data-n="-1" aria-label="${what} anterior">‹</button><h2>${label}</h2><button data-act="${act}" data-n="1" aria-label="Próximo ${what.toLowerCase()}">›</button></div>`;
const line = (a, b, c = '') => `<div class="line ${c}"><span>${a}</span><b>${b}</b></div>`;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const grid = (m, cell) => { const f = day(m + '-01'), n = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(); return '<span></span>'.repeat(f.getDay()) + Array.from({length: n}, (_, i) => cell(`${m}-${pad(i + 1)}`, i + 1)).join(''); };
// Cor do dia: trabalho confirmado vence orçado; outros compromissos ganham um ponto. Cancelado não ocupa o dia.
const mark = s => { const l = S.jobs.filter(j => j.data === s && inKind(j)), w = l.filter(work); return [w.some(j => j.status === 'confirmado') ? 'confirmado' : w.some(j => j.status === 'orcado') ? 'orcado' : '', l.some(j => !work(j))]; };
const markText = ([w, o]) => (w ? `, trabalho ${STATUS[w].toLowerCase()}` : '') + (o ? ', outro compromisso' : '');
const kinds = () => `<div class="kinds" role="group" aria-label="Mostrar">${[['', 'Tudo'], ...Object.entries(TIPOS)].map(([k, v]) => `<button data-act="kind" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join('')}</div>`;

const field = (o, id, label, type = 'text', extra = '') => `<label for="${id}">${label}<input id="${id}" type="${type}" value="${esc(o[id])}" autocomplete="off" ${extra}></label>`;
const moneyField = (id, label, v, ph) => `<label for="${id}">${label}<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="${ph}" value="${inMoney(v)}"></label>`;
const options = (l, cur) => l.map(x => { const [k, v] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(k)}" ${k === cur ? 'selected' : ''}>${esc(v)}</option>`; }).join('');

const views = {
  agenda() {
    const t = today(), ahead = S.jobs.filter(j => j.data >= t && j.status === 'confirmado' && inKind(j)), next = ahead[0], nextJob = ahead.find(work);
    const inMonth = S.jobs.filter(j => j.data.startsWith(month) && inKind(j)), list = picked ? inMonth.filter(j => j.data === picked) : inMonth;
    const soon = (j, title) => { const n = Math.round((day(j.data) - day(t)) / 864e5); return `<h2>${title} <span class="mut">${n === 0 ? 'é hoje' : n === 1 ? 'é amanhã' : `em ${n} dias`}</span></h2><section class="list light next">${row(j)}</section>`; };
    return `<div class="head"><div class="brand">${symbol}<h1>Agenda</h1></div>${month !== t.slice(0, 7) || picked ? '<button data-act="hoje">Hoje</button>' : ''}</div>
    ${window.claude ? '<p class="mut small">Versão de teste, com exemplos. Não use ainda para compromissos de verdade.</p>' : ''}
    <div id="cwarn">${cloudWarn()}</div>${kinds()}
    <section>${nav(monthName(month), 'mes', 'Mês')}
    <div class="cal">${['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'].map(d => `<small>${d}</small>`).join('')}${grid(month, (s, d) => { const k = mark(s); return `<button data-act="pick" data-d="${s}" aria-pressed="${s === picked}" aria-label="${fmt(s, {day: 'numeric', month: 'long'})}${markText(k)}" class="${k[0]} ${k[1] ? 'mais' : ''} ${s === t ? 'today' : ''} ${s === picked ? 'sel' : ''}">${d}</button>`; })}</div>
    <p class="key small"><span class="confirmado">Trabalho</span><span class="orcado">Orçado</span><span class="outro">Outro compromisso</span></p></section>
    ${next && !picked ? soon(next, work(next) ? 'Próximo trabalho' : 'Próximo compromisso') + (nextJob && nextJob !== next ? soon(nextJob, 'Próximo trabalho') : '') : ''}
    <h2>${picked ? cap(longDate(picked)) : 'Tudo em ' + fmt(month + '-01', {month: 'long'})}</h2>
    ${list.length ? `<section class="list light">${list.map(row).join('')}</section>` : `<p class="mut">${picked ? 'Dia livre.' : 'Nada marcado neste mês.'}</p>`}
    ${picked ? `<div class="acts"><button class="main" data-go="form" data-d="${picked}">Marcar neste dia</button></div>` : ''}`;
  },
  ano() {
    const l = S.jobs.filter(j => j.data.startsWith(year + '-') && inKind(j)), w = works().filter(j => j.data.startsWith(year + '-')), ok = w.filter(j => j.status === 'confirmado');
    return `<div class="head"><h1>Ano</h1></div>${kinds()}<section>${nav(year, 'anoN', 'Ano')}
    <div class="sum"><div><b>${ok.length}</b><span>${ok.length === 1 ? 'trabalho' : 'trabalhos'}</span></div><div><b>${w.filter(j => j.status === 'orcado').length}</b><span>em orçamento</span></div><div><b>${money(sum(ok, j => j.valor))}</b><span>fechado</span></div></div></section>
    <div class="year">${Array.from({length: 12}, (_, i) => { const m = `${year}-${pad(i + 1)}`, n = l.filter(j => j.data.startsWith(m) && j.status !== 'cancelado').length; return `<button data-act="abrirMes" data-m="${m}" class="${m === today().slice(0, 7) ? 'now' : ''}" aria-label="${monthName(m)}, ${plural(n, 'compromisso', 'compromissos')}"><strong>${cap(fmt(m + '-01', {month: 'short'}).replace('.', ''))}<i>${n || ''}</i></strong><span class="mini">${grid(m, s => `<i class="${(([w, o]) => w || (o ? 'outro' : ''))(mark(s))}"></i>`)}</span></button>`; }).join('')}</div>
    <h2>${kind ? TIPOS[kind] : 'Tudo'} em ${year}</h2>
    <input id="q" type="search" placeholder="Buscar por nome, cliente ou local" aria-label="Buscar no ano" value="${esc(query)}"><div id="ylist">${yearList()}</div>`;
  },
  financeiro() {
    const per = fmode === 'mes' ? fm : String(fy), inP = x => x.data.startsWith(per);
    const inc = incomes().filter(inP), out = S.gastos.filter(inP), a = sum(inc, p => p.valor), b = sum(out, g => g.valor);
    const open = S.jobs.filter(due).sort((x, y) => limit(x).localeCompare(limit(y))), old = open.filter(late);
    const mov = [...inc.map(p => ({...p, k: 1})), ...out].sort((x, y) => y.data.localeCompare(x.data));
    return `<div class="head"><h1>Financeiro</h1></div>
    <div class="seg"><button data-act="fmode" data-m="mes" aria-pressed="${fmode === 'mes'}">Mês</button><button data-act="fmode" data-m="ano" aria-pressed="${fmode === 'ano'}">Ano</button></div>
    <section class="light">${fmode === 'mes' ? nav(monthName(fm), 'fin', 'Mês') : nav(fy, 'fin', 'Ano')}
    <p class="mut" style="margin:12px 0 0">Saldo</p><div class="big ${a - b < 0 ? 'neg' : ''}">${money(a - b)}</div>
    ${line('Recebido', money(a), 'pos')}${line('Gastos', money(b), 'neg')}</section>
    <div class="two"><button class="main" data-go="pay">Recebi</button><button class="dark" data-go="gasto">Gastei</button></div>
    <h2>Falta receber <span class="mut">${money(sum(open, due))}</span></h2>
    ${old.length ? `<p class="err">${plural(old.length, 'pagamento atrasado', 'pagamentos atrasados')}: ${money(sum(old, due))}</p>` : ''}
    ${open.length ? `<section class="list">${open.map(j => `<button class="row flat" data-go="job" data-id="${esc(j.id)}"><span><strong>${esc(j.titulo)}</strong><span class="small ${late(j) ? 'neg' : 'mut'}">${esc(j.cliente ? j.cliente + ' · ' : '')}${late(j) ? 'venceu' : 'até'} ${short(limit(j))}</span></span><b>${money(due(j))}</b></button>`).join('')}</section>` : '<p class="mut">Nada pendente.</p>'}
    ${fmode === 'ano' ? `<h2>Mês a mês</h2><section><table><thead><tr><th>Mês</th><th>Recebido</th><th>Gastos</th><th>Saldo</th></tr></thead><tbody>${Array.from({length: 12}, (_, i) => { const m = `${fy}-${pad(i + 1)}`, r = sum(inc.filter(p => p.data.startsWith(m)), p => p.valor), g = sum(out.filter(p => p.data.startsWith(m)), p => p.valor), n = v => v ? Math.round(v / 100).toLocaleString('pt-BR') : '–'; return `<tr><td>${cap(fmt(m + '-01', {month: 'short'}).replace('.', ''))}</td><td>${n(r)}</td><td>${n(g)}</td><td class="${r - g < 0 ? 'neg' : ''}"><b>${n(r - g)}</b></td></tr>`; }).join('')}</tbody></table><p class="mut small">Em reais, sem centavos.</p></section>` : ''}
    <h2>Entradas e saídas</h2>${mov.length ? `<section class="list">${mov.map(x => x.k ? move(x.job.titulo, [short(x.data), x.forma], x.valor, `data-go="pay" data-job="${esc(x.job.id)}" data-id="${esc(x.id)}"`, 1) : move(x.descricao, [short(x.data), x.categoria], x.valor, `data-go="gasto" data-id="${esc(x.id)}"`)).join('')}</section>` : '<p class="mut">Nada registrado neste período.</p>'}`;
  },
  mais() {
    return `<div class="head"><h1>Mais</h1></div>${window.claude ? '' : `<section id="cloud">${cloudCard()}</section>`}<section><h2>Cópia em arquivo</h2>
    <p>Um arquivo com tudo, para guardar onde quiser.</p>
    ${line('Trabalhos', works().length)}${line('Outros compromissos', S.jobs.length - works().length)}${line('Gastos', S.gastos.length)}${line('Arquivos', `${S.anexos.length} (${size(sum(S.anexos, a => a.tamanho))})`)}
    <p class="mut">${lastCopy()}</p>
    <div class="acts"><button class="main" data-act="export">Salvar cópia</button><label class="btn" for="file">Restaurar cópia</label><input type="file" id="file" accept=".json,application/json" hidden></div></section>
    ${db ? '' : '<p class="err">Este navegador não deixou guardar os dados. O que você preencher some ao fechar.</p>'}${logo}`;
  },
  form() {
    const j = find(view.id) || {tipo: kind || 'trabalho', data: view.d || today(), status: 'confirmado', pagamentos: []};
    return `${back(view.id ? {name: 'job', id: view.id} : null)}<h1>${view.id ? 'Editar' : 'Novo compromisso'}</h1><form id="f" novalidate>
    <section><fieldset><legend>Tipo</legend><div class="tipos">${Object.entries(TIPOS).map(([k, v]) => `<label><input type="radio" name="tipo" value="${k}" ${k === j.tipo ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>${field(j, 'titulo', 'O que é')}<div data-w>${field(j, 'cliente', 'Cliente')}${field(j, 'fone', 'WhatsApp do cliente', 'tel', 'placeholder="(00) 00000-0000"')}
    <label for="status">Situação<select id="status">${options(Object.entries(STATUS), j.status)}</select></label></div></section>
    <h2>Quando e onde</h2><section>${field(j, 'data', 'Data', 'date')}<p class="small err" id="clash" role="status"></p><div class="two">${field(j, 'inicio', 'Início', 'time')}${field(j, 'fim', 'Fim', 'time')}</div>${field(j, 'local', 'Local')}</section>
    <div data-w><h2>Valores</h2><section>${moneyField('valor', 'Valor combinado (R$)', j.valor, '1.500,00')}${view.id ? '' : moneyField('sinal', 'Sinal já recebido (R$)', 0, '0,00')}${field(j, 'vence', 'Receber até (opcional)', 'date')}</section></div>
    <h2>Observações e arquivos</h2><section><label for="obs">Observações<textarea id="obs" >${esc(j.obs)}</textarea></label>
    <label for="arq">Contrato, foto ou outro arquivo<input id="arq" type="file" multiple></label></section>
    <p class="err" id="err" role="alert"></p><div class="acts"><button class="main">Salvar</button></div></form>`;
  },
  job() {
    const j = find(view.id); if (!j) return views.agenda();
    const d = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '', id = esc(j.id);
    const wa = (j.fone || '').replace(/\D/g, ''), num = wa.length === 10 || wa.length === 11 ? '55' + wa : wa;
    const gs = S.gastos.filter(g => g.job === j.id), g = sum(gs, x => x.valor), an = files(j.id), ext = 'target="_blank" rel="noopener"';
    return `${back(null, `<button data-go="form" data-id="${id}">Editar</button>`)}<h1>${esc(j.titulo)}</h1><p class="sub">${esc(j.cliente)} ${state(j)}</p>
    <div class="quick">${num ? `<a class="btn" href="https://wa.me/${num}" ${ext}>WhatsApp</a>` : ''}${j.local ? `<a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(j.local)}" ${ext}>Mapa</a>` : ''}<a class="btn" href="${esc(gcal(j))}" ${ext}>Google Agenda</a></div>
    <section><dl>${d('Data', cap(longDate(j.data)))}${d('Horário', esc(hours(j)))}${d('Local', esc(j.local))}${d('WhatsApp', esc(j.fone))}${d('Observações', esc(j.obs))}</dl></section>
    ${work(j) ? `<h2>Valores</h2><section>${line('Combinado', money(j.valor))}${line('Recebido', money(paid(j)), 'pos')}${due(j) ? line(late(j) ? `Falta (venceu ${short(limit(j))})` : `Falta (até ${short(limit(j))})`, money(due(j)), late(j) ? 'neg' : '') : ''}${g ? line('Gastos', money(g), 'neg') + line('Sobra para você', money(j.valor - g)) : ''}
    ${[...j.pagamentos].sort((a, b) => a.data.localeCompare(b.data)).map(p => move('Recebimento', [short(p.data), p.forma], p.valor, `data-go="pay" data-job="${id}" data-id="${esc(p.id)}"`, 1)).join('')}${gs.map(x => move(x.descricao, [short(x.data), x.categoria], x.valor, `data-go="gasto" data-job="${id}" data-id="${esc(x.id)}"`)).join('')}
    <div class="two top"><button class="main" data-go="pay" data-job="${id}">Recebi</button><button class="dark" data-go="gasto" data-job="${id}">Gastei</button></div></section>` : ''}
    <h2>Arquivos</h2><section>${an.map(a => `<button class="row flat" data-go="file" data-id="${esc(a.id)}"><span><strong>${esc(a.nome)}</strong><span class="mut small">${size(a.tamanho)}, anexado em ${short(iso(new Date(a.em)))}</span></span><span class="mut">Abrir</span></button>`).join('') || '<p class="mut">Nenhum arquivo ainda.</p>'}
    <div class="acts"><label class="btn dark" for="arq2">${work(j) ? 'Anexar contrato ou arquivo' : 'Anexar arquivo'}</label><input type="file" id="arq2" multiple hidden></div></section>
    ${work(j) ? `<h2>Assinatura na tela</h2><section>${j.sig ? `${sigSvg(j.sig)}<p>${esc(j.sig.nome)}<br><span class="mut small">Assinado em ${new Date(j.sig.em).toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'})}</span></p><div class="acts"><button data-act="share">Enviar comprovante assinado</button></div>` : `<p class="mut">Sem contrato assinado? O cliente pode assinar aqui com o dedo.</p><div class="acts"><button data-go="sign" data-id="${id}">Colher assinatura</button></div>`}</section>` : ''}
    <div class="acts"><button class="danger" data-act="del">Excluir ${work(j) ? 'trabalho' : 'compromisso'}</button></div>`;
  },
  pay() {
    const j = find(view.job), p = j?.pagamentos.find(p => p.id === view.id) || {data: today(), valor: j ? due(j) : 0, forma: 'Pix'};
    const list = S.jobs.filter(x => x.status !== 'cancelado' && (due(x) || x.status === 'orcado'));
    if (!j && !list.length) return `${back()}<h1>Recebi</h1><p>Não há trabalho com valor a receber. Cadastre o trabalho com o valor combinado e depois registre o recebimento.</p><div class="acts"><button class="main" data-go="form">Novo trabalho</button></div>`;
    return `${back(j ? {name: 'job', id: j.id} : null)}<h1>${view.id ? 'Editar recebimento' : 'Recebi'}</h1><form id="f" novalidate><section>${j ? `<p><b>${esc(j.titulo)}</b><br><span class="mut">${esc(j.cliente)}</span></p>` : `<label for="job">De qual trabalho<select id="job">${options(list.map(x => [x.id, `${x.titulo}${x.cliente ? ', ' + x.cliente : ''} (${short(x.data)})`]))}</select></label>`}
    ${moneyField('valor', 'Quanto recebeu (R$)', j ? p.valor : due(list[0]), '500,00')}${field(p, 'data', 'Quando', 'date')}<label for="forma">Forma<select id="forma">${options([['', 'Não informar'], ...FORMAS], p.forma)}</select></label></section>
    <p class="err" id="err" role="alert"></p><div class="acts"><button class="main">Salvar</button>${view.id ? '<button type="button" class="danger" data-act="delPay">Excluir recebimento</button>' : ''}</div></form>`;
  },
  gasto() {
    const g = S.gastos.find(g => g.id === view.id) || {data: today(), categoria: CATS[0], job: view.job};
    return `${back(view.job ? {name: 'job', id: view.job} : null)}<h1>${view.id ? 'Editar gasto' : 'Gastei'}</h1><form id="f" novalidate><section>${field(g, 'descricao', 'Com o quê', 'text', 'placeholder="Ex.: Gasolina, assistente, cartão de memória"')}
    ${moneyField('valor', 'Quanto (R$)', g.valor, '80,00')}${field(g, 'data', 'Quando', 'date')}<label for="categoria">Tipo<select id="categoria">${options(CATS, g.categoria)}</select></label>
    <label for="job">Trabalho (opcional)<select id="job">${options([['', 'Nenhum, gasto geral'], ...works().reverse().map(x => [x.id, `${x.titulo} (${short(x.data)})`])], g.job || '')}</select></label></section>
    <p class="err" id="err" role="alert"></p><div class="acts"><button class="main">Salvar</button>${view.id ? '<button type="button" class="danger" data-act="delGasto">Excluir gasto</button>' : ''}</div></form>`;
  },
  file() {
    const a = S.anexos.find(a => a.id === view.id); if (!a) return views.agenda();
    return `${back({name: 'job', id: a.job})}<h1 class="fname">${esc(a.nome)}</h1><div id="doc"><p class="mut">Abrindo…</p></div>
    <div class="acts"><button class="main" data-act="sendFile">Enviar ou salvar</button><button class="danger" data-act="delFile">Excluir arquivo</button></div>`;
  },
  nuvem() {
    return `${back({name: 'mais'})}<h1>Ligar planilha</h1><section><p>Primeiro, em um computador, abra este endereço e siga os passos:</p><p><b>${esc(location.host + location.pathname.replace(/index\.html$/, ''))}nuvem.html</b></p><p>No fim, o Google mostra um endereço que termina em /exec. Copie e cole aqui.</p></section>
    <form id="f" novalidate><section><label for="url">Endereço do Google<input id="url" type="url" autocomplete="off" autocapitalize="off" placeholder="https://script.google.com/…/exec"></label><p class="mut small">Não mostre este endereço a ninguém. Ele dá acesso à sua agenda.</p></section>
    <p class="err" id="err" role="alert"></p><div class="acts"><button class="main">Ligar</button></div></form>`;
  },
  sign() {
    const j = find(view.id); if (!j) return views.agenda();
    return `${back({name: 'job', id: j.id})}<h1>Assinatura</h1>
    <section><p><b>${esc(j.titulo)}</b>, ${short(j.data)}${j.valor ? `, <b>${money(j.valor)}</b>` : ''}</p>${j.local ? `<p class="mut">${esc(j.local)}</p>` : ''}${j.obs ? `<p class="mut" style="white-space:pre-wrap">${esc(j.obs)}</p>` : ''}
    <label for="nome">Nome de quem assina<input id="nome" value="${esc(j.cliente)}" autocomplete="off"></label>
    <span class="lab">Assine com o dedo</span><canvas class="pad" id="pad" aria-label="Área de assinatura"></canvas></section>
    <p class="err" id="err" role="alert"></p><div class="acts"><button class="main" data-act="savesig">Salvar assinatura</button><button data-act="clearsig">Limpar</button></div>`;
  }
};
const move = (t, sub, v, at, inn) => `<button class="row flat" ${at}><span><strong>${esc(t)}</strong><span class="mut small">${esc(sub.filter(Boolean).join(' · '))}</span></span><b class="${inn ? 'pos' : 'neg'}">${inn ? '+' : '−'} ${money(v)}</b></button>`;
const plain = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function yearList() {
  const q = plain(query.trim()), l = S.jobs.filter(j => j.data.startsWith(year + '-') && inKind(j) && (!q || plain([j.titulo, j.cliente, j.local].join(' ')).includes(q)));
  if (!l.length) return `<p class="mut">${q ? 'Nada encontrado neste ano.' : 'Nada marcado neste ano.'}</p>`;
  return [...new Set(l.map(j => j.data.slice(0, 7)))].map(m => `<h3>${cap(fmt(m + '-01', {month: 'long'}))}</h3><section class="list light">${l.filter(j => j.data.startsWith(m)).map(row).join('')}</section>`).join('');
}
function lastCopy() { try { const d = localStorage.getItem('copia'); return d ? `Última cópia em ${short(d)}.` : 'Nenhuma cópia feita ainda.'; } catch { return ''; } }

function render() {
  app.innerHTML = (views[view.name] || views.agenda)();
  $('#bar').hidden = ['form', 'sign', 'pay', 'gasto', 'file', 'nuvem'].includes(view.name);
  document.querySelectorAll('#bar button').forEach(b => b.dataset.go === (view.tab || view.name) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if ($('#f')) setup[view.name]();
  if (view.name === 'sign') setupPad();
  if (view.name === 'file') openFile();
  if (view.name === 'mais') $('#file').onchange = e => restore(e.target.files[0]);
  if (view.name === 'ano') $('#q').oninput = e => { query = e.target.value; $('#ylist').innerHTML = yearList(); };
  if ($('#arq2')) $('#arq2').onchange = async e => {
    try { const o = await attach(e.target.files, view.id); if (o.length) { await save(...o); toast(plural(o.length / 2, 'arquivo anexado', 'arquivos anexados')); keep(); } } catch (x) { toast(x.msg || FULL); }
    render();
  };
}

// ---------- formulários ----------
const FULL = 'Não foi possível salvar. Veja se o celular tem espaço livre.';
const val = id => $('#' + id).value.trim();
const fail = (t, id) => { $('#err').textContent = t; if (id) $('#' + id).focus(); };
const keep = () => { try { navigator.storage?.persist?.(); } catch {} };
function onSave(fn) {
  const f = $('#f'); let busy = false;
  f.oninput = () => { dirty = true; };
  f.onsubmit = async e => { e.preventDefault(); if (busy) return; busy = true; $('#err').textContent = ''; try { await fn(); } catch (x) { fail(x.msg || FULL); } busy = false; };
}
// Compromisso que não é trabalho não guarda cliente nem cobrança.
const PLAIN = {cliente: '', fone: '', status: 'confirmado', vence: '', valor: 0};
const setup = {
  nuvem() {
    onSave(async () => {
      const url = val('url').replace(/[?#].*$/, ''), b = $('#f .main');
      if (!URL_OK.test(url)) return fail('Este não é o endereço certo. Ele começa com https://script.google.com e termina em /exec.', 'url');
      b.textContent = 'Ligando…';
      try {
        const v = await api('ver', {}, url); let rev = v.rev, lost = null;
        if (v.temCopia) {
          if (!await ask(`A nuvem já tem ${plural(v.itens, 'compromisso', 'compromissos')}. Trazer para este aparelho e juntar com o que está aqui?`, 'Trazer e juntar')) return;
          ({rev, lost} = await pull(url));
        }
        localStorage.setItem('nuvem', JSON.stringify({url, rev, aparelho: uid(), pend: true, desde: Date.now()}));
        show({name: 'mais', tab: 'mais'}); await push(); await inbox(true);
        if (lost !== null) pulled(lost); else if (!conf().pend) toast('Planilha ligada');
      } catch (x) { fail(x.rede ? 'Não consegui falar com o Google. Confira a internet e se, na implantação, o acesso ficou como "Qualquer pessoa".' : x.msg || FULL); }
      finally { b.textContent = 'Ligar'; }
    });
  },
  form() {
    const old = find(view.id);
    const clash = () => {
      const o = S.jobs.filter(j => j.data === val('data') && j.id !== view.id && j.status !== 'cancelado');
      $('#clash').textContent = o.length ? 'Você já tem neste dia: ' + o.map(j => j.titulo + (j.inicio ? ` (${hours(j)})` : '')).join(', ') : '';
    };
    clash(); $('#data').onchange = clash;
    const tipo = () => $('[name=tipo]:checked').value, EX = {trabalho: 'Ex.: Casamento, reels, institucional', igreja: 'Ex.: Culto, ensaio, reunião', lazer: 'Ex.: Futebol, viagem, aniversário', pessoal: 'Ex.: Consulta, banco, família'};
    const fit = () => { const w = tipo() === 'trabalho'; app.querySelectorAll('[data-w]').forEach(e => e.hidden = !w); $('#titulo').placeholder = EX[tipo()]; };
    fit(); app.querySelectorAll('[name=tipo]').forEach(e => e.onchange = fit);
    onSave(async () => {
      const w = tipo() === 'trabalho', valor = w ? cents(val('valor')) : 0, sinal = old || !w ? 0 : cents(val('sinal'));
      if (!w && old && (old.pagamentos.length || old.sig || S.gastos.some(g => g.job === old.id))) return fail('Este trabalho tem recebimentos, gastos ou assinatura. Exclua esses registros antes de mudar o tipo.');
      if (!val('titulo')) return fail('Escreva o que é.', 'titulo');
      if (!val('data')) return fail('Escolha a data.', 'data');
      if (isNaN(valor)) return fail('Confira o valor. Exemplo: 1.500,00', 'valor');
      if (isNaN(sinal)) return fail('Confira o sinal. Exemplo: 500,00', 'sinal');
      const j = {...old, id: old ? old.id : uid(), tipo: tipo(), valor, pagamentos: old ? old.pagamentos : sinal ? [{id: uid(), data: today(), valor: sinal, forma: ''}] : []};
      for (const k of ['titulo', 'cliente', 'fone', 'data', 'inicio', 'fim', 'local', 'status', 'vence', 'obs']) j[k] = val(k);
      if (!w) Object.assign(j, PLAIN);
      const ops = await attach($('#arq').files, j.id);
      // A assinatura vale só para o que o cliente leu na hora.
      if (old && old.sig && ['titulo', 'data', 'local', 'valor', 'obs'].some(k => old[k] !== j[k])) {
        if (!await ask('O cliente já assinou os dados antigos. Se salvar, a assinatura é apagada e precisa ser colhida de novo.', 'Salvar e apagar assinatura')) return;
        delete j.sig;
      }
      await save(['jobs', j], ...ops); keep();
      month = j.data.slice(0, 7); picked = '';
      show({name: 'job', id: j.id, tab: view.tab}); toast('Salvo na agenda');
    });
  },
  pay() {
    if ($('#job')) $('#job').onchange = () => { $('#valor').value = inMoney(due(find(val('job')))); };
    onSave(async () => {
      const j = find(view.job || val('job')), valor = cents(val('valor'));
      if (!valor) return fail('Confira o valor. Exemplo: 500,00', 'valor');
      if (!val('data')) return fail('Escolha a data.', 'data');
      const p = {id: view.id || uid(), data: val('data'), valor, forma: val('forma')}, was = j.status;
      await save(['jobs', {...j, status: was === 'orcado' ? 'confirmado' : was, pagamentos: j.pagamentos.filter(x => x.id !== p.id).concat(p)}]);
      done(view.job); toast(was === 'orcado' ? 'Salvo. O trabalho passou para confirmado.' : 'Recebimento salvo');
    });
  },
  gasto() {
    onSave(async () => {
      const valor = cents(val('valor'));
      if (!val('descricao')) return fail('Escreva com o que gastou.', 'descricao');
      if (!valor) return fail('Confira o valor. Exemplo: 80,00', 'valor');
      if (!val('data')) return fail('Escolha a data.', 'data');
      await save(['gastos', {id: view.id || uid(), descricao: val('descricao'), valor, data: val('data'), categoria: val('categoria'), job: val('job')}]);
      done(view.job); toast('Gasto salvo');
    });
  }
};
const done = id => show(id ? {name: 'job', id, tab: view.tab} : {name: view.tab || 'financeiro'});

// ---------- arquivos ----------
const MAX = 25e6;
async function attach(list, job) {
  const ops = [];
  for (const f of list) {
    if (f.size > MAX) throw {msg: `"${f.name}" tem ${size(f.size)}. O limite é 25 MB por arquivo.`};
    let buf; try { buf = await f.arrayBuffer(); } catch { throw {msg: `Não consegui ler "${f.name}".`}; }
    const id = uid();
    ops.push(['anexos', {id, job, nome: f.name || 'arquivo', tipo: f.type || '', tamanho: f.size, em: new Date().toISOString()}], ['dados', {id, buf}]);
  }
  return ops;
}
const data = async id => (db ? await read('dados', id) : mem.get(id)).buf;
let opened = null, url = '';
async function openFile() {
  const a = S.anexos.find(a => a.id === view.id), box = $('#doc'); opened = null; if (url) URL.revokeObjectURL(url); url = '';
  if (!a) return;
  try {
    const buf = await data(a.id); if (!box.isConnected) return;
    opened = new Blob([buf], {type: a.tipo});
    if (/^image\/(png|jpe?g|webp|gif|hei[cf]|avif)$/.test(a.tipo)) {
      const i = new Image(); i.alt = a.nome; i.onerror = () => { box.innerHTML = '<p class="mut">Não consigo mostrar esta foto aqui. Use o botão abaixo.</p>'; }; i.src = url = URL.createObjectURL(opened); box.replaceChildren(i);
    } else if (a.tipo === 'application/pdf' || /\.pdf$/i.test(a.nome)) {
      const pdf = await import('./pdf.js'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.js', document.baseURI).href;
      const task = pdf.getDocument({data: buf.slice(0), isEvalSupported: false}), doc = await task.promise;
      if (!box.isConnected) return task.destroy();
      box.replaceChildren();
      const w = box.clientWidth, k = Math.min(devicePixelRatio || 1, 2);
      for (let n = 1; n <= doc.numPages; n++) {
        const p = await doc.getPage(n), v = p.getViewport({scale: w * k / p.getViewport({scale: 1}).width}), c = document.createElement('canvas');
        if (!box.isConnected) break;
        c.width = v.width; c.height = v.height; c.setAttribute('aria-label', `Página ${n} de ${doc.numPages}`); box.append(c);
        await p.render({canvasContext: c.getContext('2d'), viewport: v}).promise; p.cleanup();
      }
      task.destroy();
    } else box.innerHTML = '<p class="mut">Este tipo de arquivo abre em outro app. Use o botão abaixo.</p>';
  } catch { if (box.isConnected) box.innerHTML = `<p class="mut">${opened ? 'Não consegui mostrar o arquivo aqui. Use o botão abaixo para abrir em outro app.' : 'Não encontrei o conteúdo deste arquivo.'}</p>`; }
}

// ---------- assinatura (traços em vetor, 0 a 1000 na largura) ----------
let strokes = [], ratio = .5;
function setupPad() {
  const c = $('#pad'), g = c.getContext('2d'); strokes = [];
  let w, h, cur = null;
  const fit = () => {
    const r = c.getBoundingClientRect(), k = devicePixelRatio || 1;
    w = r.width; h = r.height; c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0); ratio = h / w; draw();
  };
  const draw = () => {
    g.clearRect(0, 0, w, h); g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#161616';
    for (const s of strokes) { g.beginPath(); s.forEach(([x, y], i) => i ? g.lineTo(x * w / 1000, y * w / 1000) : g.moveTo(x * w / 1000, y * w / 1000)); if (s.length === 1) g.lineTo(s[0][0] * w / 1000 + .1, s[0][1] * w / 1000); g.stroke(); }
  };
  const pt = e => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / w * 1000), Math.round((e.clientY - r.top) / w * 1000)]; };
  c.onpointerdown = e => { if (cur) return; c.setPointerCapture(e.pointerId); cur = e.pointerId; strokes.push([pt(e)]); dirty = true; draw(); };
  c.onpointermove = e => { if (e.pointerId !== cur) return; strokes.at(-1).push(pt(e)); draw(); };
  c.onpointerup = c.onpointercancel = e => { if (e.pointerId === cur) cur = null; };
  c.clear = () => { strokes = []; draw(); };
  fit(); window.onresize = () => { if (c.isConnected) fit(); };
}
const path = s => s.map(l => 'M' + l.map(p => `${+p[0]} ${+p[1]}`).join('L') + (l.length === 1 ? 'l1 0' : '')).join('');
function box(s) {
  const xs = s.flat().map(p => +p[0]), ys = s.flat().map(p => +p[1]), x = Math.min(...xs) - 20, y = Math.min(...ys) - 20;
  return [x, y, Math.max(...xs) - x + 20, Math.max(...ys) - y + 20];
}
const sigSvg = s => `<svg class="sig" viewBox="${box(s.tracos).join(' ')}" role="img" aria-label="Assinatura de ${esc(s.nome)}"><path d="${path(s.tracos)}" fill="none" stroke="#161616" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- comprovante em imagem ----------
function receipt(j) {
  const W = 1080, M = 70, c = document.createElement('canvas'), g = c.getContext('2d');
  const F = (n, b) => `${b ? 600 : 400} ${n}px ${b ? "'Hanken Grotesk'" : 'Figtree'},-apple-system,system-ui,sans-serif`;
  const wrap = (t, font, max) => { g.font = font; const out = []; for (const p of String(t).split('\n')) { let l = ''; for (let word of p.split(' ')) { while (g.measureText(word).width > max) { let n = word.length; while (g.measureText(word.slice(0, n)).width > max) n--; if (l) { out.push(l); l = ''; } out.push(word.slice(0, n)); word = word.slice(n); } const x = l ? l + ' ' + word : word; if (g.measureText(x).width > max) { out.push(l); l = word; } else l = x; } out.push(l); } return out; };
  const title = wrap(j.titulo, F(60, 1), W - 2 * M);
  const rows = [['Cliente', j.cliente], ['Data', longDate(j.data)], ['Horário', hours(j)], ['Local', j.local], ['Valor', j.valor ? money(j.valor) : ''], ['Observações', j.obs]].filter(r => r[1]).map(([k, v]) => [k, wrap(v, F(36), W - 2 * M - 260)]);
  const b = box(j.sig.tracos), k = Math.min((W - 2 * M) / b[2], 260 / b[3]);
  c.width = W; c.height = 290 + title.length * 70 + 40 + rows.reduce((s, r) => s + r[1].length * 48 + 34, 0) + 60 + 260 + 170;
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, c.height);
  g.fillStyle = '#0b0c0b'; g.fillRect(0, 0, W, 200); g.save(); g.translate(M, 45); g.scale(1.4, 1.4); g.translate(0, -6);
  g.fillStyle = '#f2f3f0'; g.fill(new Path2D(LOGO.nome)); g.fillStyle = '#a9bda0'; g.fill(new Path2D(LOGO.sub));
  g.translate(-21.5, -5); g.fillStyle = '#f2f3f0'; g.fill(new Path2D(LOGO.j)); g.fillStyle = '#a9bda0'; g.beginPath(); g.arc(50, 56, 8.5, 0, 7); g.fill(); g.restore();
  let y = 300; g.fillStyle = '#161616'; g.font = F(60, 1); for (const l of title) { g.fillText(l, M, y); y += 70; }
  y += 10;
  for (const [n, ls] of rows) { g.fillStyle = '#d8d8d4'; g.fillRect(M, y - 28, W - 2 * M, 2); y += 22; g.fillStyle = '#5d5d5a'; g.font = F(32); g.fillText(n, M, y); g.fillStyle = '#161616'; g.font = F(36); for (const l of ls) { g.fillText(l, M + 260, y); y += 48; } y += 12; }
  y += 20; g.save(); g.translate(M - b[0] * k, y - b[1] * k); g.scale(k, k); g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#161616'; g.stroke(new Path2D(path(j.sig.tracos))); g.restore();
  y += 275; g.fillRect(M, y, W - 2 * M, 2); y += 48; g.font = F(36, 1); g.fillText(j.sig.nome, M, y); y += 44; g.fillStyle = '#5d5d5a'; g.font = F(30);
  g.fillText('Assinado na tela em ' + new Date(j.sig.em).toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'}), M, y);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function send(blob, name) {
  const file = new File([blob], name, {type: blob.type});
  if (navigator.canShare?.({files: [file]})) {
    try { await navigator.share({files: [file]}); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  if (window.claude?.use) { // versão de teste dentro do Claude
    const d = await window.claude.use('downloads'); if (!d) throw 0;
    await d.save({filename: name, data: blob}); return true;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
function gcal(j) {
  const c = s => s.replace(/[-:]/g, ''), plus = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
  let dates;
  if (!j.inicio) dates = `${c(j.data)}/${c(plus(j.data, 1))}`;
  else {
    let end = j.fim, d = j.data;
    if (!end) { const h = +j.inicio.slice(0, 2) + 1; end = pad(h % 24) + j.inicio.slice(2); }
    if (end <= j.inicio) d = plus(d, 1); // evento que vira a noite
    dates = `${c(j.data)}T${c(j.inicio)}00/${c(d)}T${c(end)}00`;
  }
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action: 'TEMPLATE', text: j.titulo + (j.cliente ? ' - ' + j.cliente : ''), dates, location: j.local || ''});
}

// ---------- cópia de segurança ----------
const okDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && iso(day(s)) === s, int = v => Number.isSafeInteger(v) && v >= 0 ? v : 0, str = v => String(v ?? '');
function clean(x) {
  const isT = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : '';
  if (!x || typeof x.id !== 'string' || !x.titulo || !okDate(x.data)) return null;
  x = upgrade(x);
  const j = {id: x.id, tipo: x.tipo, data: x.data, inicio: isT(x.inicio), fim: isT(x.fim), valor: int(x.valor), vence: okDate(x.vence) ? x.vence : '', status: Object.hasOwn(STATUS, x.status) ? x.status : 'orcado',
    pagamentos: x.pagamentos.filter(p => p && okDate(p.data) && int(p.valor)).map(p => ({id: str(p.id) || uid(), data: p.data, valor: p.valor, forma: str(p.forma)}))};
  for (const k of ['titulo', 'cliente', 'fone', 'local', 'obs']) j[k] = str(x[k]);
  const s = x.sig;
  if (s && Array.isArray(s.tracos) && s.tracos.length && s.tracos.every(l => Array.isArray(l) && l.length && l.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) && !isNaN(new Date(s.em))) j.sig = {nome: str(s.nome), em: s.em, tracos: s.tracos};
  if (!work(j)) { Object.assign(j, PLAIN, {pagamentos: []}); delete j.sig; }
  return j;
}
const b64 = buf => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = no; r.readAsDataURL(new Blob([buf])); });
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
async function backup() {
  const parts = [`{"app":"agenda-trabalhos","versao":2,"trabalhos":${JSON.stringify(S.jobs)},"gastos":${JSON.stringify(S.gastos)},"arquivos":[`];
  for (const [i, a] of S.anexos.entries()) parts.push(new Blob([(i ? ',' : '') + JSON.stringify({...a, conteudo: await b64(await data(a.id))})]));
  return new Blob([...parts, ']}'], {type: 'application/json'});
}
// Confere uma cópia, vinda de arquivo ou da nuvem, e devolve só o que está certo.
function parse(d) {
  if (d.app !== 'agenda-trabalhos' || !Array.isArray(d.trabalhos)) throw {msg: 'A cópia está em um formato que não conheço.'};
  return {js: d.trabalhos.map(clean).filter(Boolean),
    gs: (d.gastos || []).filter(g => g && typeof g.id === 'string' && okDate(g.data) && int(g.valor)).map(g => ({id: g.id, data: g.data, valor: g.valor, descricao: str(g.descricao), categoria: str(g.categoria), job: str(g.job)}))};
}
async function restore(file) {
  if (!file) return;
  let ops, n, bad;
  try {
    const d = JSON.parse(await file.text());
    const {js, gs} = parse(d);
    const as = (d.arquivos || []).filter(a => a && typeof a.id === 'string' && typeof a.conteudo === 'string' && !isNaN(new Date(a.em)));
    ops = [...js.map(j => ['jobs', j]), ...gs.map(g => ['gastos', g]), ...as.flatMap(a => { const buf = unb64(a.conteudo); return [['anexos', {id: a.id, job: str(a.job), nome: str(a.nome), tipo: str(a.tipo), tamanho: buf.byteLength, em: a.em}], ['dados', {id: a.id, buf}]]; })];
    n = [js.length, gs.length, as.length]; bad = d.trabalhos.length + (d.gastos || []).length + (d.arquivos || []).length - n[0] - n[1] - n[2];
    if (!ops.length) throw 0;
  } catch { toast('Este arquivo não é uma cópia da agenda.'); return render(); }
  if (await ask(`A cópia tem ${plural(n[0], 'compromisso', 'compromissos')}, ${plural(n[1], 'gasto', 'gastos')} e ${plural(n[2], 'arquivo', 'arquivos')}. O que já existir aqui é trocado pela versão da cópia.${bad ? ` Itens com defeito que ficam de fora: ${bad}.` : ''}`, 'Restaurar')) try { await save(...ops); toast('Cópia restaurada'); } catch { toast(FULL); }
  render();
}

// ---------- planilha na nuvem (Google, pelo script de nuvem.gs) ----------
// Guardado no aparelho: url do script, rev (última versão que este aparelho viu), pend (mudança ainda não enviada).
const conf = () => { try { return JSON.parse(localStorage.getItem('nuvem')); } catch { return null; } };
const patch = p => { const c = conf(); if (c) localStorage.setItem('nuvem', JSON.stringify({...c, ...p})); paint(); };
const URL_OK = /^https:\/\/script\.google\.com\/(a\/macros\/[^/]+|macros)\/s\/[\w-]+\/exec$/;
let version = 0, pushing = false, timer;
function touch() {
  version++; const c = conf(); if (!c) return paint();
  patch({pend: true, desde: c.pend ? c.desde : Date.now()});
  clearTimeout(timer); timer = setTimeout(push, 1500);
}
async function api(acao, x = {}, url = conf().url) {
  let r, j;
  try { r = await fetch(url, {method: 'POST', body: JSON.stringify({acao, ...x}), signal: AbortSignal.timeout?.(120000)}); } catch { throw {rede: true}; }
  try { j = await r.json(); } catch { throw {msg: 'Este endereço não respondeu como a planilha. Confira o passo a passo.'}; }
  if (j.erro) throw {msg: 'O Google avisou: ' + j.erro};
  return j;
}
// A planilha é montada aqui, para mudar as colunas sem mexer no script do Google.
function sheets() {
  const t = v => /^[=+]/.test(v || '') ? "'" + v : v || '', m = c => c / 100, name = id => t(find(id)?.titulo);
  const inc = incomes().sort((a, b) => a.data.localeCompare(b.data)), months = [...new Set([...inc, ...S.gastos].map(x => x.data.slice(0, 7)))].sort();
  return [
    {nome: 'Agenda', colunas: [['Data', 'data'], ['Início', 'texto'], ['Fim', 'texto'], ['Tipo', 'texto'], ['O que é', 'texto'], ['Cliente', 'texto'], ['WhatsApp', 'texto'], ['Local', 'texto'], ['Situação', 'texto'], ['Valor', 'dinheiro'], ['Recebido', 'dinheiro'], ['Falta', 'dinheiro'], ['Receber até', 'data'], ['Observações', 'texto'], ['Arquivos', 'texto']],
      linhas: S.jobs.map(j => { const w = work(j); return [j.data, j.inicio || '', j.fim || '', TIPOS[j.tipo], t(j.titulo), t(j.cliente), t(j.fone), t(j.local), w ? STATUS[j.status] : '', w ? m(j.valor) : '', w ? m(paid(j)) : '', w ? m(due(j)) : '', j.vence || '', t(j.obs), t(files(j.id).map(a => a.nome).join(', '))]; })},
    {nome: 'Recebimentos', colunas: [['Data', 'data'], ['Trabalho', 'texto'], ['Cliente', 'texto'], ['Valor', 'dinheiro'], ['Forma', 'texto']], linhas: inc.map(p => [p.data, t(p.job.titulo), t(p.job.cliente), m(p.valor), p.forma || ''])},
    {nome: 'Gastos', colunas: [['Data', 'data'], ['Com o quê', 'texto'], ['Tipo', 'texto'], ['Trabalho', 'texto'], ['Valor', 'dinheiro']], linhas: S.gastos.map(g => [g.data, t(g.descricao), g.categoria, name(g.job), m(g.valor)])},
    {nome: 'Resumo', colunas: [['Mês', 'texto'], ['Recebido', 'dinheiro'], ['Gastos', 'dinheiro'], ['Saldo', 'dinheiro']], linhas: months.map(k => { const f = x => x.data.startsWith(k), a = sum(inc.filter(f), p => p.valor), b = sum(S.gastos.filter(f), g => g.valor); return [monthName(k), m(a), m(b), m(a - b)]; })}
  ];
}
async function push() {
  clearTimeout(timer); const c = conf();
  if (!c || pushing) return;
  pushing = true; paint();
  try {
    let v;
    do {
      v = version;
      const r = await api('salvar', {base: conf().rev, aparelho: c.aparelho, abas: sheets(), dados: {app: 'agenda-trabalhos', versao: 2, trabalhos: S.jobs, gastos: S.gastos, arquivos: S.anexos}});
      if (r.conflito) throw {msg: 'Outro aparelho mudou a agenda na nuvem.', conflito: true};
      patch({rev: r.rev, planilha: r.planilha});
      for (const id of r.faltam) {
        const a = S.anexos.find(a => a.id === id); if (!a) continue;
        await api('anexo', {id, nome: a.nome, tipo: a.tipo, conteudo: await b64(await data(id))});
      }
    } while (v !== version && conf());
    patch({pend: false, erro: '', conflito: false, em: new Date().toISOString()});
  } catch (x) { patch({pend: true, erro: x.rede ? '' : x.msg || 'Não consegui salvar na nuvem.', conflito: !!x.conflito}); }
  pushing = false; paint();
}
// Aba "Entrada" da planilha: cada linha nova vira um compromisso neste app.
const ENTRADA = ['Data', 'Início', 'Fim', 'Tipo', 'O que é', 'Cliente', 'WhatsApp', 'Local', 'Valor', 'Observações', 'Situação', 'Código'];
let inboxAt = 0;
function fromRow(l) {
  const d = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(l['Data'] || ''), dia = d ? `${d[3]}-${pad(d[2])}-${pad(d[1])}` : l['Data'] || '';
  const h = v => { const m = /^(\d{1,2})(?::|h)?(\d{2})?/i.exec(v || ''); return m ? `${pad(m[1])}:${m[2] || '00'}` : ''; };
  const tipo = Object.keys(TIPOS).find(k => plain(TIPOS[k]) === plain(l['Tipo'] || 'Trabalho')), valor = cents(l['Valor'] || '');
  if (!okDate(dia)) return 'Confira a data';
  if (!l['O que é']) return 'Falta dizer o que é';
  if (!tipo) return 'Confira o tipo';
  if (isNaN(valor)) return 'Confira o valor';
  return clean({id: 'e' + l['Código'], tipo, titulo: l['O que é'], cliente: l['Cliente'], fone: l['WhatsApp'], data: dia, inicio: h(l['Início']), fim: h(l['Fim']), local: l['Local'], valor, obs: l['Observações'], status: 'confirmado', vence: '', pagamentos: []});
}
async function inbox(force) {
  const c = conf(); if (!c || c.conflito || document.hidden || (!force && Date.now() - inboxAt < 30000)) return;
  inboxAt = Date.now();
  try {
    const {linhas} = await api('entrada', {colunas: ENTRADA}), ops = [], situacao = {};
    for (const l of linhas) {
      const j = fromRow(l), id = l['Código'];
      if (typeof j === 'string') { situacao[id] = j; continue; }
      if (!find(j.id)) ops.push(['jobs', j]);
      situacao[id] = 'No app';
    }
    if (ops.length) { await save(...ops); if (TABS.includes(view.name) && document.activeElement?.id !== 'q') render(); toast(plural(ops.length, 'compromisso novo na agenda', 'compromissos novos na agenda')); }
    if (linhas.length) await api('entrou', {colunas: ENTRADA, situacao});
  } catch {} // sem internet: tenta de novo na próxima abertura
}
// Junta a nuvem com este aparelho. Item que existe nos dois fica como está na nuvem.
async function pull(url = conf().url) {
  const r = await api('trazer', {}, url), {js, gs} = parse(r.dados), ops = [...js.map(j => ['jobs', j]), ...gs.map(g => ['gastos', g])]; let lost = 0;
  for (const a of r.dados.arquivos || []) {
    if (S.anexos.some(b => b.id === a.id)) continue;
    const f = await api('pegar', {id: a.id}, url); if (f.falta) { lost++; continue; }
    ops.push(['anexos', {id: str(a.id), job: str(a.job), nome: str(a.nome), tipo: str(a.tipo), tamanho: int(a.tamanho), em: a.em}], ['dados', {id: str(a.id), buf: unb64(f.conteudo)}]);
  }
  await save(...ops);
  return {rev: r.rev, lost};
}
const pulled = lost => toast(lost ? `Agenda recuperada. ${plural(lost, 'arquivo não estava', 'arquivos não estavam')} na nuvem.` : 'Agenda recuperada da nuvem');
const when = d => new Date(d).toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'});
function cloudCard() {
  const c = conf();
  if (!c) return `<h2>Planilha na nuvem</h2><p>Cada mudança na agenda vai sozinha para uma planilha no seu Google. Se o app for apagado, você recupera tudo.</p><div class="acts"><button class="main" data-go="nuvem">Ligar planilha</button></div>`;
  const t = pushing ? 'Salvando na nuvem…' : c.erro ? esc(c.erro) : c.pend ? 'Há mudanças esperando para subir. O app tenta de novo quando tiver internet.' : `Tudo salvo na nuvem em ${when(c.em)}.`;
  return `<h2>Planilha na nuvem</h2><p class="${c.erro && !pushing ? 'err' : ''}" role="status">${t}</p><div class="acts">${c.conflito ? '<button class="main" data-act="cloudJoin">Juntar com a nuvem</button>' : `<button class="main" data-act="cloudNow" ${pushing ? 'disabled' : ''}>Salvar agora</button>`}${/^https:\/\/docs\.google\.com\//.test(c.planilha) ? `<a class="btn" href="${esc(c.planilha)}" target="_blank" rel="noopener">Abrir planilha</a>` : ''}<button data-act="cloudOff">Desligar</button></div>`;
}
function cloudWarn() {
  if (window.claude) return '';
  const c = conf(), t = !c ? (S.jobs.length ? 'Sua agenda está só neste celular. Ligar a planilha na nuvem' : '') : c.erro || (c.pend && Date.now() - c.desde > 864e5) ? 'A nuvem está desatualizada. Ver o motivo' : '';
  return t && `<button class="warn" data-go="mais">${t} ›</button>`;
}
function paint() { const a = $('#cloud'), b = $('#cwarn'); if (a) a.innerHTML = cloudCard(); if (b) b.innerHTML = cloudWarn(); }
addEventListener('online', () => { if (conf()?.pend) push(); inbox(); });
document.addEventListener('visibilitychange', () => { const c = conf(); if (c?.pend && !c.conflito) push(); inbox(); });

// ---------- ações ----------
const step = (cur, b, k) => { const n = +b.dataset.n; return k ? cur + n : shift(cur, n); };
const acts = {
  mes(b) { month = step(month, b); picked = ''; render(); },
  async cloudNow() { await push(); await inbox(true); },
  async cloudJoin() {
    if (!await ask('Juntar este aparelho com a nuvem? O que mudou nos dois fica como está na nuvem.', 'Juntar')) return;
    try { const r = await pull(); patch({rev: r.rev, conflito: false, erro: ''}); pulled(r.lost); await push(); } catch (x) { toast(x.msg || 'Sem conexão com a nuvem. Tente de novo.'); }
  },
  async cloudOff() { if (!await ask('Desligar a planilha? O que já está no Google continua lá, mas as próximas mudanças ficam só neste aparelho.', 'Desligar')) return; localStorage.removeItem('nuvem'); render(); },
  kind(b) { kind = b.dataset.k; picked = ''; const x = $('.kinds').scrollLeft; render(); $('.kinds').scrollLeft = x; $(`.kinds [data-k="${kind}"]`).focus({preventScroll: true}); },
  hoje() { month = today().slice(0, 7); picked = ''; render(); },
  anoN(b) { year = step(year, b, 1); render(); },
  abrirMes(b) { month = b.dataset.m; picked = ''; go({name: 'agenda'}); },
  fin(b) { if (fmode === 'mes') fm = step(fm, b); else fy = step(fy, b, 1); render(); },
  fmode(b) { fmode = b.dataset.m; render(); },
  pick(b) { picked = picked === b.dataset.d ? '' : b.dataset.d; render(); },
  async del() {
    const j = find(view.id), a = files(j.id), r = paid(j);
    if (!await ask(`Excluir este ${work(j) ? 'trabalho' : 'compromisso'}?${r ? ` Os ${money(r)} recebidos saem do financeiro.` : ''}${a.length ? ` ${plural(a.length, 'arquivo anexado também é apagado', 'arquivos anexados também são apagados')}.` : ''} Não dá para desfazer.`, 'Excluir')) return;
    await save(['jobs', j.id], ...a.flatMap(x => [['anexos', x.id], ['dados', x.id]]), ...S.gastos.filter(g => g.job === j.id).map(g => ['gastos', {...g, job: ''}]));
    done(); toast('Excluído');
  },
  async delPay() { if (!await ask('Excluir este recebimento?', 'Excluir')) return; const j = find(view.job); await save(['jobs', {...j, pagamentos: j.pagamentos.filter(p => p.id !== view.id)}]); done(view.job); toast('Recebimento excluído'); },
  async delGasto() { if (!await ask('Excluir este gasto?', 'Excluir')) return; await save(['gastos', view.id]); done(view.job); toast('Gasto excluído'); },
  async delFile() { const a = S.anexos.find(a => a.id === view.id); if (!await ask(`Excluir "${a.nome}"? Não dá para desfazer.`, 'Excluir')) return; await save(['anexos', a.id], ['dados', a.id]); done(a.job); toast('Arquivo excluído'); },
  async sendFile() { if (opened) await send(opened, S.anexos.find(a => a.id === view.id).nome); },
  clearsig() { $('#pad').clear(); },
  async savesig() {
    if (!val('nome')) return fail('Escreva o nome de quem assina.');
    if (strokes.flat().length < 8) return fail('Falta a assinatura.');
    await save(['jobs', {...find(view.id), sig: {nome: val('nome'), em: new Date().toISOString(), tracos: strokes}}]);
    done(view.id); toast('Assinatura salva');
  },
  async share() { await send(await receipt(find(view.id)), 'comprovante.png'); },
  // O iPhone só abre o menu de envio logo após o toque, então a cópia é preparada antes.
  async export(b) {
    if (!b.blob) { b.disabled = true; b.textContent = 'Preparando…'; try { b.blob = await backup(); } finally { b.disabled = false; b.textContent = b.blob ? 'Cópia pronta: tocar para salvar' : 'Salvar cópia'; } return; }
    if (await send(b.blob, `agenda-${today()}.json`)) { try { localStorage.setItem('copia', today()); } catch {} render(); }
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-act]'); if (!b) return;
  if (b.dataset.act) return Promise.resolve(acts[b.dataset.act](b)).catch(() => toast('Não deu certo. Tente de novo.'));
  const {go: name, id, d, job} = b.dataset; go({name, id, d, job});
});
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });

// Só na versão de teste dentro do Claude: enche a agenda vazia com exemplos.
async function samples(full) {
  const D = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const J = (titulo, cliente, n, inicio, fim, local, valor, status, ...pg) => ({id: uid(), tipo: 'trabalho', titulo, cliente, fone: '', data: D(n), inicio, fim, local, valor, status, vence: '', obs: 'Trabalho de exemplo.', pagamentos: pg.map(([k, v]) => ({id: uid(), data: D(k), valor: v, forma: 'Pix'}))});
  const O = (tipo, titulo, n, inicio, fim, local) => ({...J(titulo, '', n, inicio, fim, local, 0, 'confirmado'), tipo, obs: 'Compromisso de exemplo.'});
  await save(...[O('igreja', 'Culto', 2, '19:00', '21:00', 'Igreja'), O('igreja', 'Ensaio do louvor', 11, '19:30', '21:00', 'Igreja'), O('lazer', 'Futebol com amigos', 6, '20:00', '21:30', 'Quadra'), O('pessoal', 'Consulta no dentista', 8, '10:00', '', 'Clínica')].map(j => ['jobs', j]));
  if (!full) return;
  const l = [J('Casamento', 'Cliente exemplo A', 4, '16:00', '23:00', 'Salão de festas', 280000, 'confirmado', [-10, 140000]), J('Reels para loja', 'Cliente exemplo B', 11, '09:00', '12:00', 'Loja no centro', 90000, 'orcado'),
    J('Vídeo institucional', 'Cliente exemplo C', -8, '08:00', '17:00', 'Clínica', 220000, 'confirmado', [-20, 110000]), J('Aniversário de 15 anos', 'Cliente exemplo D', -25, '19:00', '23:30', 'Buffet', 160000, 'confirmado', [-25, 160000]), J('Gravação de congresso', 'Cliente exemplo E', 45, '18:00', '21:00', 'Auditório', 70000, 'confirmado')];
  await save(...l.map(j => ['jobs', j]), ['gastos', {id: uid(), descricao: 'Gasolina', valor: 12000, data: D(-8), categoria: 'Transporte', job: l[2].id}], ['gastos', {id: uid(), descricao: 'Assistente', valor: 25000, data: D(-25), categoria: 'Equipe', job: l[3].id}]);
}

(async () => {
  let fresh = true;
  try {
    db = await openDb(); [S.jobs, S.gastos, S.anexos] = await Promise.all(['jobs', 'gastos', 'anexos'].map(n => read(n)));
    fresh = !S.jobs.some(j => j.tipo);
    const old = S.jobs.filter(j => !j.tipo || !Array.isArray(j.pagamentos)).map(j => ['jobs', upgrade(j)]);
    if (old.length) await save(...old); sort();
  } catch { db = null; }
  if (window.claude && fresh) await samples(!S.jobs.length && !S.gastos.length).catch(() => {});
  try { history.replaceState(view, ''); } catch {}
  render();
  if (conf()?.pend) push();
  inbox();
  if (!db) toast('Este navegador não deixou guardar os dados.');
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
