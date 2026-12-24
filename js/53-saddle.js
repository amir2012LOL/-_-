(() => {
    IT.saddle = ['🐎', 'Седло']; DESC.saddle = 'Подойди к динозавру и нажми T или кнопку «Оседлать»';
    DR.saddle = x => { const R = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h) }; R('#4a2410', 2, 5, 12, 6); R('#9a5a28', 3, 4, 10, 4); R('#c8884a', 4, 4, 7, 1); R('#4a2410', 11, 2, 3, 4); R('#3a2414', 6, 11, 2, 3); R('#d8c070', 5, 13, 4, 2) };
    let m = null, L0 = null, fly = [];
    const can = () => G.L && (G.L.lv == 'forest' || G.L.lv == 'lake') && S.ch >= 3 && S.ch < 8, H = { comp: 15, tri: 22, steg: 25, ptero: 9 };
    const F = (c, x, y, w, h) => { X.fillStyle = c; X.fillRect(Math.round(x * 2) / 2, Math.round(y * 2) / 2, w, h) }, PO = (c, a) => { X.fillStyle = c; X.beginPath(); a.forEach((q, i) => i ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1])); X.fill() };
    function ptero(q) {
        const x = q.x - cam, y = q.y, d = q.d, w = Math.sin(G.t / (q.ride ? 5 : 8) + q.i * 2) * 9, [a, b] = [['#6e5a48', '#8f7860'], ['#56604a', '#7a8262'], ['#5e4a62', '#84708a']][q.i % 3], P = (c, l) => PO(c, l.map(v => [x + v[0] * d, y + v[1]]));
        P(a, [[-2, -2], [-17, -6 + w], [-10, 2 + w * .3], [3, 2]]); P(a, [[-9, 0], [-17, 2], [-9, 3]]); P(b, [[-9, -3], [6, -4], [9, 1], [-6, 4]]); P(b, [[6, -4], [10, -9], [15, -8], [10, -1]]); P(a, [[10, -9], [3, -13], [11, -7]]); P('#c8a860', [[14, -9], [24, -5], [13, -5]]); F('#1c1020', x + 12 * d - .5, y - 8, 1.5, 1.5); P(b, [[0, -2], [-12, -11 + w], [-21, -7 + w * 1.2], [-8, 0], [3, 1]])
    }
    const near = () => { if (!can()) return null; const p = G.p; return fly.find(q => Math.abs(q.x - p.x) < 26 && Math.abs(q.y - (p.y - 12)) < 28) || G.L.E.filter(e => e.t == 'dino' && !e.dead && !e.rex && H[e.k] && Math.abs(e.x - p.x) < 30 && Math.abs(e.y - p.y) < 30).sort((a, c) => Math.abs(a.x - p.x) - Math.abs(c.x - p.x))[0] };
    function off() { if (!m) return; const q = m; m = null; q.ride = 0; q.x = G.p.x - G.p.d * 24; if (q.k == 'ptero') { q.y = 60; fly.push(q) } else { q.x0 = q.x; q.y = G.L.gy ? G.L.gy(q.x) : 150; G.L.E.push(q) } }
    function act() {
        if (G.state != 'play' || G.dlg || G.pause || G.invOpen || G.lock || G.cine) return; if (m) { off(); return snd(300) } const q = near(); if (!q) return; if (!cnt('saddle')) return toast('Нужно седло');
        if (q.k == 'ptero') fly.splice(fly.indexOf(q), 1); else G.L.E.splice(G.L.E.indexOf(q), 1); m = q; q.ride = 1; if (q.k == 'ptero') G.p.y -= 14; snd(600); toast(q.k == 'ptero' ? 'Птерозавр приручён! Держи прыжок, чтобы лететь вверх' : 'Динозавр приручён! Поехали', 3000)
    }
    const u0 = window.upd; window.upd = function () {
        const p = G.p, y0 = p.y; u0.apply(this, arguments); if (G.cs || G.state != 'play' || !G.L) return;
        if (L0 !== G.L) { L0 = G.L; m = null; fly = can() ? [0, 1, 2, 3].map(i => ({ k: 'ptero', i, x0: 220 + i * 390, x: 220 + i * 390, y: 60, d: 1 })) : [] }
        if (!can()) return;
        if (!S.fl.saddle && !G.dlg && add('saddle', 1)) { S.fl.saddle = 1; toast('🐎 В рюкзаке появилось седло! Подойди к динозавру и нажми T', 4500) }
        fly.forEach(q => { const nx = q.x0 + Math.sin(G.t / 170 + q.i * 1.7) * 120, close = Math.abs(q.x - p.x) < 55, ty = close ? p.y - 20 : 62 + q.i % 2 * 16 + Math.sin(G.t / 60 + q.i) * 14; if (Math.abs(nx - q.x) > .05) q.d = nx > q.x ? 1 : -1; q.x += close ? Math.max(-.5, Math.min(.5, p.x - q.x)) : Math.max(-1.2, Math.min(1.2, nx - q.x)); q.y += Math.max(-.8, Math.min(.8, ty - q.y)) });
        if (!m) return; const free = !G.dlg && !G.lock && !G.cine && !G.fadeB, gy = G.L.gy ? G.L.gy(p.x) : 150;
        if (m.k == 'ptero' && !G.cine) { const up = free && (K[' '] || K.w || K.arrowup || K.j || K.jj); p.y = Math.max(45, Math.min(gy, y0 + (up ? -1.6 : .55))); p.vy = 0; p.g = p.y >= gy ? 1 : 0 }
        if (free) { const dx = p.vx * (m.k == 'ptero' ? .9 : .6); p.x = Math.max(4, Math.min(G.L.w - 4, p.x + dx)); if (m.k != 'ptero' && hit(p.x - 4, p.y - 16, 8, 16)) p.x -= dx }
        m.x = p.x; m.y = p.y; m.d = p.d
    };
    const de0 = window.drawE; window.drawE = function (e) { if (!e.ride) return de0(e); const k = e.k == 'comp' ? 1.8 : 1; X.save(); X.translate(e.x - cam, e.y); X.scale(k, k); X.translate(cam - e.x, -e.y); const n = G.near; G.near = null; de0(e); G.near = n; X.restore() };
    const d0 = window.draw; window.draw = function () {
        const p = G.p, y = p && p.y, ok = G.state == 'play' && G.L, ground = m && m.k != 'ptero';
        if (ground) { G.L.E.push(m); p.y = y - H[m.k] } else if (m) p.y = y - 3;
        d0.apply(this, arguments); if (ground) { G.L.E.splice(G.L.E.indexOf(m), 1) } if (p) p.y = y; if (!ok || !can()) return;
        X.save(); fly.forEach(ptero);
        if (m) { const x = p.x - cam, sy = y - (ground ? H[m.k] : 3); if (!ground) { ptero({ ...m, x: p.x, y: y, d: p.d, ride: 1 }) } F('#4a2410', x - 8, sy - 7, 16, 5); F('#9a5a28', x - 7, sy - 8, 14, 3); F('#c8884a', x - 6, sy - 8, 10, 1); F('#3a2414', x + 2 * p.d, sy - 3, 1.5, 7); F('#d8c070', x + 2 * p.d - 1, sy + 4, 4, 1.5) }
        X.restore()
    };
    const b = document.getElementById('bRide'); b.onpointerdown = e => { e.preventDefault(); act() };
    addEventListener('keydown', e => { if (e.code == 'KeyT' && !e.repeat) act() });
    setInterval(() => { const v = G.state == 'play' && !G.dlg && (m || near()); b.style.display = v ? 'block' : 'none'; b.textContent = m ? 'Слезть (T)' : 'Оседлать (T)' }, 150)
})();
