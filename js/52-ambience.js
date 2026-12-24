(() => {
  const F = (c, x, y, w = 1, h = 1) => { X.fillStyle = c; X.fillRect(Math.round(x * 2) / 2, Math.round(y * 2) / 2, w, h) }, W = (v, m = 340) => (v % m + m) % m - 10,
  glow = (x, y, r, c) => { X.fillStyle = `rgba(${c},.18)`; X.beginPath(); X.arc(x, y, r * 3, 0, 7); X.fill(); F(`rgb(${c})`, x - r / 2, y - r / 2, r, r) };
  let prev = null;
  const d0 = window.draw; window.draw = function () {
    d0.apply(this, arguments); if (G.state != 'play' || !G.L) return;
    const lv = G.L.lv, t = G.t, p = G.p; X.save();
    if (lv == 'h_street') {
      for (let i = 0; i < 19; i++)glow(201 + i * 5.4 - cam, 95 + Math.sin(i / 1.5) * 2, 1.6, ['255,90,90', '255,210,80', '100,220,130', '100,170,255'][(i + (t / 30 | 0)) % 4]);
      const rx = W(t * .7, 900) - cam, hop = Math.abs(Math.sin(t / 7)) * 6; if (t % 900 < 520) { F('#eef2ff', rx, 145 - hop, 7, 4); F('#eef2ff', rx + 5, 142 - hop, 4, 4); F('#eef2ff', rx + 5, 138 - hop, 1.5, 4); F('#eef2ff', rx + 7.5, 138 - hop, 1.5, 4); F('#1c1a30', rx + 7.5, 143 - hop) }
      if (t % 110 < 45) { const k = t % 110 / 45; X.fillStyle = `rgba(230,240,255,${.5 * (1 - k)})`; X.beginPath(); X.arc(p.x - cam + p.d * (6 + k * 8), p.y - 20 - k * 4, 1 + k * 2.5, 0, 7); X.fill() }
    }
    else if (lv == 'forest' || lv == 'lake') {
      if (nf(G.tod) > .5) for (let i = 0; i < 18; i++) { if (Math.sin(t / 20 + i * 7) > -.3) glow(W(i * 61 + Math.sin(t / 50 + i) * 18 - cam * .9), 80 + (i * 29) % 60 + Math.sin(t / 33 + i * 3) * 8, 1.5, '220,255,110') }
      else for (let i = 0; i < 4; i++) { const x = W(i * 97 + Math.sin(t / 60 + i) * 30 - cam), y = 100 + i * 9 + Math.sin(t / 17 + i * 2) * 10, w = Math.abs(Math.sin(t / 4 + i)) * 3 + .5, c = ['#ffb030', '#ff70c0', '#70d0ff', '#fff070'][i]; F(c, x - w, y, w, 3); F(c, x + 1, y, w, 3); F('#20141c', x, y, 1, 3) }
      for (let i = 0; i < 9; i++)F(['#7ac050', '#c8b040', '#4a9a4a'][i % 3], W(i * 43 + Math.sin(t / 25 + i) * 12 - t * .2 - cam), (i * 31 + t * (.3 + i % 3 * .1)) % 140, 2.5, 1.5);
      if (lv == 'lake') {
        const k = t % 240; if (k < 60) { const x = 270 + (t / 240 | 0) * 23 % 40 - cam + k / 3, y = 156 - Math.sin(k / 60 * Math.PI) * 24; F('#ffa040', x, y, 6, 3); F('#ffd080', x - 2, y - 1, 2, 5); F('#20141c', x + 4, y + .5) }
        for (let i = 0; i < 3; i++) { const r = (t / 2 + i * 20) % 60; X.strokeStyle = `rgba(220,245,255,${.5 - r / 130})`; X.lineWidth = .8; X.beginPath(); X.ellipse(255 + i * 22 - cam, 160 + i * 5, 2 + r / 5, 1 + r / 18, 0, 0, 7); X.stroke() }
      }
    }
    else if (lv == 'cave') {
      for (let i = 0; i < 5; i++) { const x = W(i * 101 + 37 - cam, 480), k = (t + i * 47) % 130; if (k < 80) F('#8ad0ff', x, 18 + k * k / 48, 1.5, 3); else if (k < 95) { F('#8ad0ff', x - (k - 78) / 3, 149); F('#8ad0ff', x + (k - 78) / 3, 149) } }
      for (let i = 0; i < 3; i++) { const x = W(t * (.8 + i * .2) + i * 130 - cam), y = 40 + i * 14 + Math.sin(t / 12 + i) * 7, f = Math.sin(t / 3 + i) * 3; F('#6a5a8a', x - 1, y, 3, 3); F('#6a5a8a', x - 6, y + f, 5, 1.5); F('#6a5a8a', x + 2, y + f, 5, 1.5) }
    }
    else if (lv == 'deep') for (let i = 0; i < 22; i++)glow(W(i * 53 + Math.sin(t / 40 + i) * 9 - cam * .8), 170 - (i * 23 + t * .25) % 160, 1, i % 3 ? '90,240,220' : '190,130,255');
    else if (lv == 'sky') for (let i = 0; i < 5; i++) { const x = W(t * .5 + i * 19 - cam * .3), y = 36 + Math.abs(i - 2) * 6, f = Math.sin(t / 8 + i) * 2.5; X.strokeStyle = '#2a3a5a'; X.lineWidth = 1; X.beginPath(); X.moveTo(x - 4, y - f); X.lineTo(x, y); X.lineTo(x + 4, y - f); X.stroke() }
    else if (lv == 'bed' || /^h_/.test(lv)) for (let i = 0; i < 14; i++)F(`rgba(255,230,170,${.25 + .25 * Math.sin(t / 30 + i)})`, W(i * 47 + Math.sin(t / 70 + i) * 14 - cam * .9), 30 + (i * 37 + t * .08) % 105);
    if (p.g && prev === false && lv != 'lake') G.dust = { x: p.x, y: p.y, t }; prev = !!p.g;
    const u = G.dust; if (u && t - u.t < 18 && t >= u.t) { const k = t - u.t;[-1, 1].forEach(d => F(`rgba(220,210,190,${.7 - k / 28})`, u.x - cam + d * (3 + k / 2), u.y - 2 - k / 6, 3, 2)) }
    X.restore()
  }
})();
