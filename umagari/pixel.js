'use strict';
/* ===== ドット絵（1マス = 24ドット） ===== */
const OUT = '#20142c';
function grid(w, h){
  const d = Array.from({length:h}, () => Array(w).fill(null)), a = {w, h, d,
    p(x, y, c){ x = Math.floor(x); y = Math.floor(y); if (d[y] && x >= 0 && x < w) d[y][x] = typeof c === 'function' ? c(x, y) : c; return a; },
    r(x, y, ww, hh, c){ for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) a.p(x+i, y+j, c); return a; },
    e(cx, cy, rx, ry, c){ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++){ const u = (x+.5-cx)/rx, v = (y+.5-cy)/ry; if (u*u+v*v <= 1){ const s = u*.55+v*.85; a.p(x, y, Array.isArray(c) ? c[s < -.42 ? 0 : s > .38 ? 2 : 1] : c); } } return a; },
    l(x1, y1, x2, y2, t, c){ const n = Math.ceil(Math.max(Math.abs(x2-x1), Math.abs(y2-y1)))*2 || 1; for (let i = 0; i <= n; i++) a.r(Math.round(x1+(x2-x1)*i/n-t/2), Math.round(y1+(y2-y1)*i/n-t/2), t, t, c); return a; },
    art(x, y, rows, pal){ rows.forEach((s, j) => [...s].forEach((c, i) => { if (pal[c]) a.p(x+i, y+j, pal[c]); })); return a; },
    line(c = OUT){ const o = d.map(r => r.slice()); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!o[y][x] && [[1,0],[-1,0],[0,1],[0,-1]].some(([i,j]) => o[y+j] && o[y+j][x+i])) d[y][x] = c; return a; },
    cv(one){ const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); d.forEach((r, y) => r.forEach((q, x) => { if (q){ g.fillStyle = one || q; g.fillRect(x, y, 1, 1); } })); return c; } };
  return a;
}
const BOW = [['#ff9a9a','#f04058','#a82040'],['#ffc890','#f88820','#b85010'],['#fff0a0','#f8d020','#b89010'],['#a8f0a0','#38c050','#187838'],['#a0e0ff','#3098f0','#1858b0'],['#d8b0ff','#9858d8','#603098']];
/* 右むきの 馬。f = 走る コマ（0,1） */
function horsePx(c, m, muz, hoof, f, o = {}){
  const a = grid(32, 30), leg = f ? [[7,3],[11,14],[15,14],[19,23]] : [[7,8],[11,10],[15,16],[19,18]];
  const L = (i, col) => { a.l(leg[i][0]+1, 20, leg[i][1]+1, 25, 3, col); a.r(leg[i][1]-1, 26, 4, 2, hoof); };
  L(1, c[2]); L(3, c[2]);
  a.e(f ? 2.5 : 3.5, f ? 14.5 : 17, f ? 3.5 : 2.3, f ? 2.4 : 5, m);
  a.e(12, 17.5, 9, 5.6, c); a.l(17, 16, 20, 11, 6, c[1]); L(0, c[1]); L(2, c[1]);
  if (o.wing) { a.e(8, 9.5, 2.2, 6, o.wing).e(11, 10.5, 2.2, 5.5, o.wing).e(14, 12, 2.2, 4.5, o.wing); }
  a.l(19, 3, 19, 5, 2, c[2]); a.e(21.5, 9.5, 6, 5.6, c); a.l(22, 2, 22, 5, 2, c[1]);
  a.e(27.3, 12, 3.4, 3.2, muz); a.p(29, 11, OUT); a.r(26, 14, 3, 1, muz[2]);
  a.e(16.5, 10, 2.6, 5.4, m); a.e(19.5, 4.8, 3.6, 2, m);
  if (o.blaze) a.r(26, 6, 1, 3, o.blaze);
  a.r(22, 8, 3, 4, '#fff').r(23, 8, 2, 4, o.eye || '#281830').p(23, 8, '#fff');
  if (o.cheek) a.r(21, 13, 2, 1, o.cheek);
  if (o.crack) a.l(9,14, 11,17, 1, c[2]).l(11,17, 9,20, 1, c[2]).l(15,18, 17,20, 1, c[2]).l(19,11, 20,13, 1, c[2]);
  return a;
}
function sheepPx(f, o = {}){
  const a = grid(32, 30), leg = f ? [[7,3],[11,14],[15,13],[18,22]] : [[7,8],[11,10],[15,16],[18,17]], W = ['#ffffff','#f0ecf8','#b8b4d8'];
  [1,3,0,2].forEach(i => { a.l(leg[i][0]+1, 21, leg[i][1]+1, 25, 3, i % 2 ? '#8a5840' : '#b87858'); a.r(leg[i][1]-1, 26, 4, 2, '#483040'); });
  a.e(12, 17, 9, 6, W); [[4,16,3.4],[6,12,3.6],[11,10.5,3.8],[16,12,3.6],[6,20,3.4],[11,21.5,3.2],[16,21,3.2],[2.5,18.5,2]].forEach(([x,y,r]) => a.e(x, y, r, r, W)); a.e(11, 16, 6, 4.5, W[1]);
  a.l(8,15, 10,16, 1, W[2]).l(12,18, 14,17, 1, W[2]);
  a.e(23, 13, 6, 6, ['#ffe0c0','#f8c098','#c88060']); a.e(22, 7.5, 5, 2.8, W); a.e(27, 15.6, 2.6, 2.2, ['#ffe8d0','#ffd0a8','#d89070']); a.p(28, 15, '#803040').r(25, 18, 3, 1, '#a05040');
  a.r(17, 19, 7, 2, '#e02838').r(16, 20, 3, 3, '#a81830');                                  // 赤い スカーフ
  a.e(18, 12.5, 4.8, 4.8, ['#ffe080','#e0a030','#986018']).e(18.5, 13, 2.8, 2.8, '#986018').e(19, 13.4, 1.9, 1.9, '#ffe080').p(19, 13, '#986018');   // まき角
  a.r(24, 11, 3, 4, '#fff').r(25, 11, 2, 4, '#281830').p(25, 11, '#fff').l(23, 9, 27, 11, 1, '#603828');
  return a;
}
const PIX = {
  n:f => horsePx(['#e09858','#b86830','#783818'], ['#785038','#482818','#301810'], ['#f8d8a8','#e8b078','#b07840'], '#301810', f, {blaze:'#fff0d8'}),
  w:f => horsePx(['#ffffff','#f0f0f8','#b0b0d0'], ['#e0d8f8','#b0a0d8','#7868a8'], ['#fff0f0','#f8c8c8','#c88898'], '#7868a8', f, {cheek:'#f8a0b0'}),
  k:f => horsePx(['#6868a0','#383858','#202038'], ['#7850a0','#402868','#281840'], ['#9090b8','#606088','#404060'], '#8888b0', f, {eye:'#c01830'}),
  s:f => horsePx(['#d0d8d8','#98a0a8','#606878'], ['#88a878','#587850','#385038'], ['#e0e8e8','#b8c0c8','#788090'], '#485060', f, {crack:1, wing:['#ffffff','#d8e8f8','#88a0c8']}),
  r:(f, t = 0) => { const m = (x, y) => BOW[(Math.floor((y+x*.4)/2)+t) % 6][1]; return horsePx(['#ffffff','#ffe8f4','#e8a8d0'], m, ['#ffffff','#ffd8e8','#e098b8'], '#f8d020', f, {cheek:'#ff80a8'}).e(24, 1.5, 1.6, 2, ['#fff0a0','#f8d020','#c09010']); },
  c(f){ const a = PIX.w(f), b = PIX.k(f); a.d.forEach((r, y) => r.forEach((q, x) => { const s = 15 + [0,1,2,1,0,-1][y % 6]; if (x > s) r[x] = b.d[y][x]; else if (x === s && q && y > 6) r[x] = '#f8d020'; })); return a; },
  sheep:sheepPx
};
const ICE = ['#ffffff','#90e0f8','#3890d0'], WOOD = ['#e8b070','#b07038','#683818'];
const THING = {
  P(){ return grid(26,26).e(13,14,12,9.5,['#c89058','#986030','#603818']).e(13,14.5,9.6,7,'#180c14').e(13,17.5,7.5,3.6,'#38203c').e(13,18.5,6.5,2.8,'#180c14').line(); },
  S(){ const a = grid(26,26); a.e(13,20,12,4.5,['#8088a0','#585e78','#383c54']); for (const [x,b,h] of [[6,17,11],[13,15,13],[20,17,11],[9.5,22,12],[16.5,22,12]]) for (let i = 0; i < h; i++){ const w = Math.ceil((i+1)/h*3); for (let q = -w; q < w; q++) a.p(x+q, b-h+i, q < 0 ? (i < 3 ? '#ffffff' : '#d8e0f0') : '#7880a0'); } for (const x of [13,9.5,16.5]) a.p(x, x === 13 ? 3 : 11, '#ff5050'); return a.line(); },
  X(){ const a = grid(26,26).e(13,13,11,11,['#ffffff','#f8e8d0','#c0a088']); a.l(7,8,19,20,5,'#901020').l(19,8,7,20,5,'#901020').l(7,7,19,19,4,'#f03038').l(19,7,7,19,4,'#f03038').l(7,6,9,8,1,'#ffb0a0').l(18,6,17,7,1,'#ffb0a0'); return a.line(); },
  I(){ const a = grid(26,26); a.e(8,16,6,7,ICE).e(18,17,6,6,ICE).e(13,11,7,9,ICE); a.l(9,8,12,5,1,'#fff').l(9,12,15,6,1,'#fff').l(5,16,8,13,1,'#fff').l(16,19,20,15,1,'#fff').l(12,14,11,21,1,'#3890d0').l(17,9,19,13,1,'#3890d0'); return a.line('#184878'); },
  G(f){ const a = grid(26,26), c = ['#ffffff','#e0d8ff','#a090e0']; a.e(13,11,8.5,8.5,c).r(5,11,16,9,(x) => x < 8 ? c[0] : x > 17 ? c[2] : c[1]); for (let i = 0; i < 4; i++) a.r(5+i*4+(f ? 1 : 0), 20, 3, 3, i > 2 ? c[2] : c[1]); a.r(8,9,3,5,OUT).r(15,9,3,5,OUT).p(9,9,'#fff').p(16,9,'#fff').e(13,17,2,2.4,'#a02850').r(6,14,2,1,'#ff98b8').r(18,14,2,1,'#ff98b8'); a.r(3,13+f,2,3,c[0]).r(21,14-f,2,3,c[2]); return a.line(); },
  B(f){ const a = grid(26,26), t = f ? 11 : 4; a.r(6,21,14,3,WOOD[1]).r(6,21,14,1,WOOD[0]); for (let y = t+4, i = 0; y < 21; y += f ? 2 : 3, i++) a.l(i % 2 ? 9 : 17, y, i % 2 ? 17 : 9, y+1, 2, i % 2 ? '#e8f0f8' : '#8898b0'); a.e(13,t+2,9,3,['#ff98a8','#f03058','#981838']); return a.line(); },
  K(pit){ const a = grid(28,28), g3 = ['#b8f060','#58b838','#186828']; a.e(14,17,12.5,8.5,'#288030');
    [8,12,16,20].forEach((y, r) => { for (let x = 3+(r%2)*2; x < 24; x += 4){ if (Math.hypot((x-13)/11.5, (y-14)/8) > 1) continue; if (pit && Math.hypot(x-13, (y-13)*1.3) < 3) continue; a.l(x,y+4,x-1,y,1,g3[2]).l(x+1,y+4,x+1,y-2,1,g3[r%2 ? 1 : 0]).l(x+2,y+4,x+3,y,1,g3[1]); } });
    if (!pit) for (const [x,y,c] of [[7,12,'#fff'],[19,10,'#ffe040'],[13,18,'#ff80b0'],[21,19,'#fff']]) a.r(x-1,y-2,3,5,c).r(x-2,y-1,5,3,c).p(x,y,'#f88820').p(x-2,y+2,'#186828').p(x+2,y+2,'#186828'); return a.line('#104820'); }
};
const treePx = night => { const g3 = night === 2 ? ['#ffc0e8','#e060a8','#802060'] : night ? ['#a090f0','#5848b0','#302870'] : ['#88d848','#309038','#105830'], a = grid(28,32); a.r(12,22,5,8,(x) => x < 13 ? WOOD[0] : x > 15 ? WOOD[2] : WOOD[1]).r(10,28,9,2,WOOD[2]); a.e(8,17,7,6.5,g3).e(20,17,7,6.5,g3).e(14,19,8,5.5,g3).e(14,9.5,8.5,8.5,g3); for (const [x,y] of [[10,7],[15,5],[18,11],[6,16],[12,14],[21,16],[15,20]]) a.r(x,y,2,1,g3[0]).p(x+2,y+1,g3[2]).r(x-1,y+2,2,1,g3[2]); return a.line(night ? '#181040' : '#083020'); };
const postPx = night => { const c = night ? ['#e0c0f0','#9068b8','#503078'] : WOOD, a = grid(12,17); a.r(1,5,10,10,(x) => x < 3 ? c[0] : x > 7 ? c[2] : c[1]).r(4,8,1,5,c[2]).r(7,6,1,4,c[2]).e(6,4.5,5,3.6,night ? '#f0e0ff' : '#f8d8a0').e(6,4.5,3,2,c[1]).e(6,4.5,1.6,1,night ? '#f0e0ff' : '#f8d8a0'); return a.line(); };
const ICON = {
  home:[['.....r.....','....rrr....','...rrrrr...','..rrrrrrr..','.rrrrrrrrr.','..wwwwwww..','..wwbbwww..','..wwbbwyw..','..wwbbwww..'],{r:'#f04048',w:'#fff0d8',b:'#885030',y:'#50b0f0'}],
  on:[['...w.....','..ww..y..','www.y..y.','wwww.y.y.','wwww.y.y.','www.y..y.','..ww..y..','...w.....'],{w:'#f0f0ff',y:'#f8d020'}],
  off:[['...w.....','..ww.....','wwww.r.r.','wwww..r..','wwww..r..','wwww.r.r.','..ww.....','...w.....'],{w:'#a0a0c0',r:'#f04048'}],
  fire:[['....r....','...rr....','...ror...','.r.roor..','.rrooorr.','rrooyoor.','rooyyyor.','roywwyor.','.rowwor..','..rrrr...'],{r:'#e02818',o:'#f88820',y:'#f8d840',w:'#fff8d0'}],
  time:[['..wwwww..','.wsssssw.','wssskkssw'.slice(0,9),'wssskkssw'.slice(0,9),'wssskkkkw','wssssssw.'.replace('.','w').slice(0,9),'.wsssssw.','..wwwww..'],{w:'#f8d020',s:'#ffffff',k:'#d02030'}]
};
const iconPx = k => grid(13,12).art(1,1,...ICON[k]).line();
