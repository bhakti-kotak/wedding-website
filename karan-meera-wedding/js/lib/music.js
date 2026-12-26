/* ==========================================================================
   Background music
   • If WEDDING.music.src is set, that audio file plays (looped, soft fade).
   • Otherwise a gentle bansuri-style flute over a tanpura drone in raga Yaman
     is generated live with the Web Audio API — no file, no copyright.
   Music only ever starts from a tap (browsers block autoplay).
   ========================================================================== */
(function (KM) {
  var cfg = function () { return (window.WEDDING && window.WEDDING.music) || {}; };
  var state = { on: false, ctx: null, master: null, audio: null, timers: [], wanted: false };
  var listeners = [];
  function emit() { listeners.forEach(function (f) { f(state.on); }); }

  var SA = 146.83; // D3 — the drone's tonic
  function hz(semi, base) { return (base || SA) * Math.pow(2, semi / 12); }

  function reverb(ctx) {
    var len = ctx.sampleRate * 3.4, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = buf.getChannelData(c);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    var cv = ctx.createConvolver(); cv.buffer = buf; return cv;
  }

  function buildGraph() {
    var AC = window.AudioContext || window.webkitAudioContext;
    var ctx = new AC();
    var master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor();
    var wet = ctx.createGain(); wet.gain.value = 0.55;
    var dry = ctx.createGain(); dry.gain.value = 0.8;
    var bus = ctx.createGain();
    var rv = reverb(ctx);
    bus.connect(dry); bus.connect(rv); rv.connect(wet);
    dry.connect(master); wet.connect(master); master.connect(comp); comp.connect(ctx.destination);
    state.ctx = ctx; state.master = master; state.bus = bus;
    var harm = [0, 1, 0.5, 0.33, 0.22, 0.16, 0.12, 0.09, 0.07, 0.05];
    state.string = ctx.createPeriodicWave(new Float32Array(harm.length), new Float32Array(harm));
    state.flute = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0]), new Float32Array([0, 1, 0.28, 0.09]));
  }

  /* tanpura: Pa – Sa – Sa – Sa(low), repeating */
  function pluck(freq, t) {
    var ctx = state.ctx;
    [0, 3].forEach(function (cents) {
      var o = ctx.createOscillator(); o.setPeriodicWave(state.string); o.frequency.value = freq; o.detune.value = cents;
      var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(700, t + 3.5);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.2);
      o.connect(f); f.connect(g); g.connect(state.bus); o.start(t); o.stop(t + 4.4);
    });
  }
  function tanpura() {
    var seq = [-5 - 12 + 12, 0, 0, -12], i = 0; // Pa(low) Sa Sa Sa(low)
    var notes = [hz(-5), hz(0), hz(0), hz(-12)];
    function step() {
      if (!state.on) return;
      pluck(notes[i++ % 4], state.ctx.currentTime + 0.05);
      state.timers.push(setTimeout(step, 1250));
    }
    step();
  }

  /* bansuri: soft sine-ish tone, breathy attack, gentle vibrato */
  function note(freq, t, dur) {
    var ctx = state.ctx;
    var o = ctx.createOscillator(); o.setPeriodicWave(state.flute); o.frequency.setValueAtTime(freq, t);
    var lfo = ctx.createOscillator(); lfo.frequency.value = 5.2;
    var lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(9, t + Math.min(0.8, dur)); // cents
    lfo.connect(lg); lg.connect(o.detune);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.2, t + 0.16);
    g.gain.setTargetAtTime(0.14, t + 0.2, 0.4);
    g.gain.setTargetAtTime(0.0001, t + dur - 0.05, 0.14);
    // breath
    var nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0);
    for (var i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    var n = ctx.createBufferSource(); n.buffer = nb; n.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq * 2; bp.Q.value = 3;
    var ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.linearRampToValueAtTime(0.05, t + 0.05); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    n.connect(bp); bp.connect(ng); ng.connect(state.bus);
    o.connect(g); g.connect(state.bus);
    o.start(t); lfo.start(t); n.start(t);
    var end = t + dur + 0.8; o.stop(end); lfo.stop(end); n.stop(t + 0.6);
  }

  // raga Yaman (D): semitones from Sa, beats
  var PHRASES = [
    [[-1, 1], [2, 1], [4, 2], [2, 1], [0, 3]],
    [[4, 1], [6, 1], [7, 2], [6, 1], [4, 1], [2, 1], [4, 1], [0, 3]],
    [[7, 1], [9, 1], [11, 2], [12, 2], [11, 1], [9, 1], [7, 2], [6, 1], [4, 2]],
    [[0, 1], [2, 1], [4, 1], [6, 1], [7, 3], [6, 1], [4, 1], [2, 1], [0, 3]],
    [[4, 1.5], [6, 0.5], [7, 1], [9, 1], [7, 2], [6, 1], [4, 1], [2, 1], [-1, 1], [0, 4]],
  ];
  function melody() {
    var beat = 1.15, last = -1, base = SA * 2; // flute an octave above the drone
    function phrase() {
      if (!state.on) return;
      var k; do { k = Math.floor(Math.random() * PHRASES.length); } while (k === last); last = k;
      var t = state.ctx.currentTime + 0.1, total = 0;
      PHRASES[k].forEach(function (n) { note(hz(n[0], base), t + total * beat, n[1] * beat); total += n[1]; });
      state.timers.push(setTimeout(phrase, (total + 2 + Math.random() * 3) * beat * 1000));
    }
    state.timers.push(setTimeout(phrase, 1800));
  }

  function fade(to, secs) {
    if (state.master) {
      var g = state.master.gain, t = state.ctx.currentTime;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + secs);
    }
  }

  var vol = function () { return Math.max(0, Math.min(1, cfg().volume == null ? 0.55 : cfg().volume)); };

  function playFile() {
    if (!state.audio) {
      var a = new Audio(cfg().src); a.preload = 'auto'; var st = cfg().startAt || 0;
      a.loop = !st;
      if (st) {
        a.addEventListener('loadedmetadata', function () { try { a.currentTime = st; } catch (e) {} });
        a.addEventListener('ended', function () { a.currentTime = st; a.play(); });
      }
      a.addEventListener('error', function () { state.audio = null; cfg_src_failed = true; if (state.on) { state.on = false; KM.Music.play(); } });
      state.audio = a;
    }
    state.audio.volume = 0;
    var p = state.audio.play();
    if (p && p.catch) p.catch(function () {});
    var t0 = performance.now();
    (function up() { if (!state.audio || !state.on) return; var k = Math.min(1, (performance.now() - t0) / 2000); state.audio.volume = vol() * k; if (k < 1) requestAnimationFrame(up); })();
    return p;
  }
  var cfg_src_failed = false;


  /* ------------------------------------------------------------ YouTube */
  var ytFailed = false, ytApi = null;
  function loadYT() {
    if (ytApi) return ytApi;
    ytApi = new Promise(function (resolve, reject) {
      if (window.YT && window.YT.Player) return resolve();
      var done = false, prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); done = true; resolve(); };
      var tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api'; tag.async = true;
      tag.onerror = function () { reject(new Error('yt api')); };
      document.head.appendChild(tag);
      setTimeout(function () { if (!done) reject(new Error('yt timeout')); }, 9000);
    });
    return ytApi;
  }
  function ytFallback() {
    ytFailed = true;
    var wasOn = state.on;
    if (state.yt) { try { state.yt.destroy(); } catch (e) {} state.yt = null; }
    state.on = false;
    if (wasOn || state.wanted) { KM.Music.play(); }
  }
  function ytFade(to, ms) {
    var pl = state.yt; if (!pl || !pl.setVolume) return;
    var from = pl.getVolume ? pl.getVolume() : 0, t0 = performance.now();
    (function step() {
      var k = Math.min(1, (performance.now() - t0) / ms);
      try { pl.setVolume(Math.round(from + (to - from) * k)); } catch (e) { return; }
      if (k < 1) requestAnimationFrame(step); else if (to === 0 && !state.on) { try { pl.pauseVideo(); } catch (e) {} }
    })();
  }
  function playYT() {
    if (state.yt && state.ytReady) { state.yt.setVolume(0); state.yt.playVideo(); ytFade(Math.round(vol() * 100), 2000); return; }
    if (state.ytLoading) return;
    state.ytLoading = true;
    loadYT().then(function () {
      var host = document.createElement('div');
      host.className = 'yt-host'; host.setAttribute('aria-hidden', 'true');
      host.innerHTML = '<div id="km-yt"></div>';
      document.body.appendChild(host);
      var id = cfg().youtube;
      state.yt = new window.YT.Player('km-yt', {
        width: '200', height: '200', videoId: id,
        playerVars: { start: cfg().youtubeStart || 0, autoplay: 0, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: function () { state.ytReady = true; state.ytLoading = false; if (state.on) { state.yt.setVolume(0); state.yt.playVideo(); ytFade(Math.round(vol() * 100), 2000); } },
          onStateChange: function (e) { if (e.data === 0 && state.on) { try { state.yt.seekTo(cfg().youtubeStart || 0, true); state.yt.playVideo(); } catch (err) {} } },
          onError: function () { state.ytLoading = false; ytFallback(); },
        },
      });
    }).catch(function () { state.ytLoading = false; ytFallback(); });
  }

  KM.Music = {
    available: function () { return cfg().enabled !== false && !!(window.AudioContext || window.webkitAudioContext || cfg().src || cfg().youtube); },
    isPlaying: function () { return state.on; },
    onChange: function (fn) { listeners.push(fn); },
    play: function () {
      if (state.on || !this.available()) return;
      state.on = true; state.wanted = true;
      try {
        if (cfg().youtube && !ytFailed) { playYT(); }
        else if (cfg().src && !cfg_src_failed) { playFile(); }
        else {
          if (!state.ctx) buildGraph();
          if (state.ctx.state === 'suspended') state.ctx.resume();
          fade(0.5 * vol() * 1.6, 2.4);
          tanpura(); melody();
        }
      } catch (err) { state.on = false; }
      emit();
    },
    pause: function () {
      if (!state.on) return;
      state.on = false; state.wanted = false;
      state.timers.forEach(clearTimeout); state.timers = [];
      if (state.audio) state.audio.pause();
      if (state.yt && state.ytReady) { ytFade(0, 900); }
      if (state.ctx) { fade(0, 0.9); var c = state.ctx; setTimeout(function () { if (!state.on && c.state === 'running') c.suspend(); }, 1100); }
      emit();
    },
    /* No choice screen: music begins by itself as soon as the browser allows it,
       i.e. on the guest's first tap, click or key press. */
    autostart: function () {
      if (!this.available() || state.autostarted) return;
      state.autostarted = true;
      var evs = ['pointerdown', 'keydown', 'touchend', 'click'];
      function go() {
        evs.forEach(function (n) { document.removeEventListener(n, go, true); });
        if (!state.userPaused) KM.Music.play();
      }
      evs.forEach(function (n) { document.addEventListener(n, go, true); });
    },
    toggle: function () { if (state.on) { state.userPaused = true; this.pause(); } else { state.userPaused = false; this.play(); } },

    /* The little speaker button. */
    mountButton: function () {
      if (!this.available() || document.querySelector('.music-btn')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'music-btn';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', 'Play background music');
      b.innerHTML = '<span class="music-btn__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="music-btn__text">Music</span>';
      b.addEventListener('click', function () { KM.Music.toggle(); });
      document.body.appendChild(b);
      var sync = function (on) {
        b.classList.toggle('is-playing', on);
        b.setAttribute('aria-pressed', String(on));
        b.setAttribute('aria-label', on ? 'Pause background music' : 'Play background music');
        b.querySelector('.music-btn__text').textContent = on ? 'Playing' : 'Music';
      };
      this.onChange(sync); sync(state.on);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { if (state.on) { state.hiddenPause = true; KM.Music.pause(); } }
        else if (state.hiddenPause) { state.hiddenPause = false; KM.Music.play(); }
      });
    },
  };
})(window.KM);
