/* SisuMind homepage — client-side language switching (zh / en / fi).
   Markup carries data-i18n, data-i18n-html and data-i18n-aria keys; this file
   holds the dictionaries and applies them. Chinese is the fallback, so the page
   still reads correctly if this script never runs. */
(function () {
  'use strict';

  var DICT = {
    zh: {
      meta_title: 'SisuMind — Building with Nordic clarity',
      meta_desc: 'Building resilient software and intelligent tools with Nordic clarity. SisuMind 打造芬兰语学习产品 Finnish Learn。',
      og_locale: 'zh_CN',

      aria_brand: 'SisuMind 首页',
      aria_nav: '主导航',
      aria_lang: '语言',
      aria_hero_art: '芬兰湖畔夜色与极光插画',

      nav_product: '产品',
      nav_about: '关于',
      nav_personal: '关于我',

      hero_eyebrow: '以清晰愿景，打造长期价值',
      hero_title: '给好奇心一点<br><em>慢慢生长</em>的空间。',
      hero_statement: 'Building resilient software and intelligent tools with Nordic clarity.',
      hero_lead: 'SisuMind 是一个面向长期发展的产品组织，致力于打造坚韧的软件与智能工具。Finnish Learn 是我们的第一个主打产品，让芬兰语学习成为每天都愿意打开的小小练习。',
      hero_cta: '开始学芬兰语',
      hero_link: '看看它是怎么做的',
      hero_note: '免登录 · 浏览器本地保存 · 手机电脑都能学',
      hero_art_label1: '01 / CURRENT PROJECT',
      hero_art_label2: 'FINLAND, IN YOUR OWN RHYTHM',
      hero_caption_b: '芬兰语，慢慢来',
      hero_caption_small: '一词一画，边学边练',

      kicker: '主打产品 <span>01</span>',
      status: '持续打磨中',
      product_desc: '一款为芬兰语自学者制作的轻量学习网页。看图记词、分级练习、听音辨词，也可以随时回到错词本复习。打开就能学，不需要注册账号。',
      f1_title: '一词一画',
      f1_desc: '在图鉴里浏览近千个芬兰语词条，让新词和画面一起留下印象。',
      f2_title: '循序练习',
      f2_desc: '从认词到听写，分成短小步骤。一次只学一组，按自己的节奏继续。',
      f3_title: '进度归你',
      f3_desc: '学习记录保存在当前设备。可导出、导入进度，不依赖账号和云端。',
      product_cta: '去 Finnish Learn 看看',

      studio_eyebrow: 'ABOUT SISUMIND',
      studio_title: '以清晰愿景，<br>打造长期价值。',
      studio_p1: 'SisuMind 是我创建的 GitHub 组织，承载着一个长期愿景：以北欧式的清晰与坚韧，打造可靠的软件和有用的智能工具。',
      studio_p2: '我们从 Finnish Learn 开始，持续探索值得投入的产品方向，并期待将这份愿景发展成更完整的创业项目。',
      studio_link: '在 GitHub 关注后续',

      games_eyebrow: 'Play · 小游戏',
      games_title: '休闲一刻',
      games_lead: '两个在浏览器里直接玩的小游戏。不用注册账号，进度保存在当前设备。',
      chess_title: '星星棋局 · 国际象棋',
      chess_desc: '四档电脑棋手，可以人机对战，也可以双人同屏轮流走。带走法提示、将军提示和棋谱回看。',
      chess_foot: '免登录 · 本机保存',
      sudoku_title: '慢慢来 · 数独练习',
      sudoku_desc: '分档关卡按顺序解锁，记录每一关的用时，每关提示有次数上限。适合安静地想一会儿。',
      sudoku_foot: '免登录 · 本机保存',
      game_go: '开始',

      other_eyebrow: 'ALSO FROM SISUMIND',
      other_title: '还有一些正在探索的方向',
      quant_desc: 'Rust 与 Python 构建的事件驱动量化交易系统',

      contact_eyebrow: 'GET IN TOUCH',
      contact_title: '有问题、建议或合作想法？',
      contact_desc: '欢迎来信聊聊，一起把有价值的想法变成产品。',

      footer_note: '小步迭代，认真做好每一件事。',
      footer_contact: '联系我 ↗'
    },

    en: {
      meta_title: 'SisuMind — Building with Nordic clarity',
      meta_desc: 'Building resilient software and intelligent tools with Nordic clarity. SisuMind makes Finnish Learn, a lightweight way to learn Finnish.',
      og_locale: 'en_US',

      aria_brand: 'SisuMind home',
      aria_nav: 'Main navigation',
      aria_lang: 'Language',
      aria_hero_art: 'Illustration of a Finnish lakeside at night under the aurora',

      nav_product: 'Products',
      nav_about: 'About',
      nav_personal: 'About me',

      hero_eyebrow: 'Building long-term value with a clear vision',
      hero_title: 'Give curiosity<br>a little room<br>to <em>grow slowly</em>.',
      hero_statement: 'Building resilient software and intelligent tools with Nordic clarity.',
      hero_lead: 'SisuMind is a product organization built for the long term, making resilient software and useful intelligent tools. Finnish Learn is our first product — a small daily practice you will actually want to open.',
      hero_cta: 'Start learning Finnish',
      hero_link: 'See how it is built',
      hero_note: 'No sign-up · saved in your browser · phone and desktop',
      hero_art_label1: '01 / CURRENT PROJECT',
      hero_art_label2: 'FINLAND, IN YOUR OWN RHYTHM',
      hero_caption_b: 'Finnish, at your own pace',
      hero_caption_small: 'One word, one picture — learn as you practise',

      kicker: 'Featured product <span>01</span>',
      status: 'In active development',
      product_desc: 'A lightweight learning page for people teaching themselves Finnish. Learn words from pictures, practise by level, listen and recognise, and come back to your mistake book whenever you like. Open it and start — no account needed.',
      f1_title: 'Picture-first words',
      f1_desc: 'Browse almost a thousand Finnish entries, each with its own illustration, so a new word stays in your memory together with an image.',
      f2_title: 'Practise in steps',
      f2_desc: 'From recognising a word to writing it from dictation, split into short steps. One small set at a time, at your own pace.',
      f3_title: 'Your progress is yours',
      f3_desc: 'Your learning record stays on this device. Export and import it freely — no account, no cloud.',
      product_cta: 'Take a look at Finnish Learn',

      studio_eyebrow: 'ABOUT SISUMIND',
      studio_title: 'Clear vision,<br>long-term value.',
      studio_p1: 'SisuMind is a GitHub organization I created to carry a long-term vision: building reliable software and useful intelligent tools with Nordic clarity and resilience.',
      studio_p2: 'We start with Finnish Learn and keep exploring directions worth investing in, hoping to grow this vision into a fuller startup.',
      studio_link: 'Follow along on GitHub',

      games_eyebrow: 'Play · Small games',
      games_title: 'A moment to unwind',
      games_lead: 'Two small games you can play right in the browser. No account, and your progress stays on this device.',
      chess_title: 'Star Chess · Chess game',
      chess_desc: 'Four computer opponents. Play against the machine or take turns with a friend on one screen, with legal-move hints, check warnings and move history.',
      chess_foot: 'No sign-up · saved locally',
      sudoku_title: 'Slowly · Sudoku practice',
      sudoku_desc: 'Levels unlock in order, each one records your time, and hints are limited per level. Good for thinking quietly for a while.',
      sudoku_foot: 'No sign-up · saved locally',
      game_go: 'Play',

      other_eyebrow: 'ALSO FROM SISUMIND',
      other_title: 'A few more directions we are exploring',
      quant_desc: 'An event-driven quantitative trading system built with Rust and Python',

      contact_eyebrow: 'GET IN TOUCH',
      contact_title: 'Questions, ideas or something to build together?',
      contact_desc: 'Write to us — let’s turn valuable ideas into products.',

      footer_note: 'Small steps, done carefully.',
      footer_contact: 'Contact me ↗'
    },

    fi: {
      meta_title: 'SisuMind — Pohjoismaista selkeyttä',
      meta_desc: 'Kestävää ohjelmistoa ja älykkäitä työkaluja pohjoismaisella selkeydellä. SisuMind tekee Finnish Learnista kevyen tavan oppia suomea.',
      og_locale: 'fi_FI',

      aria_brand: 'SisuMind-etusivu',
      aria_nav: 'Päävalikko',
      aria_lang: 'Kieli',
      aria_hero_art: 'Kuvitus Suomen järvenrannasta yöllä revontulien alla',

      nav_product: 'Tuotteet',
      nav_about: 'Tietoa',
      nav_personal: 'Minusta',

      hero_eyebrow: 'Pitkän aikavälin arvoa selkeällä visiolla',
      hero_title: 'Uteliaisuudelle<br>tilaa <em>kasvaa hitaasti</em>.',
      hero_statement: 'Kestävää ohjelmistoa ja älykkäitä työkaluja pohjoismaisella selkeydellä.',
      hero_lead: 'SisuMind on pitkän aikavälin tuoteorganisaatio, joka rakentaa kestävää ohjelmistoa ja hyödyllisiä älykkäitä työkaluja. Finnish Learn on ensimmäinen tuotteemme — pieni päivittäinen harjoitus, jonka haluaa oikeasti avata.',
      hero_cta: 'Aloita suomen opiskelu',
      hero_link: 'Katso, miten se on tehty',
      hero_note: 'Ei rekisteröitymistä · tallentuu selaimeen · puhelimella ja tietokoneella',
      hero_art_label1: '01 / NYKYINEN PROJEKTI',
      hero_art_label2: 'SUOMI, OMASSA RYTMISSÄSI',
      hero_caption_b: 'Suomea, verkkaisesti',
      hero_caption_small: 'Yksi sana, yksi kuva — opi samalla kun harjoittelet',

      kicker: 'Päätuote <span>01</span>',
      status: 'Kehitetään jatkuvasti',
      product_desc: 'Kevyt oppimissivu suomen kieltä itse opiskeleville. Opiskele sanoja kuvien avulla, harjoittele tasoittain, kuuntele ja tunnista, ja palaa virhesanoihisi milloin tahansa. Avaa ja aloita — tiliä ei tarvita.',
      f1_title: 'Kuva jokaiselle sanalle',
      f1_desc: 'Selaa lähes tuhatta suomenkielistä hakusanaa, jokaisella oma kuvitus, jotta uusi sana jää mieleen yhdessä kuvan kanssa.',
      f2_title: 'Harjoittele vaiheittain',
      f2_desc: 'Tunnistamisesta sanelukirjoitukseen, lyhyin askelin. Yksi pieni sarja kerrallaan, omaan tahtiin.',
      f3_title: 'Edistyminen on sinun',
      f3_desc: 'Opiskelutiedot pysyvät tällä laitteella. Voit viedä ja tuoda ne — ei tiliä, ei pilveä.',
      product_cta: 'Katso Finnish Learnia',

      studio_eyebrow: 'TIETOA SISUMINDISTA',
      studio_title: 'Selkeä visio,<br>pitkän aikavälin arvo.',
      studio_p1: 'SisuMind on perustamani GitHub-organisaatio, joka kantaa pitkän aikavälin visiota: luotettavaa ohjelmistoa ja hyödyllisiä älykkäitä työkaluja pohjoismaisella selkeydellä ja sitkeydellä.',
      studio_p2: 'Aloitamme Finnish Learnista ja tutkimme jatkuvasti suuntia, joihin kannattaa panostaa, ja toivomme kasvattavamme tästä visiosta kokonaisemman yrityksen.',
      studio_link: 'Seuraa GitHubissa',

      games_eyebrow: 'Peli · Pienet pelit',
      games_title: 'Pieni tauko',
      games_lead: 'Kaksi pientä peliä, joita voi pelata suoraan selaimessa. Ei tiliä, edistyminen tallentuu tälle laitteelle.',
      chess_title: 'Tähtishakki · Shakkipeli',
      chess_desc: 'Neljä tietokonevastustajaa. Pelaa konetta vastaan tai vuorotellen kaverin kanssa samalla näytöllä, siirtovihjeillä, shakkivaroituksilla ja pelihistorialla.',
      chess_foot: 'Ei rekisteröitymistä · tallentuu laitteelle',
      sudoku_title: 'Verkkaisesti · Sudokuharjoittelu',
      sudoku_desc: 'Tasot aukeavat järjestyksessä, jokaisen tason aika tallentuu ja vihjeillä on yläraja. Sopii rauhalliseen pohdiskeluun.',
      sudoku_foot: 'Ei rekisteröitymistä · tallentuu laitteelle',
      game_go: 'Aloita',

      other_eyebrow: 'MYÖS SISUMINDILTA',
      other_title: 'Muutama muu suunta, jota tutkimme',
      quant_desc: 'Tapahtumapohjainen kvantitatiivinen kaupankäyntijärjestelmä Rustilla ja Pythonilla',

      contact_eyebrow: 'OTA YHTEYTTÄ',
      contact_title: 'Kysymyksiä, ideoita tai yhteistyötä?',
      contact_desc: 'Kirjoita meille — tehdään arvokkaista ideoista tuotteita.',

      footer_note: 'Pieniä askeleita, huolella tehtynä.',
      footer_contact: 'Ota yhteyttä ↗'
    }
  };

  var HTML_LANG = { zh: 'zh-CN', en: 'en', fi: 'fi' };
  var LABELS = { zh: '中文', en: 'English', fi: 'Suomi' };
  var SUPPORTED = ['zh', 'en', 'fi'];
  var STORE_KEY = 'sisumind-lang';

  function readStore() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }

  function writeStore(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function detect() {
    var q = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (e) { q = null; }
    if (q && SUPPORTED.indexOf(q) !== -1) return { lang: q, explicit: true };

    var saved = readStore();
    if (saved && SUPPORTED.indexOf(saved) !== -1) return { lang: saved, explicit: false };

    var nav = (navigator.language || 'zh').toLowerCase();
    if (nav.indexOf('en') === 0) return { lang: 'en', explicit: false };
    if (nav.indexOf('fi') === 0) return { lang: 'fi', explicit: false };
    return { lang: 'zh', explicit: false };
  }

  function setMeta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute('content', value);
  }

  function apply(lang) {
    var d = DICT[lang];
    if (!d) return;

    document.documentElement.setAttribute('lang', HTML_LANG[lang]);
    document.title = d.meta_title;
    setMeta('name', 'description', d.meta_desc);
    setMeta('property', 'og:title', d.meta_title);
    setMeta('property', 'og:description', d.meta_desc);
    setMeta('property', 'og:locale', d.og_locale);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (d[key] != null) nodes[i].textContent = d[key];
    }

    nodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < nodes.length; j++) {
      var hkey = nodes[j].getAttribute('data-i18n-html');
      if (d[hkey] != null) nodes[j].innerHTML = d[hkey];
    }

    nodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < nodes.length; k++) {
      var akey = nodes[k].getAttribute('data-i18n-aria');
      if (d[akey] != null) nodes[k].setAttribute('aria-label', d[akey]);
    }

    var current = document.querySelector('[data-lang-current]');
    if (current) current.textContent = LABELS[lang] || lang;

    var options = document.querySelectorAll('.lang-list [role="option"]');
    for (var b = 0; b < options.length; b++) {
      var on = options[b].getAttribute('data-lang') === lang;
      options[b].setAttribute('aria-selected', on ? 'true' : 'false');
    }
  }

  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* file:// or unsupported — ignore */ }
  }

  function select(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    apply(lang);
    writeStore(lang);
    syncUrl(lang);
  }

  function initMenu() {
    var root = document.querySelector('[data-lang-menu]');
    if (!root) return;

    var trigger = root.querySelector('.lang-trigger');
    var list = root.querySelector('.lang-list');
    var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
    if (!trigger || !list || !options.length) return;

    function isOpen() { return trigger.getAttribute('aria-expanded') === 'true'; }

    function selectedIndex() {
      for (var i = 0; i < options.length; i++) {
        if (options[i].getAttribute('aria-selected') === 'true') return i;
      }
      return 0;
    }

    function focusOption(i) { options[i].focus(); }

    // Keep the list inside the viewport: it opens under the trigger's left edge,
    // and flips to the right edge when there is not enough room on the right.
    function place() {
      var edge = 12;
      list.classList.remove('align-right');
      var rect = list.getBoundingClientRect();
      if (rect.right > window.innerWidth - edge) {
        list.classList.add('align-right');
        rect = list.getBoundingClientRect();
      }
      if (rect.left < edge) list.classList.remove('align-right');
    }

    function open(moveFocus) {
      list.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      place();
      if (moveFocus) focusOption(selectedIndex());
    }

    function close(restoreFocus) {
      list.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus();
    }

    trigger.addEventListener('click', function (e) {
      if (isOpen()) { close(true); return; }
      // detail === 0 means keyboard-initiated (or scripted) click, so move focus
      // into the list; a real mouse click leaves focus on the trigger.
      open(e.detail === 0);
    });

    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open(true);
      }
    });

    options.forEach(function (opt, i) {
      opt.addEventListener('click', function () {
        select(opt.getAttribute('data-lang'));
        close(true);
      });

      opt.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k === 'ArrowDown') { e.preventDefault(); focusOption((i + 1) % options.length); }
        else if (k === 'ArrowUp') { e.preventDefault(); focusOption((i - 1 + options.length) % options.length); }
        else if (k === 'Home') { e.preventDefault(); focusOption(0); }
        else if (k === 'End') { e.preventDefault(); focusOption(options.length - 1); }
        else if (k === 'Enter' || k === ' ') {
          e.preventDefault();
          select(opt.getAttribute('data-lang'));
          close(true);
        } else if (k === 'Escape') { e.preventDefault(); close(true); }
        else if (k === 'Tab') { close(false); }
      });
    });

    document.addEventListener('click', function (e) {
      if (isOpen() && !root.contains(e.target)) close(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) close(true);
    });

    window.addEventListener('resize', function () {
      if (isOpen()) place();
    });
  }

  function init() {
    var picked = detect();
    apply(picked.lang);
    if (picked.explicit) {
      writeStore(picked.lang);
      syncUrl(picked.lang);
    }
    initMenu();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
