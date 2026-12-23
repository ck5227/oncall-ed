/* 背景配樂:兩種情緒互相對比。
   calm  平時:放鬆輕柔的鋼琴(D 大調,每分鐘 54 拍)。
   urgent 緊急:有張力的弦樂頑固音型加定音鼓(D 小調,每分鐘 138 拍)。
   優先播放 assets/music 的兩首循環曲(MUSE AI 助理以程式合成,沒有取樣、沒有人聲;臨床教師 2026-12-23 同意使用)。
   音檔載入或解碼失敗時,退回下面的 Web Audio 即時演算版(旋律由固定種子的亂數在音階上遊走)。
   預設關閉,由玩家在頂列開啟;分頁切到背景時暫停。 */
(function () {
  const OC = (globalThis.OC = globalThis.OC || {});
  let ctx = null, out = null, an = null, timer = null, nextT = 0, bar = 0, on = false, count = 0, seed = 20261126, mi = 4, ui = 3, mode = 'calm';
  const bus = {}, fbus = {}, buf = {}, src = {}; let files = 'none';   // files:none 尚未載入|loading|ready|fail(退回即時演算)
  /* 音檔:len 是樂曲本身的長度(小節數算出來的),循環點用它而不是檔案長度,避開 MP3 解碼後頭尾多出來的空白 */
  const FILES = { calm: { url: 'assets/music/calm.mp3', len: 64 * 60 / 54, lv: 0.25 }, urgent: { url: 'assets/music/urgent.mp3', len: 160 * 60 / 138, lv: 0.6 } };
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const VOL = 1.5, LV = { calm: 1, urgent: 2.6 };   // 緊急軌要比平時明顯大聲
  const CALM = { beat: 60 / 54, prog: [[50, 54, 57], [45, 49, 52], [47, 50, 54], [42, 45, 49], [43, 47, 50], [38, 42, 45], [43, 47, 50], [45, 49, 52]], scale: [62, 64, 66, 69, 71, 74, 76, 78, 81] };   // D A Bm F#m G D G A;D 大調五聲
  const URG = { beat: 60 / 138, prog: [[50, 53, 57], [50, 53, 57], [46, 50, 53], [43, 46, 50], [50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], scale: [62, 64, 65, 67, 69, 70, 73, 74, 76, 77] };   // Dm Dm B♭ Gm Dm B♭ Gm A;D 和聲小調

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain(); out.gain.value = 0; an = ctx.createAnalyser(); an.fftSize = 2048;
    const len = Math.floor(ctx.sampleRate * 2.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);   // 殘響:衰減的雜訊當脈衝響應
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const rev = ctx.createConvolver(); rev.buffer = ir; const wet = ctx.createGain(); wet.gain.value = 0.3; rev.connect(wet); wet.connect(out);
    for (const k of ['calm', 'urgent']) { const g = ctx.createGain(); g.gain.value = k === mode ? LV[k] : 0; g.connect(out); g.connect(rev); bus[k] = g; }
    for (const k of ['calm', 'urgent']) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); fbus[k] = g; }   // 音檔本身已混好,不再加殘響
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2;   // 限幅,避免鼓點破音
    out.connect(lim); lim.connect(an); an.connect(ctx.destination);
  }
  /* 琴音:三個泛音、快起慢收、低通隨時間變暗 */
  function piano(m, t, dur, vel) {
    const f = hz(m), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.014); g.gain.exponentialRampToValueAtTime(vel * 0.32, t + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(4800, f * 6), t); lp.frequency.exponentialRampToValueAtTime(Math.max(420, f * 1.8), t + dur);
    [[1, 1, 'triangle'], [2, 0.26, 'sine'], [3, 0.09, 'sine']].forEach(([k, a, type], i) => {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = f * k * (1 + 0.0007 * i); og.gain.value = a;
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 0.05);
    });
    lp.connect(g); g.connect(bus.calm); count++;
  }
  /* 弦樂短弓:兩個略為失諧的鋸齒波,短促收音 */
  function bow(m, t, dur, vel) {
    const f = hz(m), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    lp.type = 'lowpass'; lp.frequency.value = Math.min(3600, f * 5); lp.Q.value = 1.2;
    [1, 1.006].forEach((k) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * k; o.connect(lp); o.start(t); o.stop(t + dur + 0.03); });
    lp.connect(g); g.connect(bus.urgent); count++;
  }
  /* 定音鼓:音高快速下滑的正弦波 */
  function drum(t, vel) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(58, t + 0.16);
    g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); o.connect(g); g.connect(bus.urgent); o.start(t); o.stop(t + 0.55); count++;
  }
  const hum = (x) => (rnd() - 0.5) * x;
  /* 平時的一小節:低音、分解和弦、稀疏的旋律;每 8 小節最後一小節留白 */
  function calmBar(t0) {
    const B = CALM.beat, ch = CALM.prog[bar % 8], sc = CALM.scale;
    piano(ch[0] - 12, t0, B * 4.2, 0.15);
    [0, 1, 2, 1, 0, 1, 2, 1].forEach((k, i) => piano(ch[k] + 12, t0 + i * B / 2 + hum(0.016), B * 1.6, i % 4 === 0 ? 0.07 : 0.05));
    const rest = bar % 8 === 7; let b = 0;
    while (b < 4) {
      const d = rnd() < 0.45 ? 2 : 1;
      if (rnd() < (rest ? 0.25 : 0.72)) {
        mi = Math.max(0, Math.min(sc.length - 1, mi + Math.floor(rnd() * 5) - 2));
        const inCh = (i) => ch.some((c) => (sc[i] - c) % 12 === 0);
        if (!inCh(mi) && rnd() < 0.65) { if (mi + 1 < sc.length && inCh(mi + 1)) mi++; else if (mi > 0 && inCh(mi - 1)) mi--; }
        piano(sc[mi], t0 + b * B + hum(0.016), B * (d + 1.4), 0.1);
      }
      b += d;
    }
    return B * 4;
  }
  /* 緊急的一小節:低音八分音符頑固音型、十六分音符的和弦顫動、定音鼓、急促的短旋律 */
  function urgBar(t0) {
    const B = URG.beat, ch = URG.prog[bar % 8], sc = URG.scale;
    for (let i = 0; i < 8; i++) bow(ch[0] - 12, t0 + i * B / 2, B * 0.42, i % 4 === 0 ? 0.085 : 0.055);
    for (let i = 0; i < 16; i++) bow(ch[[0, 2, 1, 2][i % 4]] + 12, t0 + i * B / 4 + hum(0.006), B * 0.22, i % 4 === 0 ? 0.034 : 0.022);
    drum(t0, 0.3); drum(t0 + B * 2, 0.2); if (bar % 4 === 3) { drum(t0 + B * 3, 0.16); drum(t0 + B * 3.5, 0.22); }
    for (let b = 0; b < 4; b++) {
      if (rnd() < 0.8) { ui = Math.max(0, Math.min(sc.length - 1, ui + (rnd() < 0.6 ? -1 : 2))); if (ui === 0) ui = 6; bow(sc[ui] + 12, t0 + b * B, B * 0.8, 0.05); }
    }
    return B * 4;
  }
  function tick() { if (!ctx || ctx.state !== 'running' || files !== 'fail') return; while (nextT < ctx.currentTime + 0.9) { nextT += mode === 'urgent' ? urgBar(nextT) : calmBar(nextT); bar++; } }
  const ramp = (g, v, s) => { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s); };
  /* 載入並解碼兩首音檔;任何一首失敗就整組退回即時演算 */
  function load() {
    files = 'loading';
    return Promise.all(Object.keys(FILES).map((k) => fetch(FILES[k].url).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((ab) => new Promise((ok, no) => { const p = ctx.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); })).then((b) => {
        const d = b.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < 0.004) i++;   // 第一個有聲音的取樣點
        const s0 = i / b.sampleRate; if (b.duration - s0 < FILES[k].len - 0.25) throw new Error('short');
        buf[k] = { b, s0, s1: Math.min(b.duration, s0 + FILES[k].len) };
      }))).then(() => { files = 'ready'; }, () => { files = 'fail'; });
  }
  /* 從頭播放某一首並淡入;另一首淡出後停掉。每次切換都從第一拍開始 */
  function play(k, fade) {
    for (const j in src) { const o = src[j]; delete src[j]; ramp(fbus[j], 0, 0.45); try { o.stop(ctx.currentTime + 0.6); } catch (e) { /* 已停 */ } }
    const o = ctx.createBufferSource(), f = buf[k]; o.buffer = f.b; o.loop = true; o.loopStart = f.s0; o.loopEnd = f.s1; o.connect(fbus[k]);
    o.start(ctx.currentTime + 0.05, f.s0); src[k] = o; ramp(fbus[k], FILES[k].lv, fade);
  }
  function synth() { nextT = Math.max(nextT, ctx.currentTime + 0.15); clearInterval(timer); timer = setInterval(tick, 200); tick(); }
  function begin() { if (!on) return; if (files === 'ready') play(mode, 1.2); else if (files === 'fail') synth(); }
  function start() {
    if (!ctx) build(); on = true; ctx.resume(); ramp(out, VOL, 2);
    if (files === 'none') load().then(begin); else begin();
  }
  function stop() {
    on = false; clearInterval(timer); timer = null; if (!ctx) return;
    for (const j in src) { const o = src[j]; delete src[j]; try { o.stop(ctx.currentTime + 0.7); } catch (e) { /* 已停 */ } }
    ramp(out, 0, 0.6); setTimeout(() => { if (!on && ctx) ctx.suspend(); }, 800);
  }
  OC.Music = {
    /* 每次重繪都會呼叫;瀏覽器要求先有使用者操作才能出聲,所以尚未操作時先不啟動 */
    set(want) {
      if (!!want === on) return; if (!want) return stop();
      if (!(window.AudioContext || window.webkitAudioContext)) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      start();
    },
    /* 切換情緒:舊的一軌淡出、新的一軌淡入,新的小節立刻開始 */
    mode(m) {
      if (m === mode) return; const old = mode; mode = m; if (!ctx) return;
      if (files === 'ready') { if (on) play(m, m === 'urgent' ? 0.25 : 1.6); return; } if (files !== 'fail') return;
      ramp(bus[old], 0, 0.45); ramp(bus[m], LV[m], m === 'urgent' ? 0.25 : 1.6); nextT = ctx.currentTime + (m === 'urgent' ? 0.2 : 0.5);
    },
    state() {
      let rms = 0; if (an) { const d = new Float32Array(an.fftSize); an.getFloatTimeDomainData(d); let s = 0; for (const x of d) s += x * x; rms = Math.sqrt(s / d.length); }
      return { on, mode, files, playing: Object.keys(src).join(), loop: buf[mode] ? [+buf[mode].s0.toFixed(4), +buf[mode].s1.toFixed(4), +buf[mode].b.duration.toFixed(4)] : null, ctx: ctx ? ctx.state : 'none', bar, notes: count, rms: +rms.toFixed(4), calmGain: bus.calm ? +bus.calm.gain.value.toFixed(2) : null, urgGain: bus.urgent ? +bus.urgent.gain.value.toFixed(2) : null };
    },
  };
  document.addEventListener('visibilitychange', () => { if (!ctx || !on) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
})();
