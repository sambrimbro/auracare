/* ============================================================================
   AURACARE — Complete Vanilla JS Mental Wellness Sanctuary (Fixed)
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
      padding-bottom: 104px;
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
      margin-top: 8px;
      padding: 3px 10px;
      font-size: 0.7rem;
      letter-spacing: 0.08em;
      text-transform: lowercase;
      border-radius: 999px;
      background: rgba(255, 253, 249, 0.9);
      color: #292524;
      border: 1px solid rgba(0, 0, 0, 0.12);
    }

    .corner-sticker {
      position: fixed;
      pointer-events: none;
      user-select: none;
      z-index: 5;
      font-size: 2.1rem;
      filter: drop-shadow(0 4px 10px rgba(0,0,0,0.14));
      animation: floatSlow 4.5s ease-in-out infinite;
    }
    .corner-tl { top: 12px; left: 14px; transform: rotate(-8deg); }
    .corner-tr { top: 12px; right: 14px; transform: rotate(8deg); font-size: 1.7rem; }
    .corner-bl { bottom: 84px; left: 14px; font-size: 1.5rem; }
    .corner-br { bottom: 84px; right: 14px; font-size: 2.1rem; }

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

    .container {
      max-width: 720px;
      margin: 0 auto;
      padding: 20px 16px;
      position: relative;
      z-index: 10;
    }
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
      width: 110px;
      height: 22px;
      background: var(--accent);
      opacity: 0.35;
      margin: -32px auto 14px;
      border-radius: 4px;
      transform: rotate(-2deg);
    }
    .washi-tape.alt {
      width: 84px;
      height: 18px;
      transform: rotate(3.5deg);
      border-left: 3px dotted rgba(255,255,255,0.7);
      border-right: 3px dotted rgba(255,255,255,0.7);
    }
    .btn {
      border: none;
      border-radius: 16px;
      padding: 10px 16px;
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s ease, opacity 0.2s ease, filter 0.2s ease;
      background: var(--accent);
      color: #fff;
    }
    .btn:hover { filter: brightness(1.08); }
    .btn:active { transform: scale(0.96); }
    .btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .btn-ghost {
      background: rgba(255,255,255,0.9);
      color: #292524;
      border: 1px solid rgba(0,0,0,0.14);
    }
    .pill {
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 0.78rem;
      border: 1px solid var(--border);
      background: rgba(255,255,255,0.78);
      color: #1c1917;
      cursor: pointer;
      transition: 0.2s;
    }
    .pill.active {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    input, textarea, select {
      width: 100%;
      border-radius: 16px;
      border: 1px solid var(--border);
      padding: 12px 14px;
      font-family: inherit;
      font-size: 0.9rem;
      background: rgba(255,255,255,0.92);
      color: #1c1917;
      outline: none;
    }
    input:focus, textarea:focus, select:focus {
      box-shadow: 0 0 0 2px var(--accent);
    }

    .bottom-nav {
      position: fixed;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      gap: 4px;
      max-width: calc(100vw - 20px);
      overflow-x: auto;
      background: var(--card);
      backdrop-filter: blur(14px);
      border: 1px solid var(--border);
      padding: 6px;
      border-radius: 999px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.14);
    }
    .nav-item {
      border: none;
      background: transparent;
      color: var(--text);
      padding: 8px 12px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .nav-item.active { background: var(--accent); color: #fff; }

    .jar-btn {
      width: 112px;
      height: 140px;
      margin: 12px auto;
      border-radius: 18px 18px 34px 34px;
      border: 2px solid var(--accent);
      background: linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.82));
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: 12px;
      cursor: pointer;
      position: relative;
    }
    .jar-btn.shaking { animation: shakeJar 0.5s ease; }
    .jar-lid {
      position: absolute;
      top: -11px;
      width: 64px;
      height: 11px;
      background: #92400e;
      border-radius: 6px 6px 2px 2px;
    }
    .star-slips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    .slip { width: 16px; height: 11px; border-radius: 3px; background: var(--accent); opacity: 0.78; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.56);
      backdrop-filter: blur(4px);
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .letter-stage { width: 100%; max-width: 400px; text-align: center; animation: slideUp 0.35s ease; }
    .character-holder { display: inline-flex; flex-direction: column; align-items: center; margin-bottom: -18px; position: relative; z-index: 2; }
    .char-avatar-badge {
      width: 84px; height: 84px; border-radius: 50%;
      background: #FFFDF7; border: 3px solid var(--accent);
      display: flex; align-items: center; justify-content: center;
      font-size: 2.6rem; object-fit: cover;
      box-shadow: 0 8px 20px rgba(0,0,0,0.22);
    }
    .char-hands { display: flex; justify-content: space-between; width: 150px; margin-top: -12px; font-size: 1.35rem; }
    .letter-paper {
      background: #FFFDF7; color: #292524;
      border-radius: 26px; padding: 28px 22px 22px;
      border: 1px solid rgba(146,64,14,0.22);
      box-shadow: 0 18px 40px rgba(0,0,0,0.25);
    }

    .chat-box { max-height: 360px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 6px 2px; margin-bottom: 12px; }
    .msg { max-width: 84%; padding: 11px 15px; border-radius: 20px; font-size: 0.9rem; line-height: 1.48; word-break: break-word; animation: slideUp 0.2s ease; }
    .msg.ai { align-self: flex-start; background: rgba(255,255,255,0.92); color: #1c1917; border-bottom-left-radius: 6px; border: 1px solid rgba(0,0,0,0.1); }
    .msg.user { align-self: flex-end; background: var(--accent); color: #fff; border-bottom-right-radius: 6px; }

    .journal-sheet { border-radius: 24px; padding: 22px; border: 1px solid rgba(0,0,0,0.14); transition: transform 0.6s ease, opacity 0.6s ease; transform-origin: bottom center; }
    .journal-sheet.folding { transform: scaleY(0.08) scaleX(0.75) translateY(40px) rotate(2deg); opacity: 0; }

    .receipt {
      background: #FFFDF9; color: #292524; font-family: 'Courier Prime', monospace;
      padding: 18px; border-radius: 8px;
      border-top: 3px dashed #a8a29e; border-bottom: 3px dashed #a8a29e;
      font-size: 0.82rem; line-height: 1.5; margin-top: 12px;
    }
    .orb { width: 88px; height: 88px; border-radius: 50%; background: var(--accent); margin: 14px auto; animation: breatheOrb 8s ease-in-out infinite; }
  `;
  document.head.appendChild(styleEl);

  // SAFE HELPERS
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
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota/private-mode errors
    }
  }

  // 2. THEME & CHARACTER REGISTRY (12 ANIME + 5 AESTHETIC + OPTIONAL GIF SLOTS)
  const THEMES = {
    gojo: { category: 'anime', name: 'Gojo Satoru', anime: 'Jujutsu Kaisen', title: 'Infinity Sky', avatar: '🕶️', gifCorner: '', gifLetter: '', stickers: ['✨', '🩵', '☁️', '🕶️'], bg: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)', card: 'rgba(255,255,255,0.88)', accent: '#0284C7', text: '#0F172A', vibe: 'light, direct, reassuring', greeting: (n) => 'Hey ' + n + ', how is your day going?', affirmations: [(n) => 'Take a breath, ' + n + '. You are way stronger than whatever is stressing you out today.'] },
    sukuna: { category: 'anime', name: 'Sukuna', anime: 'Jujutsu Kaisen', title: 'Malevolent Shrine', avatar: '🔥', gifCorner: '', gifLetter: '', stickers: ['🏮', '🖤', '🩸', '🔥'], bg: 'linear-gradient(135deg, #0D090A 0%, #1F1013 100%)', card: 'rgba(28, 17, 20, 0.9)', accent: '#DC2626', text: '#F5EFEF', vibe: 'calm, blunt, steady', greeting: (n) => 'Hey ' + n + '. What is on your mind?', affirmations: [(n) => 'Stop bowing your head to problems that have not even arrived yet, ' + n + '.'] },
    megumi: { category: 'anime', name: 'Megumi Fushiguro', anime: 'Jujutsu Kaisen', title: 'Ten Shadows', avatar: '🐺', gifCorner: '', gifLetter: '', stickers: ['🌑', '🐺', '🌿', '💠'], bg: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', card: 'rgba(30, 41, 59, 0.9)', accent: '#10B981', text: '#E2E8F0', vibe: 'low-key, practical, supportive', greeting: (n) => 'Hey ' + n + '. How are you holding up?', affirmations: [(n) => 'You do not have to carry everything alone today, ' + n + '.'] },
    toji: { category: 'anime', name: 'Toji Fushiguro', anime: 'Jujutsu Kaisen', title: 'Obsidian & Slate', avatar: '🗡️', gifCorner: '', gifLetter: '', stickers: ['⛓️', '🖤', '🍃', '🗡️'], bg: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)', card: 'rgba(31, 41, 55, 0.92)', accent: '#059669', text: '#F3F4F6', vibe: 'laid-back, straightforward', greeting: (n) => 'Hey ' + n + '. What is going on?', affirmations: [(n) => 'You do not owe anyone perfection today, ' + n + '.'] },
    geto: { category: 'anime', name: 'Suguru Geto', anime: 'Jujutsu Kaisen', title: 'Twilight Temple', avatar: '🔮', gifCorner: '', gifLetter: '', stickers: ['🪷', '✨', '🌙', '🔮'], bg: 'linear-gradient(135deg, #0F1020 0%, #1E1B4B 100%)', card: 'rgba(30, 27, 75, 0.9)', accent: '#8B5CF6', text: '#EDE9FE', vibe: 'reflective, unhurried', greeting: (n) => 'Hey ' + n + '. How has your week felt?', affirmations: [(n) => 'Be gentle with yourself, ' + n + '. Even calm waters ripple.'] },
    maomao: { category: 'anime', name: 'Maomao', anime: 'The Apothecary Diaries', title: 'Apothecary Herbal', avatar: '🍵', gifCorner: '', gifLetter: '', stickers: ['🌿', '📜', '🫖', '🍵'], bg: 'linear-gradient(135deg, #F7F3E8 0%, #ECFDF5 100%)', card: 'rgba(255, 253, 249, 0.92)', accent: '#15803D', text: '#1C1917', vibe: 'observant, grounded', greeting: (n) => 'Hey ' + n + '. Have you had water or tea today?', affirmations: [(n) => 'Unclench your jaw and drink some water, ' + n + '.'] },
    jinshi: { category: 'anime', name: 'Jinshi', anime: 'The Apothecary Diaries', title: 'Moonlit Silk', avatar: '🌙', gifCorner: '', gifLetter: '', stickers: ['🌸', '✨', '🎐', '🌙'], bg: 'linear-gradient(135deg, #F5F3FF 0%, #FAF5FF 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#7C3AED', text: '#2E1065', vibe: 'attentive, warm', greeting: (n) => 'Hey ' + n + '. Have you been resting enough?', affirmations: [(n) => 'Let today be a softer day, ' + n + '.'] },
    gyokuyou: { category: 'anime', name: 'Lady Gyokuyou', anime: 'The Apothecary Diaries', title: 'Jade Pavilion', avatar: '🌺', gifCorner: '', gifLetter: '', stickers: ['🌺', '🫖', '✨', '🎀'], bg: 'linear-gradient(135deg, #FFF1F2 0%, #ECFDF5 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#E11D48', text: '#4C0519', vibe: 'warm, encouraging', greeting: (n) => 'Hey ' + n + '! How are you feeling?', affirmations: [(n) => 'Treat yourself with the kindness you give others, ' + n + '.'] },
    tanjiro: { category: 'anime', name: 'Tanjiro Kamado', anime: 'Demon Slayer', title: 'Hinokami Hearth', avatar: '🌊', gifCorner: '', gifLetter: '', stickers: ['🌊', '🔥', '🎋', '☀️'], bg: 'linear-gradient(135deg, #ECFDF5 0%, #FFFBEB 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#047857', text: '#064E3B', vibe: 'earnest, patient', greeting: (n) => 'Hey ' + n + '! Good to see you.', affirmations: [(n) => 'Even small steps forward matter so much, ' + n + '.'] },
    nezuko: { category: 'anime', name: 'Nezuko Kamado', anime: 'Demon Slayer', title: 'Sakura Bamboo', avatar: '🌸', gifCorner: '', gifLetter: '', stickers: ['🌸', '🎀', '🎋', '🌷'], bg: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#DB2777', text: '#500724', vibe: 'gentle, cozy', greeting: (n) => 'Hey ' + n + '! 🌸', affirmations: [(n) => 'Warmest hug today, ' + n + '. Rest when you need to 🌸'] },
    naruto: { category: 'anime', name: 'Naruto Uzumaki', anime: 'Naruto', title: 'Sunset Ramen', avatar: '🍥', gifCorner: '', gifLetter: '', stickers: ['🍥', '🧡', '☀️', '🍃'], bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#EA580C', text: '#431407', vibe: 'upbeat, loyal', greeting: (n) => 'Hey ' + n + '! What is up?', affirmations: [(n) => 'I believe in you, ' + n + '. Take a break too.'] },
    light: { category: 'anime', name: 'Light Yagami', anime: 'Death Note', title: 'Midnight Academia', avatar: '✒️', gifCorner: '', gifLetter: '', stickers: ['✒️', '🕯️', '📜', '🍎'], bg: 'linear-gradient(135deg, #0C0A09 0%, #292524 100%)', card: 'rgba(28, 25, 23, 0.92)', accent: '#B91C1C', text: '#FEF3C7', vibe: 'clear, structured', greeting: (n) => 'Hey ' + n + '. Want to sort things out?', affirmations: [(n) => 'Take control of one small piece at a time, ' + n + '.'] },
    midnight_cafe: { category: 'aesthetic', name: 'Midnight Café', title: 'Late-Night Barista', avatar: '☕', stickers: ['☕', '🕯️', '🌧️', '🥐'], bg: 'linear-gradient(135deg, #1C1917 0%, #292524 100%)', card: 'rgba(41, 37, 36, 0.9)', accent: '#D97706', text: '#FAFAF9', vibe: 'calm, conversational', greeting: (n) => 'Hey ' + n + ', how is your night going?', affirmations: [(n) => 'Slow, quiet days still count as living, ' + n + '.'] },
    botanical: { category: 'aesthetic', name: 'Botanical Greenhouse', title: 'Gentle Gardener', avatar: '🪴', stickers: ['🪴', '🦋', '🌼', '🍃'], bg: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#16A34A', text: '#14532D', vibe: 'grounded, patient', greeting: (n) => 'Hey ' + n + ', how is your energy?', affirmations: [(n) => 'Even slow growth is still growth, ' + n + '.'] },
    y2k_angel: { category: 'aesthetic', name: 'Y2K Cloudcore', title: 'Bestie Vibe', avatar: '🪽', stickers: ['🪽', '💿', '🫧', '⭐'], bg: 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#3B82F6', text: '#1E3A8A', vibe: 'casual, upbeat', greeting: (n) => 'hey ' + n + ', what is up?', affirmations: [(n) => 'protect your peace today, ' + n + ' 🪽'] },
    dark_academia: { category: 'aesthetic', name: 'Dark Academia', title: 'Archivist', avatar: '📜', stickers: ['📜', '🕰️', '🎻', '🕯️'], bg: 'linear-gradient(135deg, #2A0E12 0%, #1C1917 100%)', card: 'rgba(42, 14, 18, 0.9)', accent: '#CA8A04', text: '#FEF3C7', vibe: 'thoughtful, clear', greeting: (n) => 'Hey ' + n + '. What are you working through?', affirmations: [(n) => 'One difficult page does not ruin the book, ' + n + '.'] },
    coastal_hour: { category: 'aesthetic', name: 'Coastal Breeze', title: 'Golden Hour', avatar: '🐚', stickers: ['🐚', '🌅', '🌊', '✨'], bg: 'linear-gradient(135deg, #FFFBEB 0%, #FFEDD5 100%)', card: 'rgba(255, 255, 255, 0.9)', accent: '#EA580C', text: '#431407', vibe: 'breezy, low-pressure', greeting: (n) => 'Hey ' + n + ', how is your headspace?', affirmations: [(n) => 'Let thoughts roll out like waves, ' + n + '.'] },
  };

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
    { id: 'panic', title: 'calming a panic attack', tag: 'grounding • 2 min', summary: 'Adrenaline spikes pass. Anchor in your senses.', steps: ['Drop shoulders & unclench jaw.', '5-4-3-2-1 senses.', 'Inhale 4s, exhale 6s.'] },
    { id: 'selfharm', title: 'riding out self-harm urges', tag: 'urge care • safe swaps', summary: 'Urges are temporary waves, not commands.', steps: ['Hold ice or splash cold water.', 'Draw with washable marker or tear paper.', 'Call 1199 or +254 722 178 177.'] },
    { id: 'dysmorphia', title: 'softening body dysmorphia loops', tag: 'body neutrality', summary: 'Step back from mirrors and zoom-ins.', steps: ['Take a mirror break.', 'Note one neutral thing your body did.', 'Mute comparison feeds.'] },
    { id: 'fog', title: 'clearing foggy brain', tag: 'reset • low energy', summary: 'Fog often signals overload—not failure.', steps: ['Drink water & rest eyes.', 'Pick ONE 5-minute step.', 'Choose "done gently."'] },
    { id: 'insomnia', title: 'unwinding from insomnia', tag: 'night rest', summary: 'Aim for quiet rest instead of clock-watching.', steps: ['Turn phone face down.', 'Brain-dump on paper.', 'Relax face, jaw, and hands.'] },
    { id: 'burnout', title: 'recovering from burnout', tag: 'permission to rest', summary: 'Lower stimulation and drop non-essentials.', steps: ['Say no to one optional task.', 'Dim lights & keep audio soft.'] },
  ];

  const SENSE_PROMPTS = [
    '5 things you can see around you',
    '4 things you can physically touch',
    '3 sounds you can hear right now',
    '2 things you can smell (or imagine)',
    '1 slow, steady breath in and out',
  ];

  // 3. STATE
  const savedPin = localStorage.getItem('auracare_pin') || '';
  const state = {
    profile: safeJsonParse('auracare_profile', null),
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
    if (state.profile) safeSetStorage('auracare_profile', JSON.stringify(state.profile));
    safeSetStorage('auracare_theme', state.themeId);
    safeSetStorage('auracare_journal', JSON.stringify(state.journalEntries));
    safeSetStorage('auracare_leaves', String(state.plantLeaves));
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
    const img = document.createElement('img');
    img.src = theme.gifCorner;
    img.alt = theme.name;
    img.className = 'corner-sticker ' + posClass;
    img.style.cssText = 'width:76px;height:76px;object-fit:cover;border-radius:20px;';
    return img.outerHTML;
  }

  function renderLetterAvatar(theme) {
    if (!theme.gifLetter) return '<div class="char-avatar-badge">' + theme.avatar + '</div>';
    return '<img src="' + escapeHtml(theme.gifLetter) + '" alt="' + escapeHtml(theme.name) + '" class="char-avatar-badge" />';
  }

  // 4. CHATGPT-LIKE CONVERSATIONAL ENGINE (NATURAL, UNSCRIPTED)
  async function getCharacterReply(userMessage) {
    const t = THEMES[state.themeId] || THEMES.gojo;
    const name = state.profile?.name || 'there';
    const msg = userMessage.toLowerCase().trim();

    if (/(hurt myself|self harm|suicide|end it|don't want to live|kill myself)/.test(msg)) {
      const contactLine = state.trustedContact ? ' Reach out to ' + state.trustedContact + ' too if you can.' : '';
      return 'I am really glad you said something. I am an AI, not a crisis line, so please contact Kenya Red Cross (1199), Befrienders Kenya (+254 722 178 177), or findahelpline.com right now.' + contactLine;
    }

    if (state.apiKey.trim()) {
      try {
        const systemPrompt =
          'Talk like a normal, thoughtful human (similar to ChatGPT), not a scripted roleplay bot. ' +
          'Keep a light ' + t.vibe + ' undertone inspired by ' + t.name + ', without catchphrases, theatrical stage directions, or repeating ' + name + ' in every reply. ' +
          'Match the user\'s length and tone. Be direct, helpful, and grounded. Never claim to be a therapist.';
        const res = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' +
            encodeURIComponent(state.apiKey.trim()),
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: state.chatHistory.slice(-10).map((m) => ({
                role: m.role === 'user' ? 'user' : 'model',
                parts: [{ text: m.text }],
              })),
              generationConfig: { temperature: 0.7 },
            }),
          }
        );
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) return reply.trim();
      } catch (err) {
        console.warn('Local fallback used:', err);
      }
    }

    // Natural offline fallback (mirrors context instead of canned lines)
    if (/^(hi|hey|hello|yo|hiya|sup|good morning|good evening|morning|evening)\b/.test(msg)) {
      return 'Hey ' + name + '—what is on your mind today?';
    }
    if (/(panic|anxious|anxiety|overwhelmed|racing)/.test(msg)) {
      return 'When everything piles up at once, it helps to narrow it to one thing. Is it a specific situation right now, or just physical tension?';
    }
    if (/(tired|exhausted|sleep|insomnia|burnout|drained)/.test(msg)) {
      return 'Sounds like you have been running on empty. Do you have something you still have to finish tonight, or can you actually log off?';
    }
    if (msg.endsWith('?')) {
      return 'Good question. From a practical angle, I would start with the simplest version of it first—what are you aiming for?';
    }
    return 'Makes sense. If you had to boil that down to the main friction point right now, what would it be?';
  }

  async function triggerAiResponse(userText) {
    state.chatLoading = true;
    render();
    const reply = await getCharacterReply(userText);
    state.chatHistory.push({ role: 'ai', text: reply });
    state.chatLoading = false;
    render();
  }

  // 5. AUDIO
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
      last = type === 'rain' ? (last + 0.04 * w) / 1.04 : (last + 0.015 * w) / 1.015;
      out[i] = last * (type === 'rain' ? 0.18 : 0.35);
    }
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;
    noiseNode.loop = true;
    noiseNode.connect(audioCtx.destination);
    noiseNode.start(0);
    state.soundPlaying = type;
    render();
  }

  // 6. WELCOME GATE
  function renderWelcomeGate() {
    applyThemeStyles('gojo');
    const genders = ['female', 'male', 'non-binary', 'prefer not to say'];
    document.body.innerHTML =
      '<div class="corner-sticker corner-tl">₊✩‧₊˚౨ৎ˚₊✩‧₊</div>' +
      '<div class="corner-sticker corner-br">𓂃˖˳·˖ ⋆🌷͙⋆ ִֶָ˖·˳˖𓂃</div>' +
      '<div class="container" style="min-height:100vh;display:flex;align-items:center;justify-content:center;">' +
        '<div class="card stamp-card paper-dots" style="width:100%;max-width:440px;padding:32px 26px;">' +
          '<div class="washi-tape"></div>' +
          '<p style="text-align:center;font-size:0.7rem;letter-spacing:0.2em;opacity:0.6;text-transform:uppercase;margin-bottom:10px;">pocket mental wellness sanctuary</p>' +
          '<h1 id="typewriter-target" class="serif" style="font-style:italic;font-size:2.3rem;text-align:center;min-height:3.2rem;"></h1>' +
          '<form id="welcome-form" style="opacity:0;transform:translateY(10px);transition:all 0.65s ease;margin-top:18px;">' +
            '<label style="display:block;font-size:0.78rem;font-weight:600;margin-bottom:6px;">your name <span style="color:#e11d48;">*</span></label>' +
            '<input id="input-name" type="text" placeholder="type your name or nickname..." required />' +
            '<div style="margin-top:18px;"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><label style="font-size:0.78rem;font-weight:600;">gender</label><span style="font-size:0.75rem;font-style:italic;opacity:0.6;">optional</span></div><div id="gender-pills" style="display:flex;flex-wrap:wrap;gap:8px;">' + genders.map((g) => '<button type="button" class="pill" data-gender="' + g + '">' + g + '</button>').join('') + '</div></div>' +
            '<button id="enter-btn" type="submit" class="btn" disabled style="width:100%;margin-top:24px;padding:14px;">step inside auracare ✧</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    const greeting = 'hello, welcome to auracare ✦';
    const target = document.getElementById('typewriter-target');
    const form = document.getElementById('welcome-form');
    let idx = 0;
    const timer = setInterval(() => {
      target.textContent += greeting.charAt(idx++);
      if (idx >= greeting.length) {
        clearInterval(timer);
        setTimeout(() => { form.style.opacity = '1'; form.style.transform = 'translateY(0)'; }, 250);
      }
    }, 62);

    let selectedGender = '';
    const nameInput = document.getElementById('input-name');
    const enterBtn = document.getElementById('enter-btn');
    nameInput.addEventListener('input', () => { enterBtn.disabled = nameInput.value.trim().length === 0; });
    document.querySelectorAll('#gender-pills .pill').forEach((btn) => btn.addEventListener('click', () => {
      selectedGender = selectedGender === btn.dataset.gender ? '' : btn.dataset.gender;
      document.querySelectorAll('#gender-pills .pill').forEach((p) => p.classList.toggle('active', p.dataset.gender === selectedGender));
    }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const trimmed = nameInput.value.trim();
      if (!trimmed) return;
      state.profile = { name: trimmed, gender: selectedGender && selectedGender !== 'prefer not to say' ? selectedGender : undefined };
      state.chatHistory = [{ role: 'ai', text: THEMES[state.themeId].greeting(state.profile.name) }];
      saveState();
      render();
    });
  }

  // 7. MAIN RENDER
  function render() {
    if (!state.profile) { renderWelcomeGate(); return; }
    const t = THEMES[state.themeId] || THEMES.gojo;
    applyThemeStyles(state.themeId);
    const userName = state.profile.name;
    const leavesVisual = '🌱'.repeat(Math.min(state.plantLeaves, 5)) + (state.plantLeaves > 5 ? '🌸' : '');

    const toastHtml = state.dailyLetter && !state.letterOpen
      ? '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;"><div style="display:flex;align-items:center;gap:10px;"><span style="font-size:1.6rem;">💌</span><div><p style="font-size:0.7rem;text-transform:uppercase;opacity:0.65;">daily jar delivery</p><p style="font-size:0.9rem;font-weight:600;">an affirmation from ' + escapeHtml(t.name) + '</p></div></div><button id="btn-open-letter" class="btn">open ✦</button></div>'
      : '';

    const modalHtml = state.dailyLetter && state.letterOpen
      ? '<div class="modal-backdrop" id="letter-backdrop"><div class="letter-stage"><div class="character-holder">' + renderLetterAvatar(t) + '<div class="char-hands"><span>🤏</span><span>🤏</span></div></div><div class="letter-paper"><p style="font-size:0.7rem;letter-spacing:0.16em;text-transform:uppercase;opacity:0.6;margin-bottom:8px;">letter held by ' + escapeHtml(t.name) + '</p><p class="serif" style="font-style:italic;font-size:1.3rem;line-height:1.45;margin-bottom:20px;">“' + escapeHtml(state.dailyLetter) + '”</p><div style="display:flex;flex-direction:column;gap:8px;"><button id="btn-reply-letter" class="btn">talk with ' + escapeHtml(t.name) + ' about this →</button><div style="display:flex;gap:8px;"><button id="btn-save-letter" class="btn btn-ghost" style="flex:1;">keep in journal</button><button id="btn-close-letter" class="btn btn-ghost">close</button></div></div></div></div></div>'
      : '';

    document.body.innerHTML =
      renderCornerMedia(t, 'corner-tl') +
      renderCornerMedia(t, 'corner-tr') +
      '<div class="corner-sticker corner-bl">' + leavesVisual + '</div>' +
      renderCornerMedia(t, 'corner-br') +
      '<div class="container">' +
        '<header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;gap:10px;flex-wrap:wrap;">' +
          '<div><p style="font-size:0.72rem;letter-spacing:0.15em;text-transform:uppercase;opacity:0.7;">auracare • ' + escapeHtml(t.title) + '</p><h1 class="serif" style="font-size:1.85rem;font-style:italic;">welcome back, ' + escapeHtml(userName) + ' ✦</h1><span class="polaroid-tag">not a 24/7 crisis service</span></div>' +
          '<button id="open-themes-top" class="pill active" style="display:flex;align-items:center;gap:6px;padding:8px 14px;"><span>' + t.avatar + '</span><span>' + escapeHtml(t.name) + '</span></button>' +
        '</header>' +
        toastHtml +
        '<main id="tab-view" aria-live="polite"></main>' +
      '</div>' +
      modalHtml +
      '<nav class="bottom-nav">' +
        ['home', 'chat', 'journal', 'learn', 'themes'].map((tab) => {
          const labels = { home: 'jar & check-in', chat: 'chat (' + t.avatar + ')', journal: 'journal', learn: 'learn', themes: 'themes' };
          return '<button class="nav-item ' + (state.activeTab === tab ? 'active' : '') + '" data-tab="' + tab + '">' + labels[tab] + '</button>';
        }).join('') +
      '</nav>';

    document.querySelectorAll('.nav-item').forEach((btn) => btn.addEventListener('click', () => { state.activeTab = btn.dataset.tab; render(); }));
    document.getElementById('open-themes-top')?.addEventListener('click', () => { state.activeTab = 'themes'; render(); });
    document.getElementById('btn-open-letter')?.addEventListener('click', () => { state.letterOpen = true; render(); });
    document.getElementById('btn-close-letter')?.addEventListener('click', () => { state.letterOpen = false; render(); });
    document.getElementById('letter-backdrop')?.addEventListener('click', (e) => { if (e.target.id === 'letter-backdrop') { state.letterOpen = false; render(); } });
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
    if (state.activeTab === 'chat') renderChatTab(tabView, t, userName);
    if (state.activeTab === 'journal') renderJournalTab(tabView, userName);
    if (state.activeTab === 'learn') renderLearnTab(tabView);
    if (state.activeTab === 'themes') renderThemesTab(tabView);
  }

  // 8. TABS
  function renderHomeTab(container, t, userName) {
    const moods = [
      { label: '☁️ foggy', reset: 'drink cold water & rest eyes 2 mins' },
      { label: '🌊 overwhelmed', reset: '4 slow exhales—nothing needs solving now' },
      { label: '🪫 low-battery', reset: 'pick 1 tiny gentle task today' },
      { label: '🌷 soft & calm', reset: 'save a folded letter in journal' },
      { label: '✨ hopeful', reset: 'write an "open when..." note' },
    ];
    const receiptHtml = state.lastReceipt
      ? '<div class="receipt"><div style="text-align:center;border-bottom:1px dashed #a8a29e;padding-bottom:6px;margin-bottom:8px;"><strong>AURACARE RECEIPT</strong><br/>' + escapeHtml(new Date().toLocaleDateString()) + ' • ' + escapeHtml(userName.toUpperCase()) + '</div><p>MOOD: ' + escapeHtml(state.lastReceipt.mood) + '</p><p>RESET: ' + escapeHtml(state.lastReceipt.reset) + '</p></div>'
      : '';

    container.innerHTML =
      '<div class="card paper-dots" style="text-align:center;"><div class="washi-tape"></div><h2 class="serif" style="font-size:1.5rem;font-style:italic;">daily affirmation jar</h2><p style="font-size:0.8rem;opacity:0.75;margin-bottom:6px;">tap to pull a letter from ' + escapeHtml(t.name) + '</p><button id="jar-trigger" class="jar-btn"><div class="jar-lid"></div><div class="star-slips"><span class="slip"></span><span class="slip"></span><span class="slip"></span><span class="slip"></span><span class="slip"></span></div></button><p style="font-size:0.75rem;opacity:0.7;">corner plant: ' + state.plantLeaves + ' leaves 🌱</p></div>' +
      '<div class="card stamp-card"><div class="washi-tape alt"></div><h3 class="serif" style="font-size:1.35rem;font-style:italic;margin-bottom:4px;">mood receipt check-in</h3><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">' + moods.map((m) => '<button class="pill mood-btn" data-mood="' + escapeHtml(m.label) + '" data-reset="' + escapeHtml(m.reset) + '">' + escapeHtml(m.label) + '</button>').join('') + '</div>' + receiptHtml + '</div>' +
      '<div class="card"><h3 class="serif" style="font-size:1.3rem;font-style:italic;margin-bottom:8px;">cozy soundscape mixer</h3><div style="display:flex;gap:8px;flex-wrap:wrap;"><button id="snd-rain" class="pill ' + (state.soundPlaying === 'rain' ? 'active' : '') + '">🌧️ soft rain</button><button id="snd-brown" class="pill ' + (state.soundPlaying === 'brown' ? 'active' : '') + '">🔥 warm hearth</button></div></div>';

    document.getElementById('jar-trigger').addEventListener('click', (e) => {
      e.currentTarget.classList.add('shaking');
      setTimeout(() => {
        const pool = t.affirmations;
        state.dailyLetter = pool[Math.floor(Math.random() * pool.length)](userName);
        state.letterOpen = false; state.plantLeaves += 1; saveState(); render();
      }, 450);
    });
    document.querySelectorAll('.mood-btn').forEach((btn) => btn.addEventListener('click', () => {
      state.lastReceipt = { mood: btn.dataset.mood, reset: btn.dataset.reset };
      state.plantLeaves += 1; saveState(); render();
    }));
    document.getElementById('snd-rain').addEventListener('click', () => toggleAmbientSound('rain'));
    document.getElementById('snd-brown').addEventListener('click', () => toggleAmbientSound('brown'));
  }

  function renderChatTab(container, t, userName) {
    if (state.chatHistory.length === 0) state.chatHistory.push({ role: 'ai', text: t.greeting(userName) });
    container.innerHTML =
      '<div class="card"><div style="display:flex;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--border);margin-bottom:12px;"><span style="font-size:1.6rem;">' + t.avatar + '</span><div><strong>' + escapeHtml(t.name) + '</strong><p style="font-size:0.75rem;opacity:0.7;">talking with ' + escapeHtml(userName) + '</p></div></div>' +
      '<div class="chat-box" id="chat-box">' + state.chatHistory.map((m) => '<div class="msg ' + (m.role === 'user' ? 'user' : 'ai') + '">' + escapeHtml(m.text) + '</div>').join('') + (state.chatLoading ? '<div class="msg ai">thinking...</div>' : '') + '</div>' +
      '<form id="chat-form" style="display:flex;gap:8px;"><input id="chat-input" type="text" placeholder="ask anything or vent..." /><button class="btn" type="submit" ' + (state.chatLoading ? 'disabled' : '') + '>send</button></form></div>';
    const box = document.getElementById('chat-box');
    box.scrollTop = box.scrollHeight;
    document.getElementById('chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      const text = input.value.trim();
      if (!text || state.chatLoading) return;
      input.value = '';
      state.chatHistory.push({ role: 'user', text });
      triggerAiResponse(text);
    });
  }

  function renderJournalTab(container, userName) {
    if (state.journalPin && !state.journalUnlocked) {
      container.innerHTML = '<div class="card" style="text-align:center;"><h2 class="serif" style="font-size:1.6rem;font-style:italic;margin-bottom:8px;">journal locked 🔒</h2><input id="pin-unlock-input" type="password" maxlength="6" placeholder="enter PIN..." style="max-width:220px;margin:0 auto 12px;display:block;" /><button id="pin-unlock-btn" class="btn">unlock</button></div>';
      document.getElementById('pin-unlock-btn').addEventListener('click', () => {
        if (document.getElementById('pin-unlock-input').value === state.journalPin) { state.journalUnlocked = true; render(); }
      });
      return;
    }

    const fontPills = JOURNAL_FONTS.map((f) => '<button type="button" class="pill font-pill ' + (state.selectedFont.id === f.id ? 'active' : '') + '" data-font="' + f.id + '">' + f.label + '</button>').join('');
    const paperSwatches = PAPER_COLORS.map((p) => '<button type="button" class="paper-swatch" data-paper="' + p.id + '" title="' + p.name + '" style="width:26px;height:26px;border-radius:50%;background:' + p.swatch + ';border:' + (state.selectedPaper.id === p.id ? '3px solid var(--accent)' : '1px solid rgba(0,0,0,0.2)') + ';cursor:pointer;"></button>').join('');
    const envelopes = state.journalEntries.map((entry, i) => '<button class="card" data-entry-idx="' + i + '" style="width:100%;text-align:left;background:' + entry.paperBg + ';color:' + entry.paperText + ';padding:14px 18px;cursor:pointer;"><strong>✉️ ' + escapeHtml(entry.title) + '</strong> <span style="font-size:0.75rem;opacity:0.7;">(' + escapeHtml(entry.date) + ')</span>' + (entry.openWhen ? '<div style="font-size:0.75rem;opacity:0.8;">open when: ' + escapeHtml(entry.openWhen) + '</div>' : '') + '</button>').join('');
    const openedModal = state.openedJournalEntry
      ? '<div class="modal-backdrop" id="journal-modal"><div class="card" style="width:100%;max-width:460px;background:' + state.openedJournalEntry.paperBg + ';color:' + state.openedJournalEntry.paperText + ';"><div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span>' + escapeHtml(state.openedJournalEntry.date) + '</span><button id="close-journal-modal" class="btn btn-ghost">fold back</button></div><h3 style="margin-bottom:10px;">' + escapeHtml(state.openedJournalEntry.title) + '</h3><p style="white-space:pre-wrap;' + state.openedJournalEntry.fontCss + '">' + escapeHtml(state.openedJournalEntry.content) + '</p></div></div>'
      : '';

    container.innerHTML =
      '<div class="card"><div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;">' + fontPills + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;">' + paperSwatches + '</div></div>' +
      '<div id="journal-sheet" class="journal-sheet card paper-dots" style="background:' + state.selectedPaper.bg + ';color:' + state.selectedPaper.text + ';"><p style="font-size:0.78rem;opacity:0.7;margin-bottom:10px;">dear ' + escapeHtml(userName) + ',</p><input id="journal-title" type="text" placeholder="letter title (optional)..." style="margin-bottom:10px;' + state.selectedFont.css + '" /><input id="journal-open-when" type="text" placeholder="open when... (optional)" style="margin-bottom:10px;" /><textarea id="journal-body" rows="6" placeholder="pour your thoughts onto the page..." style="' + state.selectedFont.css + '"></textarea><button id="fold-save-btn" class="btn" style="margin-top:12px;">fold & keep letter ✉️</button></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0 8px;"><h3 class="serif" style="font-size:1.3rem;font-style:italic;">folded letters (' + state.journalEntries.length + ')</h3><button id="export-journal-btn" class="pill">export JSON</button></div>' +
      (envelopes || '<p style="font-size:0.82rem;opacity:0.7;">no folded letters yet.</p>') + openedModal;

    document.querySelectorAll('.font-pill').forEach((b) => b.addEventListener('click', () => { state.selectedFont = JOURNAL_FONTS.find((f) => f.id === b.dataset.font) || JOURNAL_FONTS[0]; render(); }));
    document.querySelectorAll('.paper-swatch').forEach((b) => b.addEventListener('click', () => { state.selectedPaper = PAPER_COLORS.find((p) => p.id === b.dataset.paper) || PAPER_COLORS[0]; render(); }));
    document.getElementById('fold-save-btn').addEventListener('click', () => {
      const body = document.getElementById('journal-body').value.trim();
      if (!body) return;
      document.getElementById('journal-sheet').classList.add('folding');
      setTimeout(() => {
        state.journalEntries.unshift({ id: String(Date.now()), title: document.getElementById('journal-title').value.trim() || 'note ' + new Date().toLocaleDateString(), openWhen: document.getElementById('journal-open-when').value.trim(), content: body, fontCss: state.selectedFont.css, paperBg: state.selectedPaper.bg, paperText: state.selectedPaper.text, date: new Date().toLocaleDateString() });
        saveState(); render();
      }, 550);
    });
    document.getElementById('export-journal-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.journalEntries, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'auracare-journal.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    document.querySelectorAll('[data-entry-idx]').forEach((el) => el.addEventListener('click', () => { state.openedJournalEntry = state.journalEntries[Number(el.dataset.entryIdx)]; render(); }));
    document.getElementById('close-journal-modal')?.addEventListener('click', () => { state.openedJournalEntry = null; render(); });
  }

  function renderLearnTab(container) {
    const guidesHtml = LEARN_GUIDES.map((g) => '<div class="card"><p style="font-size:0.72rem;text-transform:uppercase;opacity:0.65;">' + escapeHtml(g.tag) + '</p><h3 class="serif" style="font-size:1.45rem;font-style:italic;margin:4px 0;">' + escapeHtml(g.title) + '</h3><p style="font-size:0.85rem;margin-bottom:8px;">' + escapeHtml(g.summary) + '</p><ul style="padding-left:18px;font-size:0.84rem;line-height:1.6;">' + g.steps.map((s) => '<li>' + escapeHtml(s) + '</li>').join('') + '</ul></div>').join('');
    container.innerHTML =
      '<div class="card" style="border-left:4px solid var(--accent);"><strong>need a real human right now?</strong><p style="font-size:0.84rem;margin-top:6px;">Kenya Red Cross: <strong>1199</strong> • Befrienders Kenya: <strong>+254 722 178 177</strong> • <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a></p></div>' +
      '<div class="card" style="text-align:center;"><strong>5-4-3-2-1 tap-through</strong><p style="font-size:0.95rem;margin:10px 0;">' + escapeHtml(SENSE_PROMPTS[state.senseStep]) + '</p><button id="next-sense-btn" class="pill active">next (' + (state.senseStep + 1) + '/5)</button><div class="orb"></div></div>' +
      guidesHtml;
    document.getElementById('next-sense-btn').addEventListener('click', () => { state.senseStep = (state.senseStep + 1) % SENSE_PROMPTS.length; render(); });
  }

  function renderThemesTab(container) {
    const entries = Object.entries(THEMES).filter(([, v]) => v.category === state.themeTab);
    const cards = entries.map(([id, v]) => '<button class="card" data-theme="' + id + '" style="width:100%;text-align:left;cursor:pointer;border:2px solid ' + (id === state.themeId ? 'var(--accent)' : 'var(--border)') + ';"><strong>' + v.avatar + ' ' + escapeHtml(v.name) + '</strong> <span style="font-size:0.8rem;opacity:0.75;">• ' + escapeHtml(v.title) + '</span></button>').join('');
    container.innerHTML =
      '<div style="display:flex;gap:8px;margin-bottom:14px;"><button class="pill ' + (state.themeTab === 'anime' ? 'active' : '') + '" data-t-tab="anime">anime worlds (12)</button><button class="pill ' + (state.themeTab === 'aesthetic' ? 'active' : '') + '" data-t-tab="aesthetic">aesthetic worlds (5)</button></div>' +
      cards +
      '<div class="card"><h3 class="serif" style="font-size:1.3rem;font-style:italic;margin-bottom:8px;">privacy & settings</h3>' +
      '<input id="pin-input" type="password" maxlength="6" placeholder="journal PIN (optional)..." value="' + escapeHtml(state.journalPin) + '" style="margin-bottom:10px;" />' +
      '<input id="contact-input" type="text" placeholder="trusted contact (optional)..." value="' + escapeHtml(state.trustedContact) + '" style="margin-bottom:10px;" />' +
      '<input id="gemini-key-input" type="password" placeholder="Gemini API key (optional, local only)..." value="' + escapeHtml(state.apiKey) + '" style="margin-bottom:10px;" />' +
      '<label style="display:flex;align-items:center;gap:8px;font-size:0.84rem;margin-bottom:12px;"><input id="motion-toggle" type="checkbox" ' + (state.reducedMotion ? 'checked' : '') + ' style="width:auto;" /> reduce motion</label>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;"><button id="save-settings-btn" class="btn">save settings</button><button id="wipe-data-btn" class="btn btn-ghost">delete all local data</button></div></div>';

    document.querySelectorAll('[data-t-tab]').forEach((b) => b.addEventListener('click', () => { state.themeTab = b.dataset.tTab; render(); }));
    document.querySelectorAll('[data-theme]').forEach((b) => b.addEventListener('click', () => {
      state.themeId = b.dataset.theme;
      const name = state.profile?.name || 'there';
      state.chatHistory = [{ role: 'ai', text: THEMES[state.themeId].greeting(name) }];
      saveState(); render();
    }));
    document.getElementById('save-settings-btn').addEventListener('click', () => {
      state.journalPin = document.getElementById('pin-input').value.trim();
      state.journalUnlocked = !state.journalPin;
      state.trustedContact = document.getElementById('contact-input').value.trim();
      state.apiKey = document.getElementById('gemini-key-input').value.trim();
      state.reducedMotion = document.getElementById('motion-toggle').checked;
      saveState(); render();
    });
    document.getElementById('wipe-data-btn').addEventListener('click', () => {
      ['auracare_profile', 'auracare_theme', 'auracare_journal', 'auracare_leaves', 'auracare_pin', 'auracare_gemini_key', 'auracare_trusted_contact', 'auracare_reduced_motion'].forEach((k) => localStorage.removeItem(k));
      location.reload();
    });
  }

  render();
})();
