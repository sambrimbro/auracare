/* ============================================================================
   AURACARE — Complete Vanilla JS Mental Wellness Sanctuary (v2)
   ============================================================================ */

(() => {
  // 1. GOOGLE FONTS & PINTEREST SCRAPBOOK CSS
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href =
    'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Courier+Prime&family=Instrument+Serif:ital@0;1&family=Playfair+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;600;700&family=Reenie+Beanie&family=Shadows+Into+Light&display=swap';
  document.head.appendChild(fontLink);

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    :root {
      --bg: #F9F1F0;
      --card: rgba(255, 255, 255, 0.88);
      --accent: #E11D48;
      --text: #292524;
      --border: rgba(0, 0, 0, 0.12);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      transition: background 0.45s ease, color 0.35s ease;
      overflow-x: hidden;
      padding-bottom: 108px;
    }
    .serif { font-family: 'Instrument Serif', serif; }

    .paper-dots {
      background-image: radial-gradient(rgba(41, 37, 36, 0.11) 1px, transparent 1px);
      background-size: 18px 18px;
    }
    .stamp-card {
      border: 1.5px dashed rgba(41, 37, 36, 0.25);
      box-shadow: 0 0 0 6px var(--card), 0 10px 26px rgba(0, 0, 0, 0.07);
    }
    .polaroid-tag {
      display: inline-block;
      margin-top: 6px;
      padding: 3px 10px;
      font-size: 0.7rem;
      letter-spacing: 0.08em;
      text-transform: lowercase;
      border-radius: 999px;
      background: rgba(255, 253, 249, 0.92);
      color: #292524;
      border: 1px solid rgba(0, 0, 0, 0.12);
    }

    .corner-sticker {
      position: fixed;
      pointer-events: none;
      user-select: none;
      z-index: 5;
      font-size: 2.1rem;
      filter: drop-shadow(0 4px 10px rgba(0,0,0,0.16));
      animation: floatSlow 4.5s ease-in-out infinite;
    }
    .corner-tl { top: 12px; left: 14px; transform: rotate(-8deg); }
    .corner-tr { top: 12px; right: 14px; transform: rotate(8deg); font-size: 1.7rem; }
    .corner-bl { bottom: 86px; left: 14px; font-size: 1.5rem; }
    .corner-br { bottom: 86px; right: 14px; font-size: 2.1rem; }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px) rotate(-4deg); }
      50% { transform: translateY(-7px) rotate(4deg); }
    }
    @keyframes shakeJar {
      0%, 100% { transform: rotate(0deg) scale(1); }
      25% { transform: rotate(-8deg) scale(1.05); }
      50% { transform: rotate(8deg) scale(1.05); }
      75% { transform: rotate(-5deg) scale(1.02); }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes breatheOrb {
      0%, 100% { transform: scale(0.85); opacity: 0.72; }
      50% { transform: scale(1.22); opacity: 1; }
    }

    body.reduced-motion .corner-sticker,
    body.reduced-motion .orb,
    body.reduced-motion .jar-btn.shaking {
      animation: none !important;
    }

    .container { max-width: 720px; margin: 0 auto; padding: 20px 16px; position: relative; z-index: 10; }
    .card {
      background: var(--card);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: 26px;
      padding: 22px;
      box-shadow: 0 8px 28px rgba(0,0,0,0.06);
      margin-bottom: 18px;
    }
    .washi-tape {
      width: 110px; height: 22px; background: var(--accent); opacity: 0.35;
      margin: -32px auto 14px; border-radius: 4px; transform: rotate(-2deg);
    }
    .washi-tape.alt {
      width: 84px; height: 18px; transform: rotate(3.5deg);
      border-left: 3px dotted rgba(255,255,255,0.7); border-right: 3px dotted rgba(255,255,255,0.7);
    }
    .btn {
      border: none; border-radius: 16px; padding: 10px 16px; font-family: inherit;
      font-size: 0.85rem; font-weight: 600; cursor: pointer;
      transition: transform 0.15s ease, opacity 0.2s ease, filter 0.2s ease;
      background: var(--accent); color: #fff;
    }
    .btn:hover { filter: brightness(1.08); }
    .btn:active { transform: scale(0.96); }
    .btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .btn-ghost { background: rgba(255,255,255,0.92); color: #292524; border: 1px solid rgba(0,0,0,0.14); }
    .pill {
      border-radius: 999px; padding: 6px 13px; font-size: 0.78rem;
      border: 1px solid var(--border); background: rgba(255,255,255,0.82); color: #1c1917; cursor: pointer;
    }
    .pill.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    input, textarea, select {
      width: 100%; border-radius: 16px; border: 1px solid var(--border); padding: 12px 14px;
      font-family: inherit; font-size: 0.9rem; background: rgba(255,255,255,0.94); color: #1c1917; outline: none;
    }
    input:focus, textarea:focus, select:focus { box-shadow: 0 0 0 2px var(--accent); }

    .bottom-nav {
      position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%); z-index: 40;
      display: flex; gap: 4px; max-width: calc(100vw - 16px); overflow-x: auto;
      background: var(--card); backdrop-filter: blur(14px); border: 1px solid var(--border);
      padding: 6px; border-radius: 999px; box-shadow: 0 10px 30px rgba(0,0,0,0.14);
    }
    .nav-item {
      border: none; background: transparent; color: var(--text); padding: 8px 11px;
      border-radius: 999px; font-size: 0.76rem; font-weight: 600; cursor: pointer; white-space: nowrap;
    }
    .nav-item.active { background: var(--accent); color: #fff; }

    .jar-btn {
      width: 108px; height: 134px; margin: 12px auto; border-radius: 18px 18px 34px 34px;
      border: 2px solid var(--accent);
      background: linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.82));
      display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
      padding: 12px; cursor: pointer; position: relative;
    }
    .jar-btn.shaking { animation: shakeJar 0.5s ease; }
    .jar-lid { position: absolute; top: -11px; width: 62px; height: 11px; background: #92400e; border-radius: 6px 6px 2px 2px; }
    .star-slips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    .slip { width: 16px; height: 11px; border-radius: 3px; background: var(--accent); opacity: 0.78; }

    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.56); backdrop-filter: blur(4px);
      z-index: 60; display: flex; align-items: center; justify-content: center; padding: 16px;
    }
    .letter-stage { width: 100%; max-width: 400px; text-align: center; animation: slideUp 0.35s ease; }
    .character-holder { display: inline-flex; flex-direction: column; align-items: center; margin-bottom: -18px; position: relative; z-index: 2; }
    .char-avatar-badge {
      width: 88px; height: 88px; border-radius: 50%; background: #FFFDF7; border: 3px solid var(--accent);
      display: flex; align-items: center; justify-content: center; font-size: 2.6rem; object-fit: cover;
      box-shadow: 0 8px 20px rgba(0,0,0,0.22);
    }
    .char-hands { display: flex; justify-content: space-between; width: 150px; margin-top: -12px; font-size: 1.35rem; }
    .letter-paper {
      background: #FFFDF7; color: #292524; border-radius: 26px; padding: 28px 22px 22px;
      border: 1px solid rgba(146,64,14,0.22); box-shadow: 0 18px 40px rgba(0,0,0,0.25);
    }

    .chat-box { max-height: 360px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 6px 2px; margin-bottom: 12px; }
    .msg { max-width: 84%; padding: 11px 15px; border-radius: 20px; font-size: 0.9rem; line-height: 1.48; word-break: break-word; animation: slideUp 0.2s ease; }
    .msg.ai { align-self: flex-start; background: rgba(255,255,255,0.92); color: #1c1917; border-bottom-left-radius: 6px; border: 1px solid rgba(0,0,0,0.1); }
    .msg.user { align-self: flex-end; background: var(--accent); color: #fff; border-bottom-right-radius: 6px; }

    .journal-sheet { border-radius: 24px; padding: 22px; border: 1px solid rgba(0,0,0,0.14); transition: transform 0.6s ease, opacity 0.6s ease; transform-origin: bottom center; }
    .journal-sheet.folding { transform: scaleY(0.08) scaleX(0.75) translateY(40px) rotate(2deg); opacity: 0; }

    .receipt {
      background: #FFFDF9; color: #292524; font-family: 'Courier Prime', monospace;
      padding: 18px; border-radius: 8px; border-top: 3px dashed #a8a29e; border-bottom: 3px dashed #a8a29e;
      font-size: 0.82rem; line-height: 1.5; margin-top: 12px;
    }
    .orb { width: 88px; height: 88px; border-radius: 50%; background: var(--accent); margin: 14px auto; animation: breatheOrb 8s ease-in-out infinite; }
  `;
  document.head.appendChild(styleEl);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function safeJsonParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function safeSetStorage(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  // 2. THEMES: 12 ANIME + 4 HEROES (MARVEL/DC) + 5 AESTHETIC
  const THEMES = {
    gojo: {
      category: 'anime', name: 'Gojo Satoru', anime: 'Jujutsu Kaisen', title: 'Infinity Sky', avatar: '🕶️',
      gifCorner: 'https://giffiles.alphacoders.com/222/222571.gif',
      gifLetter: 'https://giffiles.alphacoders.com/222/222571.gif',
      stickers: ['✨', '🩵', '☁️', '🕶️'],
      bg: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)', card: 'rgba(255,255,255,0.88)',
      accent: '#0284C7', text: '#0F172A', vibe: 'light, direct, reassuring',
      greeting: (n) => 'Hey ' + n + ', how is your day going?',
      affirmations: [(n) => 'Take a breath, ' + n + '. You are way stronger than whatever is stressing you out today.'],
    },
    tanjiro: {
      category: 'anime', name: 'Tanjiro Kamado', anime: 'Demon Slayer', title: 'Hinokami Hearth', avatar: '🌊',
      gifCorner: 'https://giffiles.alphacoders.com/219/219337.gif',
      gifLetter: 'https://giffiles.alphacoders.com/219/219337.gif',
      stickers: ['🌊', '🔥', '🎋', '☀️'],
      bg: 'linear-gradient(135deg, #ECFDF5 0%, #FFFBEB 100%)', card: 'rgba(255,255,255,0.9)',
      accent: '#047857', text: '#064E3B', vibe: 'earnest, patient',
      greeting: (n) => 'Hey ' + n + '! Good to see you.',
      affirmations: [(n) => 'Even small steps forward matter so much, ' + n + '.'],
    },
    sukuna: { category: 'anime', name: 'Sukuna', title: 'Malevolent Shrine', avatar: '🔥', stickers: ['🏮', '🖤', '🩸', '🔥'], bg: 'linear-gradient(135deg, #0D090A 0%, #1F1013 100%)', card: 'rgba(28,17,20,0.9)', accent: '#DC2626', text: '#F5EFEF', vibe: 'calm, blunt, steady', greeting: (n) => 'Hey ' + n + '. What is on your mind?', affirmations: [(n) => 'Stop bowing your head to problems that have not even arrived yet, ' + n + '.'] },
    megumi: { category: 'anime', name: 'Megumi Fushiguro', title: 'Ten Shadows', avatar: '🐺', stickers: ['🌑', '🐺', '🌿', '💠'], bg: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', card: 'rgba(30,41,59,0.9)', accent: '#10B981', text: '#E2E8F0', vibe: 'low-key, practical', greeting: (n) => 'Hey ' + n + '. How are you holding up?', affirmations: [(n) => 'You do not have to carry everything alone today, ' + n + '.'] },
    toji: { category: 'anime', name: 'Toji Fushiguro', title: 'Obsidian & Slate', avatar: '🗡️', stickers: ['⛓️', '🖤', '🍃', '🗡️'], bg: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)', card: 'rgba(31,41,55,0.92)', accent: '#059669', text: '#F3F4F6', vibe: 'laid-back, straightforward', greeting: (n) => 'Hey ' + n + '. What is going on?', affirmations: [(n) => 'You do not owe anyone perfection today, ' + n + '.'] },
    geto: { category: 'anime', name: 'Suguru Geto', title: 'Twilight Temple', avatar: '🔮', stickers: ['🪷', '✨', '🌙', '🔮'], bg: 'linear-gradient(135deg, #0F1020 0%, #1E1B4B 100%)', card: 'rgba(30,27,75,0.9)', accent: '#8B5CF6', text: '#EDE9FE', vibe: 'reflective, unhurried', greeting: (n) => 'Hey ' + n + '. How has your week felt?', affirmations: [(n) => 'Be gentle with yourself, ' + n + '.'] },
    maomao: { category: 'anime', name: 'Maomao', title: 'Apothecary Herbal', avatar: '🍵', stickers: ['🌿', '📜', '🫖', '🍵'], bg: 'linear-gradient(135deg, #F7F3E8 0%, #ECFDF5 100%)', card: 'rgba(255,253,249,0.92)', accent: '#15803D', text: '#1C1917', vibe: 'observant, grounded', greeting: (n) => 'Hey ' + n + '. Have you had water or tea today?', affirmations: [(n) => 'Unclench your jaw and drink some water, ' + n + '.'] },
    jinshi: { category: 'anime', name: 'Jinshi', title: 'Moonlit Silk', avatar: '🌙', stickers: ['🌸', '✨', '🎐', '🌙'], bg: 'linear-gradient(135deg, #F5F3FF 0%, #FAF5FF 100%)', card: 'rgba(255,255,255,0.9)', accent: '#7C3AED', text: '#2E1065', vibe: 'attentive, warm', greeting: (n) => 'Hey ' + n + '. Have you been resting enough?', affirmations: [(n) => 'Let today be a softer day, ' + n + '.'] },
    gyokuyou: { category: 'anime', name: 'Lady Gyokuyou', title: 'Jade Pavilion', avatar: '🌺', stickers: ['🌺', '🫖', '✨', '🎀'], bg: 'linear-gradient(135deg, #FFF1F2 0%, #ECFDF5 100%)', card: 'rgba(255,255,255,0.9)', accent: '#E11D48', text: '#4C0519', vibe: 'warm, encouraging', greeting: (n) => 'Hey ' + n + '! How are you feeling?', affirmations: [(n) => 'Treat yourself with the kindness you give others, ' + n + '.'] },
    nezuko: { category: 'anime', name: 'Nezuko Kamado', title: 'Sakura Bamboo', avatar: '🌸', stickers: ['🌸', '🎀', '🎋', '🌷'], bg: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)', card: 'rgba(255,255,255,0.9)', accent: '#DB2777', text: '#500724', vibe: 'gentle, cozy', greeting: (n) => 'Hey ' + n + '! 🌸', affirmations: [(n) => 'Warmest hug today, ' + n + ' 🌸'] },
    naruto: { category: 'anime', name: 'Naruto Uzumaki', title: 'Sunset Ramen', avatar: '🍥', stickers: ['🍥', '🧡', '☀️', '🍃'], bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)', card: 'rgba(255,255,255,0.9)', accent: '#EA580C', text: '#431407', vibe: 'upbeat, loyal', greeting: (n) => 'Hey ' + n + '! What is up?', affirmations: [(n) => 'I believe in you, ' + n + '.'] },
    light: { category: 'anime', name: 'Light Yagami', title: 'Midnight Academia', avatar: '✒️', stickers: ['✒️', '🕯️', '📜', '🍎'], bg: 'linear-gradient(135deg, #0C0A09 0%, #292524 100%)', card: 'rgba(28,25,23,0.92)', accent: '#B91C1C', text: '#FEF3C7', vibe: 'clear, structured', greeting: (n) => 'Hey ' + n + '. Want to sort things out?', affirmations: [(n) => 'Take control of one small piece at a time, ' + n + '.'] },

    // HEROES (MARVEL & DC) WITH GIFS
    spiderman: {
      category: 'heroes', name: 'Spider-Man', universe: 'Marvel', title: 'Friendly Neighborhood', avatar: '🕷️',
      gifCorner: 'https://giffiles.alphacoders.com/127/12721.gif',
      gifLetter: 'https://giffiles.alphacoders.com/127/12721.gif',
      stickers: ['🕸️', '🏙️', '🔴', '🕷️'],
      bg: 'linear-gradient(135deg, #EFF6FF 0%, #FEF2F2 100%)', card: 'rgba(255,255,255,0.9)',
      accent: '#DC2626', text: '#1E293B', vibe: 'witty, resilient, grounded',
      greeting: (n) => 'Hey ' + n + '—even swinging through the rain, we keep moving.',
      affirmations: [(n) => 'You do not have to save the whole city tonight, ' + n + '. Just take a break.'],
    },
    wonderwoman: {
      category: 'heroes', name: 'Wonder Woman', universe: 'DC', title: 'Themyscira Dawn', avatar: '🛡️',
      gifCorner: 'https://giffiles.alphacoders.com/686/68638.gif',
      gifLetter: 'https://giffiles.alphacoders.com/686/68638.gif',
      stickers: ['✨', '🦅', '💛', '🛡️'],
      bg: 'linear-gradient(135deg, #FFFBEB 0%, #FEF2F2 100%)', card: 'rgba(255,255,255,0.9)',
      accent: '#D97706', text: '#451A03', vibe: 'compassionate, steady, courageous',
      greeting: (n) => 'Hey ' + n + '. Strength includes rest.',
      affirmations: [(n) => 'Your kindness is real strength, ' + n + '. Be gentle with yourself today.'],
    },
    ironman: {
      category: 'heroes', name: 'Iron Man', universe: 'Marvel', title: 'Arc Reactor Lab', avatar: '🤖',
      stickers: ['⚡', '🔴', '✨', '🤖'],
      bg: 'linear-gradient(135deg, #18181B 0%, #27272A 100%)', card: 'rgba(39,39,42,0.92)',
      accent: '#F59E0B', text: '#FAFAFA', vibe: 'sharp, pragmatic, dry',
      greeting: (n) => 'Hey ' + n + '. Diagnostics say you need a breather.',
      affirmations: [(n) => 'Even a Mark suit needs a recharge cycle, ' + n + '.'],
    },
    storm: {
      category: 'heroes', name: 'Storm', universe: 'Marvel', title: 'Sky Sanctuary', avatar: '⛈️',
      stickers: ['⚡', '☁️', '🤍', '⛈️'],
      bg: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)', card: 'rgba(30,41,59,0.92)',
      accent: '#38BDF8', text: '#F8FAFC', vibe: 'calm, regal, restorative',
      greeting: (n) => 'Hey ' + n + '. Every storm clears eventually.',
      affirmations: [(n) => 'Let the clouds pass without fighting them, ' + n + '.'],
    },

    // AESTHETIC
    midnight_cafe: { category: 'aesthetic', name: 'Midnight Café', title: 'Late-Night Barista', avatar: '☕', stickers: ['☕', '🕯️', '🌧️', '🥐'], bg: 'linear-gradient(135deg, #1C1917 0%, #292524 100%)', card: 'rgba(41,37,36,0.9)', accent: '#D97706', text: '#FAFAF9', vibe: 'calm, conversational', greeting: (n) => 'Hey ' + n + ', how is your night going?', affirmations: [(n) => 'Slow, quiet days still count as living, ' + n + '.'] },
    botanical: { category: 'aesthetic', name: 'Botanical Greenhouse', title: 'Gentle Gardener', avatar: '🪴', stickers: ['🪴', '🦋', '🌼', '🍃'], bg: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)', card: 'rgba(255,255,255,0.9)', accent: '#16A34A', text: '#14532D', vibe: 'grounded, patient', greeting: (n) => 'Hey ' + n + ', how is your energy?', affirmations: [(n) => 'Even slow growth is still growth, ' + n + '.'] },
    y2k_angel: { category: 'aesthetic', name: 'Y2K Cloudcore', title: 'Bestie Vibe', avatar: '🪽', stickers: ['🪽', '💿', '🫧', '⭐'], bg: 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%)', card: 'rgba(255,255,255,0.9)', accent: '#3B82F6', text: '#1E3A8A', vibe: 'casual, upbeat', greeting: (n) => 'hey ' + n + ', what is up?', affirmations: [(n) => 'protect your peace today, ' + n + ' 🪽'] },
    dark_academia: { category: 'aesthetic', name: 'Dark Academia', title: 'Archivist', avatar: '📜', stickers: ['📜', '🕰️', '🎻', '🕯️'], bg: 'linear-gradient(135deg, #2A0E12 0%, #1C1917 100%)', card: 'rgba(42,14,18,0.9)', accent: '#CA8A04', text: '#FEF3C7', vibe: 'thoughtful, clear', greeting: (n) => 'Hey ' + n + '. What are you working through?', affirmations: [(n) => 'One difficult page does not ruin the book, ' + n + '.'] },
    coastal_hour: { category: 'aesthetic', name: 'Coastal Breeze', title: 'Golden Hour', avatar: '🐚', stickers: ['🐚', '🌅', '🌊', '✨'], bg: 'linear-gradient(135deg, #FFFBEB 0%, #FFEDD5 100%)', card: 'rgba(255,255,255,0.9)', accent: '#EA580C', text: '#431407', vibe: 'breezy, low-pressure', greeting: (n) => 'Hey ' + n + ', how is your headspace?', affirmations: [(n) => 'Let thoughts roll out like waves, ' + n + '.'] },
  };

  const MOODS = [
    { label: '☁️ foggy', reset: 'drink cold water & rest eyes 2 mins' },
    { label: '🌊 overwhelmed', reset: '4 slow exhales—nothing needs solving now' },
    { label: '🪫 low-battery', reset: 'pick 1 tiny gentle task today' },
    { label: '🌷 soft & calm', reset: 'save a folded letter in journal' },
    { label: '✨ hopeful', reset: 'write an "open when..." note' },
    { label: '⚡ anxious', reset: 'try the 5-4-3-2-1 grounder in Learn' },
    { label: '🌙 lonely', reset: 'message one safe person or log a win' },
    { label: '🌧️ irritable', reset: 'unclench jaw, drop shoulders, step outside' },
    { label: '🍓 grateful', reset: 'put a win slip in the Wins Jar' },
    { label: '🫧 numb', reset: 'hold a warm mug or cold glass for 30s' },
  ];

  const FRUITS = ['🍎', '🍓', '🍑', '🍋', '🍒', '🥭'];

  const JOURNAL_FONTS = [
    { id: 'caveat', label: 'Handwritten', css: "font-family:'Caveat',cursive; font-size:1.35rem;" },
    { id: 'shadows', label: 'Diary Script', css: "font-family:'Shadows Into Light',cursive; font-size:1.15rem;" },
    { id: 'reenie', label: 'Pencil Note', css: "font-family:'Reenie Beanie',cursive; font-size:1.5rem;" },
    { id: 'instrument', label: 'Editorial', css: "font-family:'Instrument Serif',serif; font-size:1.25rem;" },
    { id: 'playfair', label: 'Classic Book', css: "font-family:'Playfair Display',serif; font-size:1rem;" },
    { id: 'courier', label: 'Typewriter', css: "font-family:'Courier Prime',monospace; font-size:0.95rem;" },
    { id: 'jakarta', label: 'Clean Sans', css: "font-family:'Plus Jakarta Sans',sans-serif; font-size:0.95rem;" },
  ];

  const PAPER_COLORS = [
    { id: 'parchment', name: 'Parchment', bg: '#FAF6EE', text: '#292524', swatch: '#EFE6D5' },
    { id: 'rose', name: 'Blush Rose', bg: '#FDF2F8', text: '#4C0519', swatch: '#FBCFE8' },
    { id: 'sage', name: 'Matcha Sage', bg: '#ECFDF5', text: '#064E3B', swatch: '#A7F3D0' },
    { id: 'cloud', name: 'Cloud Blue', bg: '#EFF6FF', text: '#1E3A8A', swatch: '#BFDBFE' },
    { id: 'butter', name: 'Buttercream', bg: '#FEFCE8', text: '#422006', swatch: '#FEF08A' },
    { id: 'lavender', name: 'Lavender', bg: '#F5F3FF', text: '#2E1065', swatch: '#DDD6FE' },
    { id: 'peach', name: 'Warm Clay', bg: '#FFF7ED', text: '#431407', swatch: '#FED7AA' },
    { id: 'midnight', name: 'Midnight Ink', bg: '#18181B', text: '#F4F4F5', swatch: '#27272A' },
  ];

  const LEARN_GUIDES = [
    { id: 'panic', title: 'calming a panic attack', tag: 'grounding • 2 min', summary: 'Adrenaline spikes pass.', steps: ['Drop shoulders & unclench jaw.', '5-4-3-2-1 senses.', 'Inhale 4s, exhale 6s.'] },
    { id: 'selfharm', title: 'riding out self-harm urges', tag: 'urge care', summary: 'Urges are temporary waves.', steps: ['Hold ice or splash cold water.', 'Draw with washable marker.', 'Call 1199 or +254 722 178 177.'] },
    { id: 'dysmorphia', title: 'softening body dysmorphia loops', tag: 'body neutrality', summary: 'Step back from mirrors.', steps: ['Take a mirror break.', 'Note one neutral thing your body did.'] },
    { id: 'fog', title: 'clearing foggy brain', tag: 'reset', summary: 'Fog often signals overload.', steps: ['Drink water & rest eyes.', 'Pick ONE 5-minute step.'] },
    { id: 'insomnia', title: 'unwinding from insomnia', tag: 'night rest', summary: 'Aim for quiet rest.', steps: ['Turn phone face down.', 'Brain-dump on paper.'] },
  ];

  const SENSE_PROMPTS = [
    '5 things you can see around you',
    '4 things you can physically touch',
    '3 sounds you can hear right now',
    '2 things you can smell (or imagine)',
    '1 slow, steady breath in and out',
  ];

  // GUEST MODE: reset on every fresh app load/reload
  const wasGuest = localStorage.getItem('auracare_guest_session') === '1';
  if (wasGuest) {
    ['auracare_profile', 'auracare_theme', 'auracare_journal', 'auracare_leaves', 'auracare_pin', 'auracare_gemini_key', 'auracare_trusted_contact', 'auracare_reduced_motion', 'auracare_wins', 'auracare_fruit', 'auracare_guest_session']
      .forEach((k) => { try { localStorage.removeItem(k); } catch {} });
  }

  const savedPin = localStorage.getItem('auracare_pin') || '';
  const state = {
    profile: safeJsonParse('auracare_profile', null),
    isGuest: false,
    themeId: localStorage.getItem('auracare_theme') || 'gojo',
    themeTab: 'anime',
    activeTab: 'home',
    chatHistory: [],
    chatLoading: false,
    journalEntries: safeJsonParse('auracare_journal', []),
    openedJournalEntry: null,
    journalPin: savedPin,
    journalUnlocked: !savedPin,
    selectedFont: JOURNAL_FONTS[0],
    selectedPaper: PAPER_COLORS[0],
    plantLeaves: Number(localStorage.getItem('auracare_leaves') || '1') || 1,
    wins: safeJsonParse('auracare_wins', []),
    treeFruit: localStorage.getItem('auracare_fruit') || '🍓',
    lastReceipt: null,
    dailyLetter: null,
    letterOpen: false,
    apiKey: localStorage.getItem('auracare_gemini_key') || '',
    trustedContact: localStorage.getItem('auracare_trusted_contact') || '',
    reducedMotion: localStorage.getItem('auracare_reduced_motion') === '1',
    soundPlaying: null,
    senseStep: 0,
  };

  let audioCtx = null;
  let noiseNode = null;

  function saveState() {
    if (!state.profile) return;
    if (state.isGuest) {
      safeSetStorage('auracare_guest_session', '1');
      return;
    }
    safeSetStorage('auracare_profile', JSON.stringify(state.profile));
    safeSetStorage('auracare_theme', state.themeId);
    safeSetStorage('auracare_journal', JSON.stringify(state.journalEntries));
    safeSetStorage('auracare_leaves', String(state.plantLeaves));
    safeSetStorage('auracare_wins', JSON.stringify(state.wins));
    safeSetStorage('auracare_fruit', state.treeFruit);
    safeSetStorage('auracare_pin', state.journalPin);
    safeSetStorage('auracare_gemini_key', state.apiKey);
    safeSetStorage('auracare_trusted_contact', state.trustedContact);
    safeSetStorage('auracare_reduced_motion', state.reducedMotion ? '1' : '0');
  }

  function applyThemeStyles(themeId) {
    const t = THEMES[themeId] || THEMES.gojo;
    document.body.classList.toggle('reduced-motion', state.reducedMotion);
    document.body.style.background = t.bg;
    document.documentElement.style.setProperty('--bg', t.bg);
    document.documentElement.style.setProperty('--card', t.card);
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--text', t.text);
  }

  function renderCornerMedia(theme, posClass) {
    const fallback = '<div class="corner-sticker ' + posClass + '">' + theme.stickers[posClass === 'corner-tl' ? 0 : posClass === 'corner-tr' ? 1 : 3] + '</div>';
    if (!theme.gifCorner) return fallback;
    return '<img src="' + escapeHtml(theme.gifCorner) + '" alt="' + escapeHtml(theme.name) + '" class="corner-sticker ' + posClass + '" style="width:78px;height:78px;object-fit:cover;border-radius:20px;" onerror="this.style.display=\'none\';this.insertAdjacentHTML(\'afterend\',\'' + theme.avatar + '\');" />';
  }

  function renderLetterAvatar(theme) {
    if (!theme.gifLetter) return '<div class="char-avatar-badge">' + theme.avatar + '</div>';
    return '<img src="' + escapeHtml(theme.gifLetter) + '" alt="' + escapeHtml(theme.name) + '" class="char-avatar-badge" onerror="this.replaceWith(Object.assign(document.createElement(\'div\'),{className:\'char-avatar-badge\',textContent:\'' + theme.avatar + '\'}));" />';
  }

  async function getCharacterReply(userMessage) {
    const t = THEMES[state.themeId] || THEMES.gojo;
    const name = state.profile?.name || 'there';
    const msg = userMessage.toLowerCase().trim();
    if (/(hurt myself|self harm|suicide|end it|don't want to live|kill myself)/.test(msg)) {
      return 'I am really glad you said something. Please contact Kenya Red Cross (1199), Befrienders Kenya (+254 722 178 177), or findahelpline.com.';
    }
    if (state.apiKey.trim()) {
      try {
        const res = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(state.apiKey.trim()),
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: 'Talk naturally like ChatGPT with a light ' + t.vibe + ' tone inspired by ' + t.name + '. No scripted catchphrases.' }] },
              contents: state.chatHistory.slice(-10).map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
              generationConfig: { temperature: 0.7 },
            }),
          }
        );
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) return reply.trim();
      } catch {}
    }
    if (/^(hi|hey|hello|yo|hiya|sup|morning|evening)\b/.test(msg)) return 'Hey ' + name + '—what is on your mind?';
    return 'Makes sense. What feels like the main friction point right now?';
  }

  async function triggerAiResponse(userText) {
    state.chatLoading = true; render();
    const reply = await getCharacterReply(userText);
    state.chatHistory.push({ role: 'ai', text: reply });
    state.chatLoading = false; render();
  }

  async function toggleAmbientSound(type) {
    if (noiseNode) { try { noiseNode.stop(); } catch {} noiseNode = null; }
    if (state.soundPlaying === type) { state.soundPlaying = null; render(); return; }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    const buffer = audioCtx.createBuffer(1, 2 * audioCtx.sampleRate, audioCtx.sampleRate);
    const out = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < out.length; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'rain') last = (last + 0.04 * w) / 1.04;
      else if (type === 'waves') last = (last + 0.02 * w * (0.6 + 0.4 * Math.sin(i / 9000))) / 1.02;
      else if (type === 'breeze') last = (last + 0.01 * w) / 1.01;
      else last = (last + 0.015 * w) / 1.015;
      out[i] = last * 0.26;
    }
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer; noiseNode.loop = true;
    noiseNode.connect(audioCtx.destination); noiseNode.start(0);
    state.soundPlaying = type; render();
  }

  function renderWelcomeGate() {
    applyThemeStyles('gojo');
    const genders = ['female', 'male', 'non-binary', 'prefer not to say'];
    document.body.innerHTML =
      '<div class="container" style="min-height:100vh;display:flex;align-items:center;justify-content:center;">' +
        '<div class="card stamp-card paper-dots" style="width:100%;max-width:440px;padding:32px 26px;">' +
          '<div class="washi-tape"></div>' +
          '<h1 id="typewriter-target" class="serif" style="font-style:italic;font-size:2.3rem;text-align:center;min-height:3.2rem;"></h1>' +
          '<form id="welcome-form" style="margin-top:18px;">' +
            '<label style="display:block;font-size:0.78rem;font-weight:600;margin-bottom:6px;">your name (required for saved profile)</label>' +
            '<input id="input-name" type="text" placeholder="type your name or nickname..." />' +
            '<div style="margin-top:16px;"><div id="gender-pills" style="display:flex;flex-wrap:wrap;gap:8px;">' + genders.map((g) => '<button type="button" class="pill" data-gender="' + g + '">' + g + '</button>').join('') + '</div></div>' +
            '<button id="enter-btn" type="submit" class="btn" disabled style="width:100%;margin-top:20px;padding:13px;">step inside auracare ✧</button>' +
            '<button id="guest-btn" type="button" class="btn btn-ghost" style="width:100%;margin-top:10px;padding:12px;">continue as guest (resets on every visit)</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    const greeting = 'hello, welcome to auracare ✦';
    const target = document.getElementById('typewriter-target');
    let idx = 0;
    const timer = setInterval(() => { target.textContent += greeting.charAt(idx++); if (idx >= greeting.length) clearInterval(timer); }, 55);

    let selectedGender = '';
    const nameInput = document.getElementById('input-name');
    const enterBtn = document.getElementById('enter-btn');
    nameInput.addEventListener('input', () => { enterBtn.disabled = nameInput.value.trim().length === 0; });
    document.querySelectorAll('#gender-pills .pill').forEach((btn) => btn.addEventListener('click', () => {
      selectedGender = selectedGender === btn.dataset.gender ? '' : btn.dataset.gender;
      document.querySelectorAll('#gender-pills .pill').forEach((p) => p.classList.toggle('active', p.dataset.gender === selectedGender));
    }));
    document.getElementById('welcome-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const trimmed = nameInput.value.trim();
      if (!trimmed) return;
      state.isGuest = false;
      state.profile = { name: trimmed, gender: selectedGender && selectedGender !== 'prefer not to say' ? selectedGender : undefined };
      state.chatHistory = [{ role: 'ai', text: THEMES[state.themeId].greeting(state.profile.name) }];
      saveState(); render();
    });
    document.getElementById('guest-btn').addEventListener('click', () => {
      state.isGuest = true;
      state.profile = { name: 'Guest' };
      state.chatHistory = [{ role: 'ai', text: THEMES[state.themeId].greeting('Guest') }];
      saveState(); render();
    });
  }

  function render() {
    if (!state.profile) { renderWelcomeGate(); return; }
    const t = THEMES[state.themeId] || THEMES.gojo;
    applyThemeStyles(state.themeId);
    const userName = state.profile.name;

    const toastHtml = state.dailyLetter && !state.letterOpen
      ? '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;"><div><p style="font-size:0.7rem;opacity:0.65;">daily jar delivery</p><p style="font-weight:600;">an affirmation from ' + escapeHtml(t.name) + '</p></div><button id="btn-open-letter" class="btn">open ✦</button></div>'
      : '';
    const modalHtml = state.dailyLetter && state.letterOpen
      ? '<div class="modal-backdrop" id="letter-backdrop"><div class="letter-stage"><div class="character-holder">' + renderLetterAvatar(t) + '<div class="char-hands"><span>🤏</span><span>🤏</span></div></div><div class="letter-paper"><p class="serif" style="font-style:italic;font-size:1.3rem;margin-bottom:18px;">“' + escapeHtml(state.dailyLetter) + '”</p><button id="btn-reply-letter" class="btn" style="width:100%;margin-bottom:8px;">talk with ' + escapeHtml(t.name) + ' →</button><div style="display:flex;gap:8px;"><button id="btn-save-letter" class="btn btn-ghost" style="flex:1;">keep in journal</button><button id="btn-close-letter" class="btn btn-ghost">close</button></div></div></div></div>'
      : '';

    document.body.innerHTML =
      renderCornerMedia(t, 'corner-tl') + renderCornerMedia(t, 'corner-tr') + renderCornerMedia(t, 'corner-br') +
      '<div class="container">' +
        '<header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;gap:10px;flex-wrap:wrap;">' +
          '<div><p style="font-size:0.72rem;letter-spacing:0.15em;text-transform:uppercase;opacity:0.7;">auracare • ' + escapeHtml(t.title) + '</p><h1 class="serif" style="font-size:1.85rem;font-style:italic;">welcome back, ' + escapeHtml(userName) + ' ✦</h1>' + (state.isGuest ? '<span class="polaroid-tag">guest mode • resets on reload</span>' : '') + '</div>' +
          '<button id="open-themes-top" class="pill active">' + t.avatar + ' ' + escapeHtml(t.name) + '</button>' +
        '</header>' + toastHtml + '<main id="tab-view" aria-live="polite"></main>' +
      '</div>' + modalHtml +
      '<nav class="bottom-nav">' +
        [['home', 'check-in'], ['jars', 'jars & tree'], ['chat', 'chat'], ['journal', 'journal'], ['learn', 'learn'], ['themes', 'themes']]
          .map(([tab, label]) => '<button class="nav-item ' + (state.activeTab === tab ? 'active' : '') + '" data-tab="' + tab + '">' + label + '</button>').join('') +
      '</nav>';

    document.querySelectorAll('.nav-item').forEach((b) => b.addEventListener('click', () => { state.activeTab = b.dataset.tab; render(); }));
    document.getElementById('open-themes-top')?.addEventListener('click', () => { state.activeTab = 'themes'; render(); });
    document.getElementById('btn-open-letter')?.addEventListener('click', () => { state.letterOpen = true; render(); });
    document.getElementById('btn-close-letter')?.addEventListener('click', () => { state.letterOpen = false; render(); });
    document.getElementById('btn-save-letter')?.addEventListener('click', () => {
      state.journalEntries.unshift({ id: String(Date.now()), title: 'letter from ' + t.name, content: state.dailyLetter, fontCss: JOURNAL_FONTS[3].css, paperBg: '#FFFDF7', paperText: '#292524', openWhen: '', date: new Date().toLocaleDateString() });
      saveState(); state.letterOpen = false; state.activeTab = 'journal'; render();
    });
    document.getElementById('btn-reply-letter')?.addEventListener('click', () => {
      const noteText = 'I just read your note: "' + state.dailyLetter + '"';
      state.chatHistory.push({ role: 'user', text: noteText });
      state.letterOpen = false; state.activeTab = 'chat'; triggerAiResponse(noteText);
    });

    const tabView = document.getElementById('tab-view');
    if (state.activeTab === 'home') renderHomeTab(tabView, t, userName);
    if (state.activeTab === 'jars') renderJarsTab(tabView, t, userName);
    if (state.activeTab === 'chat') renderChatTab(tabView, t, userName);
    if (state.activeTab === 'journal') renderJournalTab(tabView, userName);
    if (state.activeTab === 'learn') renderLearnTab(tabView);
    if (state.activeTab === 'themes') renderThemesTab(tabView);
  }

  function renderHomeTab(container, t, userName) {
    const receiptHtml = state.lastReceipt
      ? '<div class="receipt"><strong>AURACARE RECEIPT</strong> • ' + escapeHtml(userName.toUpperCase()) + '<br/>MOOD: ' + escapeHtml(state.lastReceipt.mood) + '<br/>RESET: ' + escapeHtml(state.lastReceipt.reset) + '</div>'
      : '';
    container.innerHTML =
      '<div class="card stamp-card"><div class="washi-tape alt"></div><h3 class="serif" style="font-size:1.35rem;font-style:italic;margin-bottom:8px;">mood receipt check-in (10 moods)</h3><div style="display:flex;flex-wrap:wrap;gap:8px;">' + MOODS.map((m) => '<button class="pill mood-btn" data-mood="' + escapeHtml(m.label) + '" data-reset="' + escapeHtml(m.reset) + '">' + escapeHtml(m.label) + '</button>').join('') + '</div>' + receiptHtml + '</div>' +
      '<div class="card"><h3 class="serif" style="font-size:1.3rem;font-style:italic;margin-bottom:8px;">cozy soundscape mixer</h3><div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        [['rain', '🌧️ soft rain'], ['brown', '🔥 warm hearth'], ['waves', '🌊 ocean waves'], ['breeze', '🍃 night breeze']]
          .map(([id, label]) => '<button class="pill sound-btn ' + (state.soundPlaying === id ? 'active' : '') + '" data-snd="' + id + '">' + label + '</button>').join('') +
      '</div></div>';

    document.querySelectorAll('.mood-btn').forEach((b) => b.addEventListener('click', () => { state.lastReceipt = { mood: b.dataset.mood, reset: b.dataset.reset }; state.plantLeaves += 1; saveState(); render(); }));
    document.querySelectorAll('.sound-btn').forEach((b) => b.addEventListener('click', () => toggleAmbientSound(b.dataset.snd)));
  }

  function renderJarsTab(container, t, userName) {
    const winCount = state.wins.length;
    const stageLabel = winCount === 0 ? 'seed' : winCount < 3 ? 'sprout' : winCount < 6 ? 'sapling' : 'full tree';
    const canopy = winCount === 0 ? '🌰' : winCount < 3 ? '🌱' : winCount < 6 ? '🌿' : '🌳 ' + state.treeFruit.repeat(Math.min(winCount, 6));

    container.innerHTML =
      '<div class="card paper-dots" style="text-align:center;"><div class="washi-tape"></div><h2 class="serif" style="font-size:1.5rem;font-style:italic;">affirmation jar</h2><button id="jar-trigger" class="jar-btn"><div class="jar-lid"></div><div class="star-slips"><span class="slip"></span><span class="slip"></span><span class="slip"></span></div></button><p style="font-size:0.8rem;opacity:0.75;">tap for a letter from ' + escapeHtml(t.name) + '</p></div>' +
      '<div class="card stamp-card"><h3 class="serif" style="font-size:1.45rem;font-style:italic;margin-bottom:6px;">daily wins jar & fruit tree</h3>' +
      '<div style="text-align:center;padding:12px;border-radius:20px;background:rgba(255,255,255,0.7);margin-bottom:12px;"><div style="font-size:2rem;">' + canopy + '</div><p style="font-size:0.8rem;opacity:0.75;">stage: <strong>' + stageLabel + '</strong> (' + winCount + ' wins)</p></div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' + FRUITS.map((f) => '<button class="pill fruit-btn ' + (state.treeFruit === f ? 'active' : '') + '" data-fruit="' + f + '">' + f + '</button>').join('') + '</div>' +
      '<form id="win-form" style="display:flex;gap:8px;"><input id="win-input" type="text" placeholder="write a win to grow your tree..." /><button class="btn" type="submit">plant win</button></form>' +
      '<ul style="margin-top:12px;padding-left:18px;font-size:0.85rem;">' + state.wins.map((w) => '<li>' + escapeHtml(w) + '</li>').join('') + '</ul></div>';

    document.getElementById('jar-trigger').addEventListener('click', (e) => {
      e.currentTarget.classList.add('shaking');
      setTimeout(() => {
        const pool = t.affirmations;
        state.dailyLetter = pool[Math.floor(Math.random() * pool.length)](userName);
        state.letterOpen = false; state.plantLeaves += 1; saveState(); render();
      }, 450);
    });
    document.querySelectorAll('.fruit-btn').forEach((b) => b.addEventListener('click', () => { state.treeFruit = b.dataset.fruit; saveState(); render(); }));
    document.getElementById('win-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('win-input');
      const v = input.value.trim();
      if (!v) return;
      state.wins.unshift(v); state.plantLeaves += 1; saveState(); render();
    });
  }

  function renderChatTab(container, t, userName) {
    if (state.chatHistory.length === 0) state.chatHistory.push({ role: 'ai', text: t.greeting(userName) });
    container.innerHTML = '<div class="card"><div class="chat-box" id="chat-box">' + state.chatHistory.map((m) => '<div class="msg ' + (m.role === 'user' ? 'user' : 'ai') + '">' + escapeHtml(m.text) + '</div>').join('') + (state.chatLoading ? '<div class="msg ai">thinking...</div>' : '') + '</div><form id="chat-form" style="display:flex;gap:8px;"><input id="chat-input" type="text" placeholder="say anything..." /><button class="btn" type="submit">send</button></form></div>';
    document.getElementById('chat-box').scrollTop = 99999;
    document.getElementById('chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      const text = input.value.trim();
      if (!text || state.chatLoading) return;
      state.chatHistory.push({ role: 'user', text });
      triggerAiResponse(text);
    });
  }

  function renderJournalTab(container, userName) {
    const fontPills = JOURNAL_FONTS.map((f) => '<button type="button" class="pill font-pill ' + (state.selectedFont.id === f.id ? 'active' : '') + '" data-font="' + f.id + '">' + f.label + '</button>').join('');
    const paperSwatches = PAPER_COLORS.map((p) => '<button type="button" class="paper-swatch" data-paper="' + p.id + '" style="width:26px;height:26px;border-radius:50%;background:' + p.swatch + ';border:1px solid rgba(0,0,0,0.2);cursor:pointer;"></button>').join('');
    const envelopes = state.journalEntries.map((entry, i) => '<button class="card" data-entry-idx="' + i + '" style="width:100%;text-align:left;background:' + entry.paperBg + ';color:' + entry.paperText + ';padding:14px 18px;cursor:pointer;"><strong>✉️ ' + escapeHtml(entry.title) + '</strong> (' + escapeHtml(entry.date) + ')</button>').join('');
    const openedModal = state.openedJournalEntry
      ? '<div class="modal-backdrop" id="journal-modal"><div class="card" style="width:100%;max-width:460px;background:' + state.openedJournalEntry.paperBg + ';color:' + state.openedJournalEntry.paperText + ';"><div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span>' + escapeHtml(state.openedJournalEntry.date) + '</span><button id="close-journal-modal" class="btn btn-ghost">fold back</button></div><p style="white-space:pre-wrap;' + state.openedJournalEntry.fontCss + '">' + escapeHtml(state.openedJournalEntry.content) + '</p></div></div>'
      : '';
    container.innerHTML =
      '<div class="card"><div style="display:flex;gap:8px;overflow-x:auto;margin-bottom:10px;">' + fontPills + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;">' + paperSwatches + '</div></div>' +
      '<div id="journal-sheet" class="journal-sheet card paper-dots" style="background:' + state.selectedPaper.bg + ';color:' + state.selectedPaper.text + ';"><p style="font-size:0.78rem;opacity:0.7;margin-bottom:8px;">dear ' + escapeHtml(userName) + ',</p><input id="journal-title" type="text" placeholder="title (optional)..." style="margin-bottom:8px;" /><textarea id="journal-body" rows="5" placeholder="write freely..." style="' + state.selectedFont.css + '"></textarea><button id="fold-save-btn" class="btn" style="margin-top:10px;">fold & keep letter ✉️</button></div>' +
      envelopes + openedModal;

    document.querySelectorAll('.font-pill').forEach((b) => b.addEventListener('click', () => { state.selectedFont = JOURNAL_FONTS.find((f) => f.id === b.dataset.font) || JOURNAL_FONTS[0]; render(); }));
    document.querySelectorAll('.paper-swatch').forEach((b) => b.addEventListener('click', () => { state.selectedPaper = PAPER_COLORS.find((p) => p.id === b.dataset.paper) || PAPER_COLORS[0]; render(); }));
    document.getElementById('fold-save-btn').addEventListener('click', () => {
      const body = document.getElementById('journal-body').value.trim();
      if (!body) return;
      document.getElementById('journal-sheet').classList.add('folding');
      setTimeout(() => {
        state.journalEntries.unshift({ id: String(Date.now()), title: document.getElementById('journal-title').value.trim() || 'note ' + new Date().toLocaleDateString(), content: body, fontCss: state.selectedFont.css, paperBg: state.selectedPaper.bg, paperText: state.selectedPaper.text, date: new Date().toLocaleDateString() });
        saveState(); render();
      }, 550);
    });
    document.querySelectorAll('[data-entry-idx]').forEach((el) => el.addEventListener('click', () => { state.openedJournalEntry = state.journalEntries[Number(el.dataset.entryIdx)]; render(); }));
    document.getElementById('close-journal-modal')?.addEventListener('click', () => { state.openedJournalEntry = null; render(); });
  }

  function renderLearnTab(container) {
    container.innerHTML =
      '<div class="card" style="border-left:4px solid var(--accent);"><strong>helplines:</strong> Kenya Red Cross <strong>1199</strong> • Befrienders Kenya <strong>+254 722 178 177</strong> • <a href="https://findahelpline.com/" target="_blank" rel="noopener">findahelpline.com</a></div>' +
      '<div class="card" style="text-align:center;"><strong>5-4-3-2-1</strong><p style="margin:8px 0;">' + escapeHtml(SENSE_PROMPTS[state.senseStep]) + '</p><button id="next-sense-btn" class="pill active">next</button><div class="orb"></div></div>' +
      LEARN_GUIDES.map((g) => '<div class="card"><h3 class="serif" style="font-size:1.4rem;font-style:italic;">' + escapeHtml(g.title) + '</h3><p style="font-size:0.85rem;margin:6px 0;">' + escapeHtml(g.summary) + '</p><ul style="padding-left:18px;font-size:0.84rem;">' + g.steps.map((s) => '<li>' + escapeHtml(s) + '</li>').join('') + '</ul></div>').join('');
    document.getElementById('next-sense-btn').addEventListener('click', () => { state.senseStep = (state.senseStep + 1) % SENSE_PROMPTS.length; render(); });
  }

  function renderThemesTab(container) {
    const entries = Object.entries(THEMES).filter(([, v]) => v.category === state.themeTab);
    container.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
        [['anime', 'anime (12)'], ['heroes', 'marvel & dc (4)'], ['aesthetic', 'aesthetic (5)']]
          .map(([tab, label]) => '<button class="pill ' + (state.themeTab === tab ? 'active' : '') + '" data-t-tab="' + tab + '">' + label + '</button>').join('') +
      '</div>' +
      entries.map(([id, v]) => '<button class="card" data-theme="' + id + '" style="width:100%;text-align:left;cursor:pointer;border:2px solid ' + (id === state.themeId ? 'var(--accent)' : 'var(--border)') + ';"><strong>' + v.avatar + ' ' + escapeHtml(v.name) + '</strong> • ' + escapeHtml(v.title) + '</button>').join('') +
      '<div class="card"><input id="gemini-key-input" type="password" placeholder="Gemini API key (optional)..." value="' + escapeHtml(state.apiKey) + '" style="margin-bottom:10px;" /><button id="save-settings-btn" class="btn">save</button></div>';

    document.querySelectorAll('[data-t-tab]').forEach((b) => b.addEventListener('click', () => { state.themeTab = b.dataset.tTab; render(); }));
    document.querySelectorAll('[data-theme]').forEach((b) => b.addEventListener('click', () => {
      state.themeId = b.dataset.theme;
      state.chatHistory = [{ role: 'ai', text: THEMES[state.themeId].greeting(state.profile.name) }];
      saveState(); render();
    }));
    document.getElementById('save-settings-btn').addEventListener('click', () => {
      state.apiKey = document.getElementById('gemini-key-input').value.trim();
      saveState(); render();
    });
  }

  render();
})();
