(() => {
    const $$ = i => document.getElementById(i), box = $$('pcb'), R = n => Math.random() * n | 0; let timer = 0, key = null, open = 0, later = [];
    let vid = null; const stop = () => { vid && vid.pause(); vid = null; clearInterval(timer); later.forEach(clearTimeout); later = []; key = null }, wait = (f, ms = 500) => later.push(setTimeout(f, ms));
    const show = (n, h) => { $$('pcn').textContent = ' ' + n; box.innerHTML = h }, on = (sel, f) => box.querySelectorAll(sel).forEach(e => e.onclick = () => f(e, +e.dataset.i));
    function desk() {
        stop(); const a = [['🐍', 'Змейка', snake], ['🃏', 'Карты: 21', black], ['♠', 'Покер', poker], ['🎲', 'Нарды', nardy], ['♞', 'Шахматы', chess], ['🎵', 'Музыка', music], ['🌐', 'Браузер', browser]];
        show('Рабочий стол', a.map((g, i) => `<button class="ic" data-i="${i}">${g[0]}<small>${g[1]}</small></button>`).join('')); on('.ic', (e, i) => { stop(); a[i][2]() })
    }
    function snake() {
        show('Змейка', '<div id="sc"></div><canvas id="sn" width="300" height="300" style="background:#0b2b14;width:min(100%,calc(96vh - 210px),360px)"></canvas><div><button data-i="0">◀</button><button data-i="1">▲</button><button data-i="2">▼</button><button data-i="3">▶</button><button data-i="4">Заново</button></div>');
        const g = $$('sn').getContext('2d'), D = [[-1, 0], [0, -1], [0, 1], [1, 0]]; let s, d, n, f, dead; const reset = () => { s = [[7, 7]]; d = n = 3; f = [11, 7]; dead = 0 }, turn = i => { if (i == 4) return reset(); if (i + d != 3) n = i }; reset(); on('button', (e, i) => turn(i));
        key = c => { const i = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'].indexOf(c); if (i >= 0) turn(i) };
        timer = setInterval(() => {
            if (!dead) { d = n; const h = [s[0][0] + D[d][0], s[0][1] + D[d][1]]; if (h.some(v => v < 0 || v > 14) || s.some(p => p + '' == h + '')) dead = 1; else { s.unshift(h); if (h + '' == f + '') { do f = [R(15), R(15)]; while (s.some(p => p + '' == f + '')) } else s.pop() } }
            g.clearRect(0, 0, 300, 300); g.fillStyle = '#e44'; g.fillRect(f[0] * 20 + 3, f[1] * 20 + 3, 14, 14); s.forEach((p, i) => { g.fillStyle = i ? '#5c5' : '#af7'; g.fillRect(p[0] * 20 + 1, p[1] * 20 + 1, 18, 18) }); $$('sc').textContent = (dead ? 'Конец игры! ' : '') + 'Очки: ' + (s.length - 1)
        }, 150)
    }
    const deck = () => { const d = []; for (let s = 0; s < 4; s++)for (let v = 2; v < 15; v++)d.push([v, s]); for (let i = 51; i; i--) { const j = R(i + 1);[d[i], d[j]] = [d[j], d[i]] } return d },
        card = (c, h, i) => `<span class="cd ${c[1] % 2 ? 'r' : ''} ${h ? 'h' : ''}" data-i="${i}">${c[0] > 10 ? 'JQKA'[c[0] - 11] : c[0]}${'♠♥♣♦'[c[1]]}</span>`;
    function black() {
        const d = deck(), p = [d.pop(), d.pop()], q = [d.pop()]; const sum = h => { let s = 0, a = 0; h.forEach(c => { s += c[0] == 14 ? 11 : Math.min(10, c[0]); a += c[0] == 14 }); while (s > 21 && a--) s -= 10; return s };
        const draw = end => {
            const a = sum(p), b = sum(q); show('Карты: 21', `<p>Компьютер: ${b}</p>${q.map(c => card(c)).join('')}<p>Ты: ${a}</p>${p.map(c => card(c)).join('')}<h3>${end ? a > 21 || b <= 21 && b > a ? 'Проигрыш' : a == b ? 'Ничья' : 'Победа! 🎉' : ''}</h3>${end ? '<button data-i="2">Ещё раз</button>' : '<button data-i="0">Ещё карту</button><button data-i="1">Хватит</button>'}`);
            on('button', (e, i) => { if (i == 2) return black(); if (!i) { p.push(d.pop()); draw(sum(p) > 21) } else { while (sum(q) < 17) q.push(d.pop()); draw(1) } })
        }; draw()
    }
    function poker() {
        const d = deck(), h = [0, 0, 0, 0, 0].map(() => d.pop()), keep = []; const rank = () => {
            const v = h.map(c => c[0]).sort((a, b) => a - b), n = {}; v.forEach(x => n[x] = (n[x] || 0) + 1); const k = Object.values(n).sort((a, b) => b - a), fl = h.every(c => c[1] == h[0][1]), st = k.length == 5 && (v[4] - v[0] == 4 || v + '' == '2,3,4,5,14');
            return st && fl ? 'Стрит-флеш!' : k[0] == 4 ? 'Каре' : k[0] == 3 && k[1] == 2 ? 'Фулл-хаус' : fl ? 'Флеш' : st ? 'Стрит' : k[0] == 3 ? 'Тройка' : k[1] == 2 ? 'Две пары' : k[0] == 2 ? 'Пара' : 'Старшая карта'
        };
        const draw = end => {
            show('Покер', `<p>Нажми на карты, которые хочешь оставить</p>${h.map((c, i) => card(c, keep[i], i)).join('')}<h3>${end ? rank() : ''}</h3><button id="pk">${end ? 'Новая раздача' : 'Поменять остальные'}</button>`);
            if (!end) on('.cd', (e, i) => { keep[i] = !keep[i]; draw() }); $$('pk').onclick = () => { if (end) return poker(); h.forEach((c, i) => { if (!keep[i]) h[i] = d.pop() }); keep.length = 0; draw(1) }
        }; draw()
    }
    function chess() {
        let b = [...'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR'], sel = -1, busy = 0; const W = c => c != '.' && c == c.toUpperCase(), mine = (c, w) => c != '.' && W(c) == w;
        const pseudo = (b, w) => {
            const m = []; b.forEach((c, i) => {
                if (!mine(c, w)) return; const x = i % 8, y = i >> 3, t = c.toLowerCase(), add = (a, z) => { if (a < 0 || a > 7 || z < 0 || z > 7) return 0; const j = z * 8 + a; if (!mine(b[j], w)) m.push([i, j]); return b[j] == '.' };
                if (t == 'p') { const d = w ? -1 : 1, j = i + d * 8; if (b[j] == '.') { m.push([i, j]); if (y == (w ? 6 : 1) && b[j + d * 8] == '.') m.push([i, j + d * 8]) } [-1, 1].forEach(s => { if (x + s >= 0 && x + s < 8 && mine(b[j + s] || '.', !w)) m.push([i, j + s]) }); return }
                const S = [[1, 0], [-1, 0], [0, 1], [0, -1]], G2 = [[1, 1], [1, -1], [-1, 1], [-1, -1]], dirs = t == 'r' ? S : t == 'b' ? G2 : t == 'n' ? [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] : S.concat(G2);
                dirs.forEach(([u, v]) => { let a = x + u, z = y + v; while (add(a, z) && t != 'n' && t != 'k') { a += u; z += v } })
            }); return m
        };
        const make = (b, [i, j]) => { const n = b.slice(); n[j] = n[i]; n[i] = '.'; if (n[j] == 'P' && j < 8) n[j] = 'Q'; if (n[j] == 'p' && j > 55) n[j] = 'q'; return n }, check = (b, w) => { const k = b.indexOf(w ? 'K' : 'k'); return pseudo(b, !w).some(m => m[1] == k) }, legal = (b, w) => pseudo(b, w).filter(m => !check(make(b, m), w));
        const val = b => b.reduce((s, c, i) => c == '.' ? s : s + (W(c) ? -1 : 1) * ({ p: 10, n: 30, b: 31, r: 50, q: 90, k: 0 }[c.toLowerCase()] + (c.toLowerCase() != 'k' && (i % 8 > 1 && i % 8 < 6 && i > 15 && i < 48) ? 1 : 0)), 0);
        const draw = () => {
            const mv = legal(b, true), end = !legal(b, !busy).length; show('Шахматы', `<p>${end ? (check(b, !busy) ? (busy ? 'Мат! Ты победил 🎉' : 'Мат. Победил компьютер') : 'Пат — ничья') : busy ? 'Компьютер думает…' : check(b, true) ? 'Шах!' : 'Твой ход (белые)'}</p><div class="gr gr8">${b.map((c, i) => `<button class="sq ${W(c) ? 'w' : ''} ${(i + (i >> 3)) % 2 ? 'd' : ''} ${i == sel || mv.some(m => m[0] == sel && m[1] == i) ? 'on' : ''}" data-i="${i}">${c == '.' ? '' : ({ k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }[c.toLowerCase()]) + '\uFE0E'}</button>`).join('')}</div><button id="new">Новая партия</button>`);
            $$('new').onclick = () => { stop(); chess() };
            on('.sq', (e, i) => { if (busy) return; if (mv.some(m => m[0] == sel && m[1] == i)) { b = make(b, [sel, i]); sel = -1; busy = 1; draw(); wait(ai) } else { sel = W(b[i]) ? i : -1; draw() } })
        };
        const ai = () => { let best = -1e9, pick; legal(b, false).forEach(m => { const n = make(b, m), r = legal(n, true); let v = r.length ? Math.min(...r.map(q => val(make(n, q)))) : check(n, true) ? 1e6 : 0; v += Math.random(); if (v > best) { best = v; pick = m } }); if (pick) b = make(b, pick); busy = 0; draw() }; draw()
    }
    function nardy() {
        const P = [Array(15).fill(0), Array(15).fill(0)]; let dice = [], turn = 0, head = 0, first = [1, 1], msg = 'Брось кубики'; const pt = (w, x) => (x + w * 12) % 24, cnt = (w, i) => P[w].filter(x => x < 24 && pt(w, x) == i).length;
        const can = (w, x, d) => { if (x >= 24 || !P[w].includes(x)) return 0; if (x == 0 && head < 1) return 0; const t = x + d; if (t >= 24) return P[w].every(v => v >= 18) && (t == 24 || !P[w].some(v => v < x)); return !cnt(1 - w, pt(w, t)) };
        const any = () => dice.some(d => P[turn].some(x => can(turn, x, d)));
        const move = (x, k) => { const d = dice[k]; P[turn][P[turn].indexOf(x)] = Math.min(24, x + d); if (!x) head--; dice.splice(k, 1) };
        const roll = () => { const a = 1 + R(6), c = 1 + R(6); dice = a == c ? [a, a, a, a] : [a, c]; head = first[turn] && a == c && [3, 4, 6].includes(a) ? 2 : 1; first[turn] = 0 };
        const over = () => P.findIndex(p => p.every(x => x == 24));
        const next = () => { if (over() >= 0) { dice = []; msg = over() ? 'Победил компьютер' : 'Ты победил! 🎉'; return draw() } if (dice.length && any()) { draw(); if (turn) wait(bot, 700); return } dice = []; turn = 1 - turn; msg = turn ? 'Ход компьютера…' : 'Брось кубики'; draw(); if (turn) wait(() => { roll(); next() }, 700) };
        const bot = () => { const k = dice.findIndex(d => P[1].some(x => can(1, x, d))); const o = P[1].filter(x => can(1, x, dice[k])); move(Math.min(...o), k); next() };
        const draw = () => {
            const cell = i => { const w = cnt(0, i), k = cnt(1, i), n = w || k; return `<div class="pt ${turn == 0 && dice.some(d => P[0].some(x => pt(0, x) == i && can(0, x, d))) ? 'on' : ''}" data-i="${i}">${`<i class="${k ? 'k' : ''}"></i>`.repeat(Math.min(n, 5))}${n > 5 ? n : ''}</div>` };
            show('Нарды (длинные)', `<p>Белые — ты. ${msg} ${dice.length ? '🎲 ' + dice.join(' · ') : ''}</p><div>${[...Array(12)].map((_, i) => cell(11 - i)).join('')}</div><div>${[...Array(12)].map((_, i) => cell(12 + i)).join('')}</div><p>Сброшено: ты ${P[0].filter(x => x == 24).length}, компьютер ${P[1].filter(x => x == 24).length}</p>${!turn && !dice.length && over() < 0 ? '<button id="rl">Бросить кубики</button>' : ''}<button id="new">Новая партия</button><p><small>Нажми на зелёное поле: шашка пойдёт на первый подходящий кубик. Нажми на кубики, чтобы поменять порядок.</small></p>`);
            const p = box.querySelector('p'); p.onclick = () => { dice.push(dice.shift()); draw() }; $$('new').onclick = () => { stop(); nardy() }; if ($$('rl')) $$('rl').onclick = () => { roll(); msg = 'Твой ход'; next() };
            on('.pt', (e, i) => { if (turn) return; for (let k = 0; k < dice.length; k++) { const x = P[0].find(x => pt(0, x) == i && can(0, x, dice[k])); if (x !== undefined) { move(x, k); return next() } } })
        }; draw()
    }
    let ac = null; function music() {
        const T = [['Джингл беллс', [4, 4, 4, null, 4, 4, 4, null, 4, 7, 0, 2, 4, null, null, null]], ['Ода к радости', [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, 2, 2, null]], ['Коробейники', [16, 11, 12, 14, 12, 11, 9, 9, 12, 16, 14, 12, 11, 12, 14, 16]]];
        show('Музыка', T.map((t, i) => `<button data-i="${i}">▶ ${t[0]}</button>`).join('') + '<button data-i="-1">⏹ Стоп</button><div style="height:120px;margin-top:20px">' + '<span class="eq" style="height:8px"></span>'.repeat(14) + '</div>');
        on('button', (e, i) => { clearInterval(timer); if (i < 0) return; ac = ac || new AudioContext(); ac.resume(); let k = 0; timer = setInterval(() => { const n = T[i][1][k++ % 16]; box.querySelectorAll('.eq').forEach(q => q.style.height = (n == null ? 8 : 10 + R(100)) + 'px'); if (n == null) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = 261.6 * 2 ** (n / 12); g.gain.setValueAtTime(.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .22); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .23) }, 240) })
    }
    function browser() {
        const H = [['🎬 ДиноТВ — мультик про птерозавра', 'dino.tv'], ['🧦 Как найти потерянный носок', 'noski.help'], ['❄ Как слепить идеального снеговика', 'zima.info'], ['⏳ Возможна ли машина времени?', 'nauka.info'], ['🟧 Чёрно-оранжевый ютуб для детей', 'kids.tv']],
        txt = ['', 'Проверь под кроватью, за стиральной машиной и в пододеяльнике. Если пусто — возможно, он в Юрском периоде.', 'Три шара: большой, средний, маленький. Снег бери влажный, а нос — морковку.', 'Учёные пока не построили. Дядя Виталя с этим не согласен.'];
        const bar = u => `<div style="background:#fff;color:#222;border-radius:14px;padding:5px;text-align:left">🔒 ${u}</div>`;
        const home = () => { stop(); show('Браузер', bar('История') + H.map((h, i) => `<button style="display:block;width:100%;text-align:left" data-i="${i}">${h[0]}</button>`).join('')); on('button', (e, i) => i == 4 ? tube() : i ? page(i) : video()) };
        const page = i => { show('Браузер', bar(H[i][1]) + `<h3>${H[i][0]}</h3><p>${txt[i]}</p><button id="bk">← История</button>`); $$('bk').onclick = home };
        const video = () => {
            show('Браузер', bar('dino.tv') + '<h3 style="color:#7fe0a0">ДиноТВ</h3><canvas id="vd" width="320" height="180" style="width:100%;max-width:440px"></canvas><div><button id="pl">▶ Смотреть</button><button id="bk">← История</button></div>');
            const g = $$('vd').getContext('2d'); let t = 0; const E = (c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill() };
            const frame = () => { g.fillStyle = '#5ab8e8'; g.fillRect(0, 0, 320, 180); E('#ffe36a', 270, 35, 18, 18); E('#4a8a5a', 60 + (-t % 400 + 400) % 400 - 80, 190, 120, 60); E('#3a7a4a', 260, 195, 130, 50); const x = 40 + t * 3 % 300, y = 80 + Math.sin(t / 5) * 20, w = Math.sin(t / 2) * 22; g.fillStyle = '#8a6a58'; g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x - 35, y - w); g.lineTo(x + 8, y); g.fill(); E('#a8826a', x, y, 20, 9); E('#a8826a', x + 20, y - 8, 9, 7); g.fillStyle = '#e0b860'; g.fillRect(x + 25, y - 9, 18, 4); E('#111', x + 22, y - 10, 2, 2) }; frame();
            $$('bk').onclick = home; $$('pl').onclick = () => { clearInterval(timer); ac = ac || new AudioContext(); ac.resume(); timer = setInterval(() => { frame(); if (t % 2 == 0) { const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = 330 * 2 ** ([0, 4, 7, 12, 9, 7, 4, 2][(t / 2) % 8] / 12); v.gain.setValueAtTime(.08, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .25); o.connect(v).connect(ac.destination); o.start(); o.stop(ac.currentTime + .26) } t++ }, 130) }
        }; home()
    }
    function tube() {
        stop(); show('Браузер', '<div style="background:#000;border-radius:14px;padding:8px"><div style="color:#888;text-align:left">🔒 kids.tv</div><canvas id="tb" width="320" height="250" style="display:block;margin:0 auto;width:100%;max-width:440px"></canvas></div><div><button id="rp">↻ Ещё раз</button><button id="bk">← История</button></div>');
        const g = $$('tb').getContext('2d'), O = '#ff8c00';
        const m = document.createElement('video'); m.src = 'assets/video/video.mp4'; m.playsInline = true;
        const title = () => { clearInterval(timer); let t = 0; timer = setInterval(() => { t++; g.fillStyle = '#000'; g.fillRect(0, 0, 320, 250); g.globalAlpha = Math.min(1, t / 10); g.textAlign = 'center'; g.font = 'bold 24px sans-serif'; g.fillStyle = '#fff'; g.fillText('Чёрно-оранжевый ютуб', 160, 112); g.fillStyle = O; g.fillRect(70, 128, 180, 4); g.fillText('для детей', 160, 165); g.globalAlpha = 1; if (t >= 10) clearInterval(timer) }, 45) };
        const play = () => { stop(); vid = m; m.currentTime = 0; m.muted = false; m.play().catch(() => { m.muted = true; m.play().catch(title) }); timer = setInterval(() => { if (m.ended || m.error) return title(); g.drawImage(m, 0, 0, 320, 250) }, 33) };
        $$('rp').onclick = play; $$('bk').onclick = browser; play()
    }
    const boot = () => { if (open) return; open = 1; G.pause = 1; for (const k in K) K[k] = 0; $$('pc').style.display = 'flex'; show('Загрузка', '<h2 style="margin-top:30%">MaksimOS ⏳</h2>'); wait(desk, 900) }, off = () => { stop(); open = 0; G.pause = 0; $$('pc').style.display = 'none' };
    window.openPC = boot; $$('pcx').onclick = off; $$('pch').onclick = desk;
    ['keydown', 'keyup'].forEach(n => addEventListener(n, e => { if (!open) return; e.stopImmediatePropagation(); e.preventDefault(); if (n == 'keydown') { if (e.key == 'Escape') off(); else key && key(e.key) } }, true));
    const d0 = window.draw; window.draw = function () { if (G.L && G.L.lv == 'h_max') G.L.E.forEach(e => { if (e.k == 'pc') { e.act = boot; e.n = 'Компьютер' } }); d0.apply(this, arguments) };
    const de0 = window.drawE; window.drawE = function (e) {
        de0(e); if (e.k != 'pc' || !G.L || G.L.lv != 'h_max') return; const x = Math.round(e.x - cam), F = (c, a, b, w, h) => { X.fillStyle = c; X.fillRect(a, b, w, h) };
        F(`hsl(${200 + Math.sin(G.t / 40) * 40},70%,45%)`, x - 16, 105, 26, 17); for (let i = 0; i < 4; i++)F('#dff', x - 14, 108 + i * 3, 6 + (G.t / 12 + i * 7 | 0) % 16, 1); F(G.t % 40 < 20 ? '#5f8' : '#154', x + 13, 137, 3, 1)
    }
})();
