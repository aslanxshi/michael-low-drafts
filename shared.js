/* Michael Low — shared helpers for all five drafts.
   ML.data  — every piece of content, taken from michaellow.co.za and his YouTube channel
   ML.bg(el, key)   — muted looping excerpt as a background (YouTube IFrame API)
   ML.open(key|id)  — full video in a lightbox, with sound
*/
(function () {
  const yt = (id, q = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`;

  const data = {
    name: 'Michael Low',
    title: 'Dr Michael Low, PhD',
    roles: ['Pianist', 'Educator', 'Writer'],
    city: 'Cape Town',
    portrait: 'https://www.michaellow.co.za/wp-content/uploads/2022/10/Portrait-1-v3.jpg',
    // excerpt windows (seconds) are placeholders — the strongest 30–60 s to be chosen with Michael
    videos: {
      profile:  { id: 'ui7lL9X_Na0', thumb: 'maxres2', title: 'Artist Profile', sub: 'Dir. Bill Chen · Zootee Studios', len: '4:07', from: 100, to: 158 },
      teaching: { id: 'ui7lL9X_Na0', title: 'Artist Profile', len: '4:07', from: 175, to: 232 },
      obermann: { id: 'xK0SOur7scI', title: 'Vallée d’Obermann, S.160', sub: 'Franz Liszt · Années de pèlerinage, Suisse', len: '15:31', from: 420, to: 475 },
      ballade:  { id: 'yCuW8uwWgX0', title: 'Ballade No. 2 in B minor, S.171', sub: 'Franz Liszt', len: '15:01', from: 300, to: 355 },
      obTrailer:{ id: 'LoGcTIwNRds', title: 'Vallée d’Obermann — trailer', len: '2:06', from: 0, to: 60 },
      baTrailer:{ id: 'od6frh2fSao', title: 'Ballade No. 2 — trailer', len: '1:48', from: 0, to: 60 },
      anxiety:  { id: 'u7Fegk_YsOA', title: 'Performance Anxiety in Music — From Fear to Freedom', sub: 'Lecture', len: '35:18', start: 3, from: 120, to: 170 },
      lisztTalk:{ id: 'FR81vdMCWSI', title: 'Franz Liszt (1811–1886) — Life, Music and Influence', sub: 'Music talk', len: '14:54', start: 8, from: 60, to: 110 },
      dover:    { id: 'fkkXX55iTf8', title: 'Hofmeyr — Dover Beach', sub: 'with Robin Botha, soprano', len: '8:42', from: 60, to: 110 },
      piejesu:  { id: 'cJxYq2T3sgs', title: 'Hofmeyr — Pie Jesu', sub: 'with Robin Botha, soprano', len: '3:01', from: 0, to: 60 },
    },
    audio: { title: 'Wagner / Liszt — Isolde’s Liebestod', len: '8:13', src: 'https://www.michaellow.co.za/wp-content/uploads/2022/10/Michael-Low-plays-WagnerLiszt-Isoldes-Liebestod-64k.mp3' },

    statement: 'A pianist who teaches. A teacher who still performs. A writer who asks the questions most musicians keep to themselves.',
    bioShort: 'Dr Michael Low is a classical pianist and educator based in Cape Town. Born in Malaysia and raised in England, he has spent his life between the stage and the teaching studio. His playing ranges from the nineteenth century to the present — from Franz Liszt to the South African composer Hendrik Hofmeyr — and his work brings listeners closer to the interpretative and expressive heart of piano music.',
    bioMore: 'He studied with Graham Fitch in London, among others, before making South Africa his home. Today he coaches pianists one-to-one, gives masterclasses and lectures in South Africa and abroad, and writes regularly for The Cross-Eyed Pianist and No Dead Guys.',

    teaching: [
      { k: '1-2-1', t: 'Coaching', d: 'One-to-one coaching for pianists who want to go deeper than the notes.' },
      { k: 'Class', t: 'Masterclasses', d: 'Open, conversational classes. London, Coach House Pianos, June 2024 — five performers around a Bösendorfer 225.' },
      { k: 'Talk', t: 'Lectures', d: 'Performance anxiety, Liszt, interpretation, the ethics of listening.' },
      { k: 'Stage', t: 'Competitions', d: '3rd WPTA Indonesia International Piano Competition — Gala Weekend, May 2024.' },
    ],

    voices: [
      { q: 'Michael Low is what everyone who is in the music world should be.', a: 'Hendrik Hofmeyr', r: 'Composer' },
      { q: 'It is the love for music, which Michael Low imparts to his students that distinguishes him from the crowd.', a: 'Wayne Teo', r: 'Pianist and pedagogue' },
      { q: 'What Michael has shown me is that music must be expressed by what you have experienced in life.', a: 'Allan Chen', r: 'Composer' },
      { q: '我收獲最大之處，不只是鋼琴技術的提昇，而是對於音樂的全新想像', a: 'Michael Yang', r: 'Former student' },
      { q: 'Low radiates a passion for the beauty and nobility of playing and teaching the piano.', a: 'Rhonda Rizzo', r: 'Pianist, No Dead Guys' },
      { q: 'His interest and passion for his students and their performance is what makes him special.', a: 'William Cahill', r: 'Rhodes Scholar-elect' },
    ],

    pressQuote: { q: 'He really savours the drama of silence as well as that of sound.', a: 'Frances Wilson', r: 'The Cross-Eyed Pianist, on Vallée d’Obermann' },

    writing: [
      { t: 'Taking Inspiration from Great Pianists', y: '—', where: 'Essay', featured: true, href: '#', note: 'Feature piece — link to be added' },
      { t: 'The Pianist and the Critic', y: '2024', where: 'No Dead Guys', href: 'https://www.michaellow.co.za/the-pianist-and-the-critic/', lede: 'What makes a performance good or bad — and who gets to decide?' },
      { t: 'This is why I almost stopped playing the piano', y: '2022', where: 'The Cross-Eyed Pianist', href: 'https://www.michaellow.co.za/this-is-why-i-almost-stopped-playing-the-piano/', lede: 'A long read in two parts, on doubt, nerves and finding the way back.' },
      { t: 'False Gods and Fictitious Poets', y: '2022', where: 'No Dead Guys', href: 'https://www.michaellow.co.za/false-gods-and-fictitious-poets/', lede: 'On hero worship — and on heroes with feet of clay.' },
      { t: 'Credentials vs Experience', y: '2023', where: 'The Cross-Eyed Pianist', href: 'https://www.michaellow.co.za/credentials-vs-experience-what-make-a-good-piano-teacher/', lede: 'What makes a good piano teacher?' },
    ],
    archive: [
      ['3 Things I learnt from the Coronavirus Pandemic', '2020', 'https://www.michaellow.co.za/3-things-i-learnt-from-the-coronavirus-pandemic/'],
      ['The Tiger Mother, her ferocious cub, and the trusted zookeeper', '2018', 'https://www.michaellow.co.za/the-tiger-mother-her-ferocious-cub-and-the-trusted-zookeeper/'],
      ['There’s just one problem: I don’t want to read the notes', '2017', 'https://www.michaellow.co.za/theres-just-one-problem-i-dont-want-to-read-the-notes/'],
      ['Nostalgia', '2016', 'https://www.michaellow.co.za/nostalgia/'],
      ['L is for Liszt', '2016', 'https://www.michaellow.co.za/l-is-for-liszt/'],
      ['Selling Your Soul to the Devil', '2015', 'https://www.michaellow.co.za/selling-your-soul-to-the-devil/'],
      ['At the Piano with… Dr Michael Low', '2014', 'https://www.michaellow.co.za/at-the-piano-withdr-michael-low/'],
      ['Life-changing piano lessons — a student’s account', '2024', 'https://www.michaellow.co.za/life-changing-piano-lessons/'],
      ['Michael Low’s Lockdown Liszt Project', '2022', 'https://www.michaellow.co.za/michael-lows-lockdown-liszt-project/'],
      ['Masterclass at Coach House Pianos', '2024', 'https://www.michaellow.co.za/masterclass-with-dr-michael-low-a-day-of-musical-insight-at-coach-house-pianos/'],
    ],

    contact: {
      email: 'michael@michaellow.co.za',
      phone: '+27 72 623 5574',
      whatsapp: 'https://wa.me/27726235574',
      youtube: 'https://www.youtube.com/channel/UCCcDtc5tlwt8qSkf2plt4xQ',
      instagram: 'https://www.instagram.com/majorlymusical/',
      facebook: 'https://www.facebook.com/majorlymusical',
      cv: '#',
    },
  };

  /* ---------- background excerpts via the YouTube IFrame API ---------- */
  const queue = [];
  let apiReady = false;
  function loadApi() {
    if (window.YT && window.YT.Player) { apiReady = true; return; }
    if (document.getElementById('yt-api')) return;
    const s = document.createElement('script');
    s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev && prev(); apiReady = true; queue.splice(0).forEach(f => f()); };
  }

  function bg(el, key, opts = {}) {
    const v = typeof key === 'string' ? data.videos[key] : key;
    el.classList.add('ml-bg');
    const q = opts.thumb || v.thumb || 'maxresdefault';
    el.style.backgroundImage = `url(${yt(v.id, q)})`;
    // YouTube answers a missing maxres thumbnail with a 120px grey placeholder — fall back to hq
    const probe = new Image();
    probe.onload = () => { if (probe.naturalWidth < 200) el.style.backgroundImage = `url(${yt(v.id, /^maxres\d$/.test(q) ? 'hq' + q.slice(6) : 'hqdefault')})`; };
    probe.src = yt(v.id, q);
    const holder = document.createElement('div');
    holder.className = 'ml-bg-frame';
    const inner = document.createElement('div');
    holder.appendChild(inner);
    el.appendChild(holder);
    const make = () => {
      const p = new YT.Player(inner, {
        videoId: v.id,
        playerVars: { autoplay: 1, mute: 1, controls: 0, start: v.from, end: v.to, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, iv_load_policy: 3, fs: 0, cc_load_policy: 0 },
        events: {
          onReady: e => { e.target.mute(); try { e.target.unloadModule('captions'); e.target.unloadModule('cc'); } catch (_) {} e.target.playVideo(); },
          onStateChange: e => {
            if (e.data === YT.PlayerState.PLAYING) holder.classList.add('on');
            if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(v.from, true); e.target.playVideo(); }
          },
        },
      });
      el._player = p;
    };
    loadApi();
    apiReady ? make() : queue.push(make);
    return el;
  }

  /* ---------- lightbox with the full video ---------- */
  // while the full video plays, the page itself is silent: its films and background players pause
  let boxOpen = false, paused = [];
  function quiet(on) {
    if (on === boxOpen) return;
    boxOpen = on;
    if (on) {
      paused = [...document.querySelectorAll('video, audio')].filter(m => !m.paused);
      paused.forEach(m => m.pause());
      document.querySelectorAll('.ml-bg').forEach(el => { try { el._player && el._player.pauseVideo(); } catch (_) {} });
    } else {
      paused.forEach(m => m.play().catch(() => {}));
      paused = [];
      document.querySelectorAll('.ml-bg').forEach(el => { try { el._player && el._player.playVideo(); } catch (_) {} });
    }
    document.dispatchEvent(new CustomEvent('ml:box', { detail: { open: on } }));
  }
  function open(key) {
    const v = data.videos[key] || { id: key, title: '' };
    let box = document.getElementById('ml-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ml-box';
      box.innerHTML = '<button class="ml-x" aria-label="Close">Close ✕</button><div class="ml-stage"></div><p class="ml-cap"></p>';
      document.body.appendChild(box);
      box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('ml-x')) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    }
    box.querySelector('.ml-stage').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1${v.start ? '&start=' + v.start : ''}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    box.querySelector('.ml-cap').textContent = [v.title, v.len].filter(Boolean).join(' · ');
    box.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    quiet(true);
  }
  function close() {
    const box = document.getElementById('ml-box');
    if (!box) return;
    box.classList.remove('open');
    box.querySelector('.ml-stage').innerHTML = '';
    document.documentElement.style.overflow = '';
    quiet(false);
  }

  // delegated: any [data-play="key"] opens the lightbox
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-play]');
    if (t) { e.preventDefault(); open(t.dataset.play); }
  });

  const css = `
  .ml-bg{position:relative;overflow:hidden;background-size:cover;background-position:center;background-color:#000}
  .ml-bg-frame{position:absolute;inset:0;opacity:0;transition:opacity 1.6s ease;pointer-events:none}
  .ml-bg-frame.on{opacity:1}
  .ml-bg-frame iframe{position:absolute;top:50%;left:50%;width:max(100%,177.78vh);height:max(100%,56.25vw);min-width:177.78%;transform:translate(-50%,-50%) scale(1.18);border:0}
  #ml-box{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;opacity:0;pointer-events:none;transition:opacity .4s}
  #ml-box.open{opacity:1;pointer-events:auto}
  #ml-box .ml-stage{width:min(92vw,160vh);aspect-ratio:16/9}
  #ml-box iframe{width:100%;height:100%;border:0}
  #ml-box .ml-cap{color:#aaa;font:300 13px/1.4 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin:0}
  #ml-box .ml-x{position:absolute;top:22px;right:26px;background:none;border:0;color:#fff;font:300 13px system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;cursor:pointer}
  .draft-tag{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9000;font:500 10px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:7px 10px;border-radius:2px;background:rgba(128,128,128,.18);color:inherit;text-decoration:none;backdrop-filter:blur(6px)}
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  window.ML = { data, bg, open, close, yt, boxOpen: () => boxOpen };
})();
