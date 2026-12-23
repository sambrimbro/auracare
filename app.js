/* ============================================================================
   AURACARE — Complete Vanilla JS Mental Wellness Sanctuary
   ============================================================================ */

(() => {
  // 1. GOOGLE FONTS & SCRAPBOOK CSS
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href =
   'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600&family=Instrument+Serif:ital@0;1&display=swap'; 
  document.head.appendChild(fontLink);

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    :root {
      --bg: #F9F1F0;
      --card: rgba(255, 255, 255, 0.84);
      --accent: #E11D48;
      --text: #292524;
      --border: rgba(0, 0, 0, 0.09);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      transition: background 0.45s ease, color 0.35s ease;
      overflow-x: hidden;
      padding-bottom: 92px;
    }
    .serif { font-family: 'Instrument Serif', serif; }

    .corner-sticker {
      position: fixed;
      pointer-events: none;
      user-select: none;
      z-index: 5;
      font-size: 2.2rem;
      filter: drop-shadow(0 4px 10px rgba(0,0,0,0.12));
      animation: floatSlow 4.5s ease-in-out infinite;
    }
    .corner-tl { top: 14px; left: 16px; transform: rotate(-8deg); }
    .corner-tr { top: 14px; right: 16px; transform: rotate(8deg); font-size: 1.7rem; }
    .corner-bl { bottom: 78px; left: 16px; font-size: 1.8rem; }
    .corner-br { bottom: 78px; right: 16px; font-size: 2.3rem; }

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
      0%, 100% { transform: scale(0.85); opacity: 0.7; }
      50% { transform: scale(1.25); opacity: 1; }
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
      box-shadow: 0 8px 28px rgba(0,0,0,0.05);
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
      background: transparent;
      color: var(--text);
      border: 1px solid var(--border);
    }
    .pill {
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 0.78rem;
      border: 1px solid var(--border);
      background: rgba(255,255,255,0.45);
      color: var(--text);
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
      background: rgba(255,255,255,0.7);
      color: #1c1917;
      outline: none;
    }
    input:focus, textarea:focus {
      box-shadow: 0 0 0 2px var(--accent);
    }

    .bottom-nav {
      position: fixed;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      gap: 6px;
      background: var(--card);
      backdrop-filter: blur(14px);
      border: 1px solid var(--border);
      padding: 6px;
      border-radius: 999px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.12);
    }
    .nav-item {
      border: none;
      background: transparent;
      color: var(--text);
      padding: 8px 13px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .nav-item.active {
      background: var(--accent);
      color: #fff;
    }

    .jar-btn {
      width: 112px;
      height: 140px;
      margin: 12px auto;
      border-radius: 18px 18px 34px 34px;
      border: 2px solid var(--accent);
      background: linear-gradient(180deg, rgba(255,255,255,0.3), rgba(255,255,255,0.75));
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: 12px;
      cursor: pointer;
      position: relative;
      box-shadow: inset 0 0 18px rgba(255,255,255,0.6);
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
    .slip { width: 16px; height: 11px; border-radius: 3px; background: var(--accent); opacity: 0.75; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.52);
      backdrop-filter: blur(4px);
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .letter-stage {
      width: 100%;
      max-width: 400px;
      text-align: center;
      animation: slideUp 0.35s ease;
    }
    .character-holder {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: -18px;
      position: relative;
      z-index: 2;
    }
    .char-avatar-badge {
      width: 84px;
      height: 84px;
      border-radius: 50%;
      background: var(--card);
      border: 3px solid var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2.6rem;
      box-shadow: 0 8px 20px rgba(0,0,0,0.18);
    }
    .char-hands {
      display: flex;
      justify-content: space-between;
      width: 150px;
      margin-top: -12px;
      font-size: 1.35rem;
    }
    .letter-paper {
      background: #FFFDF7;
      color: #292524;
      border-radius: 26px;
      padding: 28px 22px 22px;
      border: 1px solid rgba(146,64,14,0.2);
      box-shadow: 0 18px 40px rgba(0,0,0,0.22);
    }

    .chat-box {
      max-height: 360px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 6px 2px;
      margin-bottom: 12px;
    }
    .msg {
      max-width: 82%;
      padding: 11px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
      line-height: 1.45;
      animation: slideUp 0.2s ease;
    }
    .msg.ai {
      align-self: flex-start;
      background: rgba(255,255,255,0.78);
      color: #1c1917;
      border-bottom-left-radius: 6px;
      border: 1px solid var(--border);
    }
    .msg.user {
      align-self: flex-end;
      background: var(--accent);
      color: #fff;
      border-bottom-right-radius: 6px;
    }

    .journal-sheet {
      border-radius: 24px;
      padding: 22px;
      border: 1px solid rgba(0,0,0,0.12);
      transition: transform 0.6s ease, opacity 0.6s ease;
      transform-origin: bottom center;
    }
    .journal-sheet.folding {
      transform: scaleY(0.08) scaleX(0.75) translateY(40px) rotate(2deg);
      opacity: 0;
    }

    .receipt {
      background: #FFFDF9;
      color: #292524;
      font-family: 'Courier Prime', monospace;
      padding: 18px;
      border-radius: 8px;
      border-top: 3px dashed #a8a29e;
      border-bottom: 3px dashed #a8a29e;
      font-size: 0.82rem;
      line-height: 1.5;
      margin-top: 12px;
    }

    .orb {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: var(--accent);
      margin: 16px auto;
      animation: breatheOrb 8s ease-in-out infinite;
    }
  `;
  document.head.appendChild(styleEl);

  // 2. THEME & CHARACTER REGISTRY (12 ANIME + 5 AESTHETIC WORLDS)
  const THEMES = {
    gojo: {
      category: 'anime',
      name: 'Gojo Satoru',
      title: 'Infinity Sky',
      avatar: '🕶️',
      stickers: ['✨', '🩵', '☁️', '🕶️'],
      bg: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%)',
      card: 'rgba(255,255,255,0.88)',
      accent: '#0284C7',
      text: '#0F172A',
      persona: 'Playful, effortlessly confident, teasingly warm, and reassuring.',
      greeting: (n) => 'Yo, ' + n + '! Good to see you. How is your day treating you so far?',
      affirmations: [
        (n) => 'Take a breath, ' + n + '. You are way stronger than whatever is trying to stress you out today.',
        (n) => 'Honestly ' + n + ', you are doing much better than you give yourself credit for. Give yourself five minutes to just exist.',
        (n) => 'Nothing is going to collapse if you take a break today, ' + n + '. I have got your back.',
      ],
    },
    sukuna: {
      category: 'anime',
      name: 'Sukuna',
      title: 'Malevolent Shrine',
      avatar: '🔥',
      stickers: ['🏮', '🖤', '🩸', '🔥'],
      bg: 'linear-gradient(135deg, #0D090A 0%, #1F1013 100%)',
      card: 'rgba(28, 17, 20, 0.88)',
      accent: '#DC2626',
      text: '#F5EFEF',
      persona: 'Blunt, composed, proud, unsentimental yet unexpectedly grounding.',
      greeting: (n) => 'So you are here, ' + n + '. Speak—what is weighing on your mind today?',
      affirmations: [
        (n) => 'Stop bowing your head to problems that have not even arrived yet, ' + n + '. Stand up.',
        (n) => 'You did not come this far to fold over one heavy day, ' + n + '. Breathe and reclaim your focus.',
        (n) => 'Most of the noise in your head is not even yours, ' + n + '. Clear it out and rest tonight.',
      ],
    },
    megumi: {
      category: 'anime',
      name: 'Megumi Fushiguro',
      title: 'Ten Shadows',
      avatar: '🐺',
      stickers: ['🌑', '🐺', '🌿', '💠'],
      bg: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      card: 'rgba(30, 41, 59, 0.88)',
      accent: '#10B981',
      text: '#E2E8F0',
      persona: 'Quiet, observant, protective, low-pressure and practical.',
      greeting: (n) => 'Hey ' + n + '. You do not have to force a smile right now—how are you really holding up?',
      affirmations: [
        (n) => 'You do not have to carry everything alone today, ' + n + '. Set one thing down for tonight.',
        (n) => 'Even when things feel heavy, you are still moving forward—and that counts, ' + n + '.',
        (n) => 'One step at a time, ' + n + '. You do not need the whole plan figured out tonight.',
      ],
    },
    toji: {
      category: 'anime',
      name: 'Toji Fushiguro',
      title: 'Obsidian & Slate',
      avatar: '🗡️',
      stickers: ['⛓️', '🖤', '🍃', '🗡️'],
      bg: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
      card: 'rgba(31, 41, 55, 0.9)',
      accent: '#059669',
      text: '#F3F4F6',
      persona: 'Laid-back, blunt, zero-nonsense, tells you to drop unnecessary expectations.',
      greeting: (n) => 'Hey ' + n + '. Looks like you need a breather—what is going on?',
      affirmations: [
        (n) => 'Quit overthinking things you cannot control, ' + n + '. Eat something good and get some sleep.',
        (n) => 'You do not owe anyone perfection today, ' + n + '. Just do what you can and clock out.',
      ],
    },
    geto: {
      category: 'anime',
      name: 'Suguru Geto',
      title: 'Twilight Temple',
      avatar: '🔮',
      stickers: ['🪷', '✨', '🌙', '🔮'],
      bg: 'linear-gradient(135deg, #0F1020 0%, #1E1B4B 100%)',
      card: 'rgba(30, 27, 75, 0.86)',
      accent: '#8B5CF6',
      text: '#EDE9FE',
      persona: 'Soft-spoken, philosophical, composed, listens deeply without rushing.',
      greeting: (n) => 'Welcome back, ' + n + '. Take a quiet moment—how has your spirit been today?',
      affirmations: [
        (n) => 'Be gentle with yourself, ' + n + '. Even the calmest waters ripple when the wind picks up.',
        (n) => 'You are allowed to step away from the noise and protect your peace, ' + n + '.',
      ],
    },
    maomao: {
      category: 'anime',
      name: 'Maomao',
      title: 'Apothecary Herbal',
      avatar: '🍵',
      stickers: ['🌿', '📜', '🫖', '🍵'],
      bg: 'linear-gradient(135deg, #F7F3E8 0%, #ECFDF5 100%)',
      card: 'rgba(255, 253, 249, 0.9)',
      accent: '#15803D',
      text: '#1C1917',
      persona: 'Dry, observant, pragmatic—compares stress to bodily needs like tea and sleep.',
      greeting: (n) => 'Ah, ' + n + '. Sit down for a moment—have you had any water or warm tea today?',
      affirmations: [
        (n) => 'Unclench your jaw, drink some water, and stop diagnosing problems that have not happened yet, ' + n + '.',
        (n) => 'Half of emotional exhaustion is just dehydration and lack of sleep, ' + n + '. Take care of the basics first.',
      ],
    },
    jinshi: {
      category: 'anime',
      name: 'Jinshi',
      title: 'Moonlit Silk',
      avatar: '🌙',
      stickers: ['🌸', '✨', '🎐', '🌙'],
      bg: 'linear-gradient(135deg, #F5F3FF 0%, #FAF5FF 100%)',
      card: 'rgba(255, 255, 255, 0.88)',
      accent: '#7C3AED',
      text: '#2E1065',
      persona: 'Graceful, attentive, warm, checks in softly on whether you are resting.',
      greeting: (n) => 'There you are, ' + n + '. I am glad you stopped by—have you been resting enough lately?',
      affirmations: [
        (n) => 'You work far too hard without pausing to appreciate yourself, ' + n + '. Let today be a softer day.',
        (n) => 'Whenever things feel overwhelming, remember you do not have to face them all at once, ' + n + '.',
      ],
    },
    gyokuyou: {
      category: 'anime',
      name: 'Lady Gyokuyou',
      title: 'Jade Pavilion',
      avatar: '🌺',
      stickers: ['🌺', '🫖', '✨', '🎀'],
      bg: 'linear-gradient(135deg, #FFF1F2 0%, #ECFDF5 100%)',
      card: 'rgba(255, 255, 255, 0.9)',
      accent: '#E11D48',
      text: '#4C0519',
      persona: 'Radiant, playful, nurturing—feels like a cozy chat over tea and pastries.',
      greeting: (n) => 'Welcome in, ' + n + '! Come sit down and tell me everything—how are you feeling?',
      affirmations: [
        (n) => 'Treat yourself with the same kindness you always hand out to everyone else, ' + n + '.',
        (n) => 'A little rest, a sweet treat, and a deep breath can turn a heavy afternoon around, ' + n + '.',
      ],
    },
    tanjiro: {
      category: 'anime',
      name: 'Tanjiro Kamado',
      title: 'Hinokami Hearth',
      avatar: '🌊',
      stickers: ['🌊', '🔥', '🎋', '☀️'],
      bg: 'linear-gradient(135deg, #ECFDF5 0%, #FFFBEB 100%)',
      card: 'rgba(255, 255, 255, 0.9)',
      accent: '#047857',
      text: '#064E3B',
      persona: 'Sincere, deeply empathetic, earnest, patient, and encouraging.',
      greeting: (n) => 'Hey ' + n + '! I am really glad you are here. How is your heart feeling today?',
      affirmations: [
        (n) => 'I know how hard you have been trying, ' + n + '. Even small steps forward matter so much.',
        (n) => 'It is okay to cry or feel tired, ' + n + '. Take a deep breath—you are never alone here.',
      ],
    },
    nezuko: {
      category: 'anime',
      name: 'Nezuko Kamado',
      title: 'Sakura Bamboo',
      avatar: '🌸',
      stickers: ['🌸', '🎀', '🎋', '🌷'],
      bg: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
      card: 'rgba(255, 255, 255, 0.9)',
      accent: '#DB2777',
      text: '#500724',
      persona: 'Sweet, comforting, gentle, full of cozy warmth and encouragement.',
      greeting: (n) => 'Hii ' + n + '! So happy to see you—how is your day going? 🌸',
      affirmations: [
        (n) => 'Sending you the biggest, warmest hug today, ' + n + '. You deserve gentle days!',
        (n) => 'You are doing amazing just by showing up today, ' + n + '. Rest when you need to 🌸',
      ],
    },
    naruto: {
      category: 'anime',
      name: 'Naruto Uzumaki',
      title: 'Sunset Ramen',
      avatar: '🍥',
      stickers: ['🍥', '🧡', '☀️', '🍃'],
      bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
      card: 'rgba(255, 255, 255, 0.9)',
      accent: '#EA580C',
      text: '#431407',
      persona: 'Energetic, fiercely loyal, uplifting, reminds you never to give up on yourself.',
      greeting: (n) => 'Hey ' + n + '! Awesome to see you! Tell me how today is going—I am listening!',
      affirmations: [
        (n) => 'No matter how rough today feels, ' + n + ', I believe in you 100%! Keep going at your own pace!',
        (n) => 'Even heroes need a ramen break and a good nap, ' + n + '. Do not be too hard on yourself!',
      ],
    },
    light: {
      category: 'anime',
      name: 'Light Yagami',
      title: 'Midnight Academia',
      avatar: '✒️',
      stickers: ['✒️', '🕯️', '📜', '🍎'],
      bg: 'linear-gradient(135deg, #0C0A09 0%, #292524 100%)',
      card: 'rgba(28, 25, 23, 0.9)',
      accent: '#B91C1C',
      text: '#FEF3C7',
      persona: 'Sharp, analytical, calm, helps untangle racing thoughts into clear steps.',
      greeting: (n) => 'Hello, ' + n + '. Let us clear the clutter in your head—what is on your mind?',
      affirmations: [
        (n) => 'When everything feels chaotic, write it down and take control of one small piece at a time, ' + n + '.',
        (n) => 'A clear mind starts with rest, ' + n + '. Step back from the noise tonight.',
      ],
    },

    // --- 5 AESTHETIC WORLDS (NON-ANIME) ---
    midnight_cafe: {
      category: 'aesthetic',
      name: 'The Late-Night Barista',
      title: 'Midnight Café',
      avatar: '☕',
      stickers: ['☕', '🕯️', '🌧️', '🥐'],
      bg: 'linear-gradient(135deg, #1C1917 0%, #292524 100%)',
      card: 'rgba(41, 37, 36, 0.88)',
      accent: '#D97706',
      text: '#FAFAF9',
      persona: 'Warm, unhurried, poetic—talks like a quiet conversation at a cozy café.',
      greeting: (n) => 'Hey ' + n + ', welcome in from the noise. Pull up a chair—how was your day?',
      affirmations: [
        (n) => 'You do not have to finish the whole race tonight, ' + n + '. Just sit, breathe, and let tomorrow handle tomorrow.',
        (n) => 'Even slow, quiet days count as living, ' + n + '.',
      ],
    },
    botanical: {
      category: 'aesthetic',
      name: 'The Gentle Gardener',
      title: 'Botanical Greenhouse',
      avatar: '🪴',
      stickers: ['🪴', '🦋', '🌼', '🍃'],
      bg: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)',
      card: 'rgba(255, 255, 255, 0.88)',
      accent: '#16A34A',
      text: '#14532D',
      persona: 'Grounded, patient, uses gentle nature metaphors about seasons and rest.',
      greeting: (n) => 'Hi ' + n + ', take a slow breath. How is your energy feeling today?',
      affirmations: [
        (n) => 'Even slow growth is still growth, ' + n + '. Be as patient with yourself as you would with a sprout in winter.',
        (n) => 'Remember to water yourself today, ' + n + '—rest is part of blooming.',
      ],
    },
    y2k_angel: {
      category: 'aesthetic',
      name: 'Cyber Angel Bestie',
      title: 'Y2K Cloudcore',
      avatar: '🪽',
      stickers: ['🪽', '💿', '🫧', '⭐'],
      bg: 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%)',
      card: 'rgba(255, 255, 255, 0.88)',
      accent: '#3B82F6',
      text: '#1E3A8A',
      persona: 'Upbeat, nostalgic, playful lowercase texting vibe that hypes you up.',
      greeting: (n) => 'hey ' + n + '!! 🫧 glad ur here—how is ur vibe today?',
      affirmations: [
        (n) => 'reminder that ur allowed to log off from stress and protect ur peace today, ' + n + ' 🪽',
        (n) => 'main character energy does not mean doing everything—it means taking care of urself, ' + n + ' ⭐',
      ],
    },
    dark_academia: {
      category: 'aesthetic',
      name: 'The Archivist',
      title: 'Dark Academia Library',
      avatar: '📜',
      stickers: ['📜', '🕰️', '🎻', '🕯️'],
      bg: 'linear-gradient(135deg, #2A0E12 0%, #1C1917 100%)',
      card: 'rgba(42, 14, 18, 0.88)',
      accent: '#CA8A04',
      text: '#FEF3C7',
      persona: 'Thoughtful, bookish, comforting—reframes hard days as single chapters.',
      greeting: (n) => 'Good to see you, ' + n + '. Set your heavy books down—what chapter of today are we on?',
      affirmations: [
        (n) => 'A difficult page does not ruin the whole book, ' + n + '. Rest your eyes tonight.',
        (n) => 'Give yourself grace for what you did not know yesterday, ' + n + '.',
      ],
    },
    coastal_hour: {
      category: 'aesthetic',
      name: 'Coastal Breeze',
      title: 'Golden Hour Shore',
      avatar: '🐚',
      stickers: ['🐚', '🌅', '🌊', '✨'],
      bg: 'linear-gradient(135deg, #FFFBEB 0%, #FFEDD5 100%)',
      card: 'rgba(255, 255, 255, 0.88)',
      accent: '#EA580C',
      text: '#431407',
      persona: 'Breezy, optimistic, low-pressure, keeps things light and present.',
      greeting: (n) => 'Hey ' + n + ', take a deep ocean breath. How is your headspace right now?',
      affirmations: [
        (n) => 'Let thoughts roll in and roll back out like waves, ' + n + '. You do not have to hold onto all of them.',
        (n) => 'Golden hours always return, even after cloudy mornings, ' + n + '.',
      ],
    },
  };

  // 3. JOURNAL FONTS (7) & PAPER COLORS (8) + LEARN GUIDES
  const JOURNAL_FONTS = [
    { id: 'caveat', label: 'Handwritten', css: "font-family:'Caveat',cursive; font-size:1.3rem;" },
    { id: 'shadows', label: 'Diary Script', css: "font-family:'Shadows Into Light',cursive; font-size:1.15rem;" },
    { id: 'reenie', label: 'Pencil Note', css: "font-family:'Reenie Beanie',cursive; font-size:1.45rem;" },
    { id: 'instrument', label: 'Editorial', css: "font-family:'Instrument Serif',serif; font-size:1.2rem;" },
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
    {
      id: 'panic',
      title: 'calming a panic attack',
      tag: 'grounding • 2 min',
      summary: 'Panic feels intense, but your nervous system cannot stay at peak adrenaline forever. Anchor yourself in the physical room.',
      steps: [
        'Drop your shoulders and unclench your jaw.',
        'Name 5 things you see, 4 things you can touch, and 3 sounds you hear.',
        'Exhale slower than you inhale (4 seconds in, 6 seconds out).',
      ],
    },
    {
      id: 'selfharm',
      title: 'riding out self-harm urges',
      tag: 'urge care • safe swaps',
      summary: 'Urges are loud signals of emotional overload—not commands. Create a 10-minute buffer using safe sensory grounding.',
      steps: [
        'Hold an ice cube in your palm or splash cold water on your face to reset your nervous system.',
        'Draw patterns on your skin with a washable pen, or tear scrap paper into tiny pieces.',
        'Reach out to a trusted friend, open your AuraCare chat, or call a free human helpline above.',
      ],
    },
    {
      id: 'dysmorphia',
      title: 'softening body dysmorphia loops',
      tag: 'mindset • body neutrality',
      summary: 'When your brain zooms into perceived flaws, step back from mirrors and practice gentle body neutrality.',
      steps: [
        'Take a gentle break from mirror-checking or zooming into photos today.',
        'Name one neutral thing your body let you do today (walk, breathe, listen to music).',
        'Mute social feeds that trigger comparison.',
      ],
    },
    {
      id: 'fog',
      title: 'clearing foggy brain',
      tag: 'reset • low energy',
      summary: 'Brain fog usually means your mind is overstimulated or under-rested—not broken.',
      steps: [
        'Drink a full glass of water and look away from bright screens for 3 minutes.',
        'Pick just ONE tiny 5-minute task instead of staring at a whole to-do list.',
        'Choose "done gently" over "done perfectly."',
      ],
    },
    {
      id: 'insomnia',
      title: 'unwinding from insomnia',
      tag: 'night rest • racing thoughts',
      summary: 'Forcing sleep wakes the brain up more. Aim for quiet, low-pressure rest instead.',
      steps: [
        'Turn your phone face down and stop checking what time it is.',
        'Do a 2-minute brain dump in your journal so your mind stops holding tomorrow’s list.',
        'Relax your forehead, shoulders, hands, and legs one by one.',
      ],
    },
    {
      id: 'burnout',
      title: 'recovering from emotional burnout',
      tag: 'permission to rest',
      summary: 'Burnout happens when you run on empty for too long without real recovery.',
      steps: [
        'Say no to one non-essential obligation today without over-explaining.',
        'Switch to low-stimulation comfort: warm drink, dim lighting, soft audio.',
      ],
    },
  ];

  // 4. APPLICATION STATE & STORAGE
  const state = {
    profile: JSON.parse(localStorage.getItem('auracare_profile') || 'null'),
    themeId: localStorage.getItem('auracare_theme') || 'gojo',
    themeTab: 'anime',
    activeTab: 'home',
    chatHistory: [],
    journalEntries: JSON.parse(localStorage.getItem('auracare_journal') || '[]'),
    journalPin: localStorage.getItem('auracare_pin') || '',
    journalUnlocked: !localStorage.getItem('auracare_pin'),
    selectedFont: JOURNAL_FONTS[0],
    selectedPaper: PAPER_COLORS[0],
    plantLeaves: Number(localStorage.getItem('auracare_leaves') || '1'),
    lastReceipt: null,
    dailyLetter: null,
    letterOpen: false,
    apiKey: localStorage.getItem('auracare_gemini_key') || '',
    soundPlaying: null,
  };

  let audioCtx = null;
  let noiseNode = null;

  function saveState() {
    if (state.profile) localStorage.setItem('auracare_profile', JSON.stringify(state.profile));
    localStorage.setItem('auracare_theme', state.themeId);
    localStorage.setItem('auracare_journal', JSON.stringify(state.journalEntries));
    localStorage.setItem('auracare_leaves', String(state.plantLeaves));
    localStorage.setItem('auracare_pin', state.journalPin);
    localStorage.setItem('auracare_gemini_key', state.apiKey);
  }

  function applyTheme(themeId) {
    state.themeId = themeId;
    saveState();
    const t = THEMES[themeId] || THEMES.gojo;
    document.body.style.background = t.bg;
    document.documentElement.style.setProperty('--bg', t.bg);
    document.documentElement.style.setProperty('--card', t.card);
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--text', t.text);
  }

  // 5. HUMAN-LIKE CONVERSATIONAL AI ENGINE
  async function getCharacterReply(userMessage) {
    const t = THEMES[state.themeId];
    const name = state.profile.name;
    const genderNote = state.profile.gender
      ? 'User gender: ' + state.profile.gender + '.'
      : 'User did not specify gender; do not assume pronouns.';

    if (state.apiKey.trim()) {
      try {
        const systemPrompt =
          'You are speaking in the style of ' + t.name + ' (' + t.persona + '). ' +
          'You are the AuraCare wellness companion chatting with ' + name + '. ' + genderNote + ' ' +
          'Address ' + name + ' by name naturally like a close friend, without repeating it robotically. ' +
          'Match casual greetings ("hi", "hey", "yo") warmly in 1-3 short sentences. Never sound like a customer-service bot. ' +
          'You are a supportive companion, not a therapist. If ' + name + ' expresses severe crisis or self-harm intent, drop any teasing/gruff tone, respond with immediate warmth, and point them to AuraCare Crisis Support helplines (1199 / +254 722 178 177).';

        const res = await fetch(
          'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' +
            encodeURIComponent(state.apiKey.trim()),
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: state.chatHistory.slice(-8).map((m) => ({
                role: m.role === 'user' ? 'user' : 'model',
                parts: [{ text: m.text }],
              })),
              generationConfig: { temperature: 0.82 },
            }),
          }
        );
        const data = await res.json();
        const reply = data && data.candidates && data.candidates[0] && data.candidates[0].content.parts[0].text;
        if (reply) return reply.trim();
      } catch (err) {
        console.warn('Using local persona fallback:', err);
      }
    }

    const msg = userMessage.toLowerCase().trim();
    if (/^(hi|hey|hello|yo|hiya|sup|good morning|good evening|morning|evening)\b/.test(msg)) {
      return t.greeting(name);
    }
    if (/(hurt myself|self harm|suicide|end it|don't want to live)/.test(msg)) {
      return name + ', I am really glad you reached out instead of holding this alone. Please pause and connect with a real human right now—you can call Kenya Red Cross free at 1199, Befrienders Kenya at +254 722 178 177, or open the Learn tab for immediate support.';
    }
    if (/(panic|anxious|anxiety|heart racing|can't breathe|overwhelmed)/.test(msg)) {
      return 'I am right here with you, ' + name + '. Drop your shoulders and take one slow exhale—want to open the 60-second breathing orb in the Learn tab together?';
    }
    if (/(tired|exhausted|sleep|insomnia|drained|burnout)/.test(msg)) {
      return 'It sounds like you have been carrying a heavy load, ' + name + '. Give yourself permission to slow down tonight—no pressure to fix everything right now.';
    }
    if (/(ugly|hate my body|fat|mirror|dysmorphia|insecure)/.test(msg)) {
      return 'Be gentle with yourself today, ' + name + '. Your mind is zooming in too harshly right now—step away from the mirror for a bit and let us do something kind for you.';
    }
    if (/(thank|thanks|ty)/.test(msg)) {
      return 'Anytime, ' + name + '. I am always right here in your corner.';
    }

    const followUps = [
      'I hear you, ' + name + '. Tell me a little more about what has been sitting on your mind—I am listening.',
      'That makes sense, ' + name + '. Do you want to vent about it, or would a note from the Affirmation Jar feel better right now?',
      'I am glad you shared that with me, ' + name + '. Take your time—what feels like the heaviest part today?',
    ];
    return followUps[Math.floor(Math.random() * followUps.length)];
  }

  // 6. AMBIENT SOUNDSCAPE SYNTHESIZER
  function toggleAmbientSound(type) {
    if (noiseNode) {
      try { noiseNode.stop(); } catch (e) {}
      noiseNode = null;
    }
    if (state.soundPlaying === type) {
      state.soundPlaying = null;
      render();
      return;
    }
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const bufferSize = 2 * audioCtx.sampleRate;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = type === 'rain' ? (lastOut + 0.04 * white) / 1.04 : (lastOut + 0.015 * white) / 1.015;
      lastOut = output[i];
      output[i] *= type === 'rain' ? 0.18 : 0.35;
    }
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;
    noiseNode.loop = true;
    noiseNode.connect(audioCtx.destination);
    noiseNode.start(0);
    state.soundPlaying = type;
    render();
  }

  // 7. WHIMSICAL TYPEWRITER ENTRANCE (FIRST-TIME GATE)
  function renderWelcomeGate() {
    const genderButtons = ['female', 'male', 'non-binary', 'prefer not to say']
      .map((g) => '<button type="button" class="pill" data-gender="' + g + '">' + g + '</button>')
      .join('');

    document.body.innerHTML =
      '<div class="corner-sticker corner-tl">₊✩‧₊˚౨ৎ˚₊✩‧₊</div>' +
      '<div class="corner-sticker corner-br">𓂃˖˳·˖ ⋆🌷͙⋆ ִֶָ˖·˳˖𓂃</div>' +
      '<div class="container" style="min-height:100vh; display:flex; align-items:center; justify-content:center;">' +
        '<div class="card" style="width:100%; max-width:440px; padding:32px 26px;">' +
          '<div class="washi-tape"></div>' +
          '<p style="text-align:center; font-size:0.7rem; letter-spacing:0.2em; opacity:0.55; text-transform:uppercase; margin-bottom:10px;">' +
            'pocket mental wellness sanctuary' +
          '</p>' +
          '<h1 id="typewriter-target" class="serif" style="font-style:italic; font-size:2.3rem; text-align:center; min-height:3.2rem; line-height:1.2;"></h1>' +
          '<form id="welcome-form" style="opacity:0; transform:translateY(10px); transition:all 0.65s ease; margin-top:18px;">' +
            '<p style="text-align:center; font-size:0.82rem; opacity:0.75; margin-bottom:20px;">' +
              'before we open your affirmation jar & cozy worlds, tell me what to call you.' +
            '</p>' +
            '<label style="display:block; font-size:0.78rem; font-weight:600; margin-bottom:6px;">' +
              'your name <span style="color:#e11d48;">*</span>' +
            '</label>' +
            '<input id="input-name" type="text" placeholder="type your name or nickname..." required />' +
            '<div style="margin-top:18px;">' +
              '<div style="display:flex; justify-content:space-between; margin-bottom:8px;">' +
                '<label style="font-size:0.78rem; font-weight:600;">gender</label>' +
                '<span style="font-size:0.75rem; font-style:italic; opacity:0.6;">optional</span>' +
              '</div>' +
              '<div id="gender-pills" style="display:flex; flex-wrap:wrap; gap:8px;">' + genderButtons + '</div>' +
            '</div>' +
            '<button id="enter-btn" type="submit" class="btn" disabled style="width:100%; margin-top:24px; padding:14px;">' +
              'step inside auracare ✧' +
            '</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    const greeting = 'hello, welcome to auracare ✦';
    const target = document.getElementById('typewriter-target');
    const form = document.getElementById('welcome-form');
    let idx = 0;

    const timer = setInterval(() => {
      target.textContent += greeting.charAt(idx);
      idx++;
      if (idx >= greeting.length) {
        clearInterval(timer);
        setTimeout(() => {
          form.style.opacity = '1';
          form.style.transform = 'translateY(0)';
        }, 250);
      }
    }, 62);

    let selectedGender = '';
    const nameInput = document.getElementById('input-name');
    const enterBtn = document.getElementById('enter-btn');

    nameInput.addEventListener('input', () => {
      enterBtn.disabled = nameInput.value.trim().length === 0;
    });

    document.querySelectorAll('#gender-pills .pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.gender;
        selectedGender = selectedGender === val ? '' : val;
        document.querySelectorAll('#gender-pills .pill').forEach((p) =>
          p.classList.toggle('active', p.dataset.gender === selectedGender)
        );
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const trimmed = nameInput.value.trim();
      if (!trimmed) return;
      state.profile = {
        name: trimmed,
        gender: selectedGender && selectedGender !== 'prefer not to say' ? selectedGender : undefined,
      };
      state.chatHistory = [
        { role: 'ai', text: THEMES[state.themeId].greeting(state.profile.name) },
      ];
      saveState();
      render();
    });
  }

  // 8. MAIN APP RENDERER
  function render() {
    if (!state.profile) {
      renderWelcomeGate();
      return;
    }

    const t = THEMES[state.themeId] || THEMES.gojo;
    applyTheme(state.themeId);
    const userName = state.profile.name;
    const leavesVisual = '🌱'.repeat(Math.min(state.plantLeaves, 5)) + (state.plantLeaves > 5 ? '🌸' : '');

    const toastHtml =
      state.dailyLetter && !state.letterOpen
        ? '<div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:14px 18px;">' +
            '<div style="display:flex; align-items:center; gap:10px;">' +
              '<span style="font-size:1.6rem;">💌</span>' +
              '<div>' +
                '<p style="font-size:0.7rem; text-transform:uppercase; opacity:0.6;">daily jar delivery</p>' +
                '<p style="font-size:0.9rem; font-weight:600;">an affirmation from ' + t.name + '</p>' +
              '</div>' +
            '</div>' +
            '<button id="btn-open-letter" class="btn">open ✦</button>' +
          '</div>'
        : '';

  function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
     const modalHtml =
      state.dailyLetter && state.letterOpen
        ? '<div class="modal-backdrop" id="letter-backdrop">' +
            '<div class="letter-stage" onclick="event.stopPropagation()">' +
              '<div class="character-holder">' +
                '<div class="char-avatar-badge">' + t.avatar + '</div>' +
                '<div class="char-hands"><span>🤏</span><span>🤏</span></div>' +
              '</div>' +
              '<div class="letter-paper">' +
                '<p style="font-size:0.7rem; letter-spacing:0.16em; text-transform:uppercase; opacity:0.55; margin-bottom:8px;">' +
                  'letter held by ' + t.name +
                '</p>' +
                '<p class="serif" style="font-style:italic; font-size:1.3rem; line-height:1.45; margin-bottom:20px;">' +
                  '“' + escapeHtml(state.dailyLetter) + '”' +
                '</p>' +
                '<div style="display:flex; flex-direction:column; gap:8px;">' +
                  '<button id="btn-reply-letter" class="btn">talk with ' + t.name + ' about this →</button>' +
                  '<div style="display:flex; gap:8px;">' +
                    '<button id="btn-save-letter" class="btn btn-ghost" style="flex:1; color:#292524;">keep in journal</button>' +
                    '<button id="btn-close-letter" class="btn btn-ghost" style="color:#292524;">close</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        : '';

    document.body.innerHTML =
      '<div class="corner-sticker corner-tl">' + t.stickers[0] + '</div>' +
      '<div class="corner-sticker corner-tr">' + t.stickers[1] + '</div>' +
      '<div class="corner-sticker corner-bl">' + leavesVisual + '</div>' +
      '<div class="corner-sticker corner-br">' + t.stickers[3] + '</div>' +
      '<div class="container">' +
        '<header style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; gap:10px;">' +
          '<div>' +
            '<p style="font-size:0.72rem; letter-spacing:0.15em; text-transform:uppercase; opacity:0.65;">' +
              'auracare • ' + t.title +
            '</p>' +
            '<h1 class="serif" style="font-size:1.85rem; font-style:italic;">' +
              'welcome back, ' + escapeHtml(userName) + ' ✦' +
            '</h1>' +
          '</div>' +
          '<button id="open-themes-top" class="pill active" style="display:flex; align-items:center; gap:6px; padding:8px 14px;">' +
            '<span>' + t.avatar + '</span> <span>' + t.name + '</span>' +
          '</button>' +
        '</header>' +
        toastHtml +
        '<main id="tab-view"></main>' +
      '</div>' +
      modalHtml +
      '<nav class="bottom-nav">' +
        '<button class="nav-item ' + (state.activeTab === 'home' ? 'active' : '') + '" data-tab="home">jar & check-in</button>' +
        '<button class="nav-item ' + (state.activeTab === 'chat' ? 'active' : '') + '" data-tab="chat">chat (' + t.avatar + ')</button>' +
        '<button class="nav-item ' + (state.activeTab === 'journal' ? 'active' : '') + '" data-tab="journal">journal</button>' +
        '<button class="nav-item ' + (state.activeTab === 'learn' ? 'active' : '') + '" data-tab="learn">learn</button>' +
        '<button class="nav-item ' + (state.activeTab === 'themes' ? 'active' : '') + '" data-tab="themes">themes</button>' +
      '</nav>';

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        render();
      });
    });

    document.getElementById('open-themes-top').addEventListener('click', () => {
      state.activeTab = 'themes';
      render();
    });

    const openLetterBtn = document.getElementById('btn-open-letter');
    if (openLetterBtn) {
      openLetterBtn.addEventListener('click', () => {
        state.letterOpen = true;
        render();
      });
    }

    const closeLetterBtn = document.getElementById('btn-close-letter');
    if (closeLetterBtn) {
      closeLetterBtn.addEventListener('click', () => {
        state.letterOpen = false;
        render();
      });
    }

    const saveLetterBtn = document.getElementById('btn-save-letter');
    if (saveLetterBtn) {
      saveLetterBtn.addEventListener('click', () => {
        state.journalEntries.unshift({
          id: String(Date.now()),
          title: 'letter from ' + t.name,
          content: state.dailyLetter,
          fontCss: JOURNAL_FONTS[3].css,
          paperBg: '#FFFDF7',
          paperText: '#292524',
          openWhen: '',
          date: new Date().toLocaleDateString(),
        });
        saveState();
        state.letterOpen = false;
        state.activeTab = 'journal';
        render();
      });
    }

    const replyLetterBtn = document.getElementById('btn-reply-letter');
    if (replyLetterBtn) {
      replyLetterBtn.addEventListener('click', () => {
        const noteText = 'I just read your note: "' + state.dailyLetter + '"';
        state.chatHistory.push({ role: 'user', text: noteText });
        state.letterOpen = false;
        state.activeTab = 'chat';
        render();
        triggerAiResponse(noteText);
      });
    }

    const tabView = document.getElementById('tab-view');
    if (state.activeTab === 'home') renderHomeTab(tabView, t, userName);
    if (state.activeTab === 'chat') renderChatTab(tabView, t, userName);
    if (state.activeTab === 'journal') renderJournalTab(tabView, userName);
    if (state.activeTab === 'learn') renderLearnTab(tabView);
    if (state.activeTab === 'themes') renderThemesTab(tabView, userName);
  }

  // 9. TAB VIEWS
  function renderHomeTab(container, t, userName) {
    const moods = [
      { label: '☁️ foggy', reset: 'drink one glass of cold water & rest your eyes for 2 mins' },
      { label: '🌊 overwhelmed', reset: 'exhale slowly 4 times—nothing needs to be solved this second' },
      { label: '🪫 low-battery', reset: 'lower your to-do list to just 1 tiny gentle thing today' },
      { label: '🌷 soft & calm', reset: 'save this peaceful moment in a folded journal letter' },
      { label: '✨ hopeful', reset: 'write a future "open when..." encouragement note to yourself' },
    ];

    const moodButtons = moods
      .map((m) => '<button class="pill mood-btn" data-mood="' + m.label + '" data-reset="' + m.reset + '">' + m.label + '</button>')
      .join('');

    const receiptHtml = state.lastReceipt
      ? '<div class="receipt">' +
          '<div style="text-align:center; border-bottom:1px dashed #a8a29e; padding-bottom:6px; margin-bottom:8px;">' +
            '<strong>AURACARE POCKET RECEIPT</strong><br/>' +
            new Date().toLocaleDateString() + ' • FOR ' + escapeHtml(userName.toUpperCase()) +
          '</div>' +
          '<p>MOOD LOGGED: ' + state.lastReceipt.mood + '</p>' +
          '<p>SUGGESTED RESET: ' + state.lastReceipt.reset + '</p>' +
          '<p style="margin-top:6px;">' + t.name.toUpperCase() + ' SAYS: "' + escapeHtml(t.affirmations[0](userName)) + '"</p>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="card" style="text-align:center;">' +
        '<div class="washi-tape"></div>' +
        '<h2 class="serif" style="font-size:1.5rem; font-style:italic;">daily affirmation jar</h2>' +
        '<p style="font-size:0.8rem; opacity:0.7; margin-bottom:6px;">tap the jar to pull a letter from ' + t.name + '</p>' +
        '<button id="jar-trigger" class="jar-btn" aria-label="Shake affirmation jar">' +
          '<div class="jar-lid"></div>' +
          '<div class="star-slips">' +
            '<span class="slip" style="transform:rotate(12deg)"></span>' +
            '<span class="slip" style="transform:rotate(-8deg)"></span>' +
            '<span class="slip" style="transform:rotate(25deg)"></span>' +
            '<span class="slip" style="transform:rotate(-15deg)"></span>' +
            '<span class="slip" style="transform:rotate(6deg)"></span>' +
          '</div>' +
        '</button>' +
        '<p style="font-size:0.75rem; opacity:0.65;">corner plant growth: ' + state.plantLeaves + ' leaves 🌱</p>' +
      '</div>' +
      '<div class="card">' +
        '<h3 class="serif" style="font-size:1.35rem; font-style:italic; margin-bottom:4px;">mood receipt check-in</h3>' +
        '<p style="font-size:0.8rem; opacity:0.7; margin-bottom:12px;">how is your energy right now, ' + escapeHtml(userName) + '?</p>' +
        '<div style="display:flex; flex-wrap:wrap; gap:8px;">' + moodButtons + '</div>' +
        receiptHtml +
      '</div>' +
      '<div class="card">' +
        '<h3 class="serif" style="font-size:1.3rem; font-style:italic; margin-bottom:8px;">cozy soundscape mixer</h3>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
          '<button id="snd-rain" class="pill ' + (state.soundPlaying === 'rain' ? 'active' : '') + '">🌧️ soft rain</button>' +
          '<button id="snd-brown" class="pill ' + (state.soundPlaying === 'brown' ? 'active' : '') + '">🔥 warm hearth</button>' +
        '</div>' +
      '</div>';

    document.getElementById('jar-trigger').addEventListener('click', (e) => {
      e.currentTarget.classList.add('shaking');
      setTimeout(() => {
        const pool = t.affirmations;
        state.dailyLetter = pool[Math.floor(Math.random() * pool.length)](userName);
        state.letterOpen = false;
        state.plantLeaves += 1;
        saveState();
        render();
      }, 450);
    });

    document.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lastReceipt = { mood: btn.dataset.mood, reset: btn.dataset.reset };
        state.plantLeaves += 1;
        saveState();
        render();
      });
    });

    document.getElementById('snd-rain').addEventListener('click', () => toggleAmbientSound('rain'));
    document.getElementById('snd-brown').addEventListener('click', () => toggleAmbientSound('brown'));
  }

  function renderChatTab(container, t, userName) {
    if (state.chatHistory.length === 0) {
      state.chatHistory.push({ role: 'ai', text: t.greeting(userName) });
    }

    const messagesHtml = state.chatHistory
      .map((m) => '<div class="msg ' + (m.role === 'user' ? 'user' : 'ai') + '">' + escapeHtml(m.text) + '</div>')
      .join('');

    container.innerHTML =
      '<div class="card">' +
        '<div style="display:flex; align-items:center; gap:10px; padding-bottom:12px; border-bottom:1px solid var(--border); margin-bottom:12px;">' +
          
