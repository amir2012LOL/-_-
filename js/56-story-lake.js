/* ---------- спустя неделю: поход к озеру (S.fl.wk: 1 — идём, 2 — вернулись) ---------- */
(() => {
  const TEAM = ['sam', 'lina', 'max', 'bob', 'str'], H = 'Герой', I = 'Незнакомец'; let busy = 0;
  const trip = () => S.ch == 7 && S.fl.wk == 1, free = () => G.state == 'play' && !G.dlg && !G.lock && !G.cine && !G.fadeB && !G.cs && !G.pause && !G.invOpen;
  const once = (k, l, cb) => { if (S.fl[k]) return; S.fl[k] = 1; sv(); say(l, cb) };
  function start() {
    busy = 1; fade(() => {
      busy = 0; S.fl.wk = 1; go('forest', 1300); toast('<b>Спустя неделю</b>', 3500);
      say([['', 'Спустя неделю. Игнат прижился: чинит ловушки, спорит с Борисом о дровах и уже знает, где растут лучшие ягоды.'], ['Лина', 'Неделя без нормального купания! Пойдёмте к озеру.'], ['Боб', 'Идём все вместе. Максим, веди: тропа на западе, у таблички.'], [H, 'Тогда за мной!']], () => ui())
    }, 1200)
  }
  function lakeAct() {
    const f = S.fl;
    if (!f.wfire) return say([['Боб', 'Сначала костёр. Он на берегу.']]);
    once('wsee', [[H, 'Под водой что-то светится… Будто луч уходит в глубину.'], [I, 'Такое же свечение давала панель моей машины. Здесь есть что-то вроде двери во времени.'], ['Сэм', 'Лезть туда вслепую нельзя. Сначала разберёмся с сигналом.'], ['Лина', 'Зато теперь мы знаем, что дорога домой, может быть, есть.']]);
  }
  function fire() {
    const f = S.fl; if (f.wfire) {
      if (!f.wsee) return say([['Макс', 'Максим, глянь на воду у края берега. Мне кажется или она мерцает?']]);
      return say([['Боб', 'Неделю назад нас было пятеро. Теперь шестеро, и никто не голодный.'], [I, 'Я искал носки, а нашёл компанию.'], [H, 'Носки подождут. Пора обратно в лагерь, пока не стемнело.']], () => fade(() => { f.wk = 2; go('forest', 1300); toast('Поход к озеру завершён', 3000); ui() }, 900))
    }
    f.wfire = 1; sv(); snd(300); G.tod = .5; say([['', 'Костёр разгорается. Солнце садится за озеро.'], ['Лина', 'Вода тёплая, как дома летом.'], ['Макс', 'Смотрите, рыба выпрыгнула! Нет… это рябь. Странная какая-то.']], () => ui())
  }
  const b0 = window.build; window.build = lv => {
    const o = b0(lv); if (!trip()) return o; const f = S.fl;
    if (lv == 'forest') {
      o.E = o.E.filter(e => !(e.t == 'npc' && TEAM.includes(e.k)));
      TEAM.forEach((k, i) => o.E.push({ t: 'fw', k, i, x: 1315 + i * 13, y: o.gy(1315 + i * 13), d: -1, mv: 0 }));
      o.E.forEach(e => { if (e.k == 'sign') e.act = () => fade(() => { go('lake', 40); once('warr', [['Лина', 'Дошли! Какое огромное озеро!'], ['Боб', 'Отдыхать будем с умом: сначала разведи костёр, Максим.']]) }) });
      if (!f.wlog) o.E.push({ t: 'wlog', x: 300, y: o.gy(300), n: 3, act() { snd(120); G.shake = 6; if (--this.n) return toast('Тянем дерево… ещё ' + this.n); f.wlog = 1; this.dead = this.rm = 1; this.act = 0; say([['Сэм', 'Раз-два, взяли! Путь свободен.']]) } })
    }
    if (lv == 'lake') { o.E.push({ t: 'fire', x: 150, y: 150, act: fire }); o.E.forEach(e => { if (e.t == 'edge') e.act = lakeAct }) }
    return o
  };
  const u0 = window.upd; window.upd = function () {
    u0.apply(this, arguments); const f = S.fl;
    if (!busy && S.ch == 7 && f.str && !f.wk && (f.st || 1) == 1 && free() && G.L.lv == 'forest') return start();
    if (!trip() || G.state != 'play' || G.L.lv != 'forest') return; const p = G.p, L = G.L;
    L.E.forEach(e => { if (e.t != 'fw') return; const t = G.tr[G.tr.length - 1 - 11 * (e.i + 1)]; if (t) { e.mv = Math.abs(t.x - e.x) > .1; e.x = t.x; e.y = t.y; e.d = t.d } else e.mv = 0 });
    const log = L.E.find(e => e.t == 'wlog' && !e.rm); if (log && p.x < 312) { p.x = 312; if (free()) once('wblock', [['Сэм', 'Дерево перегородило тропу. Берись с того конца! (E три раза)']]) }
    if (!free()) return;
    if (p.x < 1060 && p.x > 940) once('w1', [[I, 'Вот тут лежит моя машина… Всего неделя, а уже заросла травой.'], ['Макс', 'Зато ты теперь наш механик.']]);
    else if (p.x < 720 && p.x > 600) once('w2', [['Боб', 'Тише. Трицератопсы пасутся. Не машем руками и идём мимо.']]);
    else if (p.x < 480 && p.x > 360) once('w3', [['Лина', 'Чувствуете? Пахнет водой. Уже близко!']])
  };
  const e0 = window.drawE; window.drawE = e => {
    if (e.t == 'fw') return window.man(e.x, e.y, e.d, LK[e.k], e.mv); if (e.t != 'wlog') return e0(e); if (e.rm) return;
    const x = e.x - cam, y = e.y; X.fillStyle = '#5a3820'; X.fillRect(x - 16, y - 11, 32, 10); X.fillStyle = '#7a5030'; X.fillRect(x - 16, y - 11, 32, 3); X.fillStyle = '#d8b078'; X.fillRect(x + 12, y - 11, 5, 10); X.fillStyle = '#3fae3f'; X.fillRect(x - 20, y - 16, 9, 7)
  };
  const d0 = window.draw; window.draw = function () {
    d0.apply(this, arguments); if (G.state != 'play' || !trip() || G.L.lv != 'lake' || !S.fl.wfire) return;
    X.save(); for (let i = 0; i < 14; i++) { X.globalAlpha = .35 + .35 * Math.sin(G.t / 12 + i); X.fillStyle = '#bff6ff'; X.fillRect(240 + (i * 23) % 76 - cam, 150 + (i * 7) % 24 - (G.t / 6 + i * 5) % 9, 2, 2) } X.restore()
  };
  const q0 = window.Q; window.Q = () => { if (!trip()) return q0(); const f = S.fl; if (G.L && G.L.lv == 'lake') return !f.wfire ? 'Разведи костёр на берегу (E)' : !f.wsee ? 'Осмотри воду у края берега (E)' : 'Вернись к костру (E)'; return 'Отведи команду к озеру — тропа на западе ←' };
})();
