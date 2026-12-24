/* ---------- сюжет: прибытие Игната и гибель машины времени ---------- */
(() => {
   let sc = null;
   const live = () => sc && G.L === sc.L && G.state == 'play';
   const puff = (x, y, n, cols, sp, up, g) => { for (let i = 0; i < n; i++)sc.fx.push({ x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 8, vx: (Math.random() - .5) * sp, vy: -Math.random() * up, g, c: cols[i % cols.length], l: 40 + Math.random() * 50, s: 1 + Math.random() * 2 }) };
   const e0 = window.drawE; window.drawE = e => { if (e.t != 'ig') return e0(e); window.man(e.x, e.y, e.d, LK.str, e.mv); X.font = 'bold 4.5px sans-serif'; X.textAlign = 'center'; X.fillStyle = '#ffe9a8'; X.fillText(e.n, e.x - cam, e.y - 27) };
   window.machineFound = function () {
      if (live()) return;
      const L = G.L, m = L.E.find(e => e.t == 'tm2'); if (!m) return;
      sc = { L, m, fx: [], ph: '', k: 0, flash: 0, last: G.t, ig: null }; G.lock = 1;
      say([['Герой', 'Смотрите! Это же машина времени!'], ['Сэм', 'Не наша. И она… гудит. Кто-то прибывает прямо сейчас!'], ['Лина', 'Воздух трещит, волосы встают дыбом. Назад!']], () => { sc.ph = 'open'; sc.k = 0; snd(120) })
   };
   function meet() { sc.ph = ''; say([['???', 'Кха-кха… Сработало? Какой это год?'], ['Герой', 'Точно не 2020-й. Вы кто?'], ['???', 'Игнат. Мне сорок. Отправился за любимыми носками — серыми, в полоску.'], ['Макс', 'Опять носки! Добро пожаловать в клуб.'], ['Боб', 'Я Борис. Это Сергей, Алина, Денис и Максим. Цел?'], ['Незнакомец', 'Цел. Не волнуйтесь, моя машина вернёт нас всех домой!'], ['', 'Земля вздрагивает. Ещё раз. Из чащи доносится тяжёлое дыхание…'], ['Лина', 'Только не это… РЕКС!']], () => { sc.ph = 'rex'; attack_() }) }
   function attack_() {
      window.rex(); const r = sc.L.E.find(e => e.rex && !e.dead), m = sc.m; snd(70);
      r.on = () => {
         if (!live() || m.dead || r.x > m.x + 14) return; m.dead = 1; r.vx = 0; G.shake = 40; G.lock = 1; sc.flash = 1; sc.ph = 'wreck'; sc.k = 0; snd(90); setTimeout(() => snd(55), 140);
         puff(m.x, m.y - 12, 70, ['#ffd23a', '#ff7a2a', '#7ad8ff', '#8890a8'], 3.4, 3.2, .09);
         say([['', 'РРРРРАААААУУУ! Хрусть! Во все стороны летят искры и обломки.'], ['Незнакомец', 'Нет! Моя машина!..'], ['Герой', 'Игнат, назад! Её уже не спасти!'], ['Незнакомец', 'Я пробыл здесь две минуты — и уже застрял навсегда…'], ['Боб', 'Не навсегда. Но в одиночку тут не выжить.'], ['Сэм', 'У нас есть пещера, костёр и горячая еда. Идём с нами.'], ['Лина', 'Команде нужны лишние руки. И лишняя пара носков!'], ['Незнакомец', 'Я кое-что смыслю в этих машинах. Если вы не против… я с вами.'], ['Герой', 'Добро пожаловать в команду, Игнат!'], ['Все', 'Теперь нас шестеро!']], () => {
            const f = S.fl; f.met = 1; f.str = 1; unlock('met'); r.vx = 2.5; r.d = 1; G.lock = 0; sc.ph = 'after';
            sc.ig.act = () => say([['Незнакомец', 'Из обломков ещё можно что-нибудь придумать. Дайте мне время.']]);
            chap(7); toast('🤝 Игнат присоединился к команде', 3500)
         })
      }
   }
   const d0 = window.draw; window.draw = function () {
      d0.apply(this, arguments); if (!live()) return;
      const dt = G.pause || G.invOpen ? 0 : Math.min(4, G.t - sc.last), { m } = sc; sc.last = G.t;
      if (sc.ph == 'open') {
         sc.k += dt; G.shake = Math.max(G.shake || 0, 2);
         if (G.t % 3 == 0) puff(m.x, m.y - 6, 2, ['#cfe8ff', '#9aa8c8'], .8, .5, -.005);
         if (sc.k > 60 && !sc.ig) { sc.ig = { t: 'ig', n: '???', x: m.x, y: m.y, d: -1, mv: 1 }; sc.L.E.push(sc.ig); sc.flash = 1; snd(600); puff(m.x, m.y - 12, 30, ['#7ad8ff', '#fff'], 2, 1.6, .02) }
         if (sc.ig) { sc.ig.x = Math.max(m.x - 34, sc.ig.x - .45 * dt); if (sc.ig.x <= m.x - 34) { sc.ig.mv = 0; sc.ig.n = 'Игнат, 40 лет'; meet() } }
      }
      if (sc.ph == 'wreck' || sc.ph == 'after') { sc.k += dt; if (sc.k < 600 && G.t % 5 == 0) puff(m.x, m.y - 4, 1, ['#555a66', '#777c88', '#ff8a2a'], .5, .7, -.008) }
      X.save();
      if (sc.ph == 'open') {
         const x = m.x - cam, y = m.y - 12, g = X.createRadialGradient(x, y, 2, x, y, 45); g.addColorStop(0, 'rgba(120,220,255,.55)'); g.addColorStop(1, 'rgba(120,220,255,0)'); X.fillStyle = g; X.fillRect(x - 45, y - 45, 90, 90);
         X.strokeStyle = '#dff6ff'; X.lineWidth = .8; for (let i = 0; i < 3; i++) { let a = Math.random() * 7, px = x, py = y; X.beginPath(); X.moveTo(px, py); for (let j = 0; j < 4; j++) { px += Math.cos(a) * 7 + (Math.random() - .5) * 7; py += Math.sin(a) * 7 + (Math.random() - .5) * 7; X.lineTo(px, py) } X.stroke() }
      }
      sc.fx = sc.fx.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.l -= dt; if (p.y > m.y) { p.y = m.y; p.vy = 0; p.vx = 0 } X.globalAlpha = Math.max(0, Math.min(1, p.l / 30)); X.fillStyle = p.c; X.fillRect(p.x - cam, p.y, p.s, p.s); return p.l > 0 });
      X.globalAlpha = 1; if (sc.flash > 0) { X.fillStyle = `rgba(230,248,255,${sc.flash * .8})`; X.fillRect(0, 0, 320, 180); sc.flash -= .06 * dt }
      X.restore()
   };
})();
