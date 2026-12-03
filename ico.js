/* ico.js — заменяет эмодзи в интерфейсе на аккуратные линейные иконки (Sozanda Studio).
   Подключение: <script src="/ico.js" defer></script> в любой странице. Работает и с текстом, который
   появляется позже (MutationObserver). Иконки рисуются цветом текста (currentColor), размер — 1.1em.
   Эмодзи без своей иконки просто убираются. Стрелка «→» в конце кнопки или ссылки убирается.
   Не трогает поля ввода, код, <script>/<style>; в <option> и <title> только убирает эмодзи. */
(function () {
  'use strict';
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.8-4.5 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.8z"/>',
    starFill: '<path fill="currentColor" d="m12 3 2.8 5.8 6.2.8-4.5 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.8z"/>',
    printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
    call: '<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bag: '<path d="M5.5 7h13l1 14h-15z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.01M18 14.5v.01"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3v3l4 6-4 6v3M16 3v3l-4 6 4 6v3"/>',
    alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17v.01"/>',
    sparkle: '<path d="m12 3 1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-2 0-1.4-1.3-1.9-.2-3 1-1 2-.5 3.2-.5A4 4 0 0 0 21 11.5C21 6.8 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    utensils: '<path d="M5 3v5a2 2 0 0 0 4 0V3M7 3v18M17 21V3c-2 0-3.5 2-3.5 6v3H17"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>',
    like: '<path d="M7 10v11H4V10z"/><path d="m7 10 4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.6 7A2 2 0 0 1 17.4 21H7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-7M3 20h18"/>',
    flame: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 3 3 3 0-3 .5-5 1-8z"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C10 4 6 4 6 6.5S12 8 12 8s6 1 6-1.5S14 4 12 8z"/>',
    swap: '<path d="M4 8h15l-3-3M20 16H5l3 3"/>',
    home: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12h11.2L21 7H6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    megaphone: '<path d="M3 10v4h4l8 5V5l-8 5z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    external: '<path d="M7 17 17 7M9 7h8v8"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v14M16 5v14"/>',
    store: '<path d="m4 9 1-5h14l1 5M4 9v11h16V9M4 9h16M10 20v-6h4v6"/>',
    ring: '<circle cx="12" cy="15" r="6"/><path d="M9 4h6l-2 5h-2z"/>',
    coffee: '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    cake: '<path d="M4 12h16v8H4z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0M12 8v4M12 5v.01"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 13h8v6H8z"/>',
    send: '<path d="m3 11 18-8-8 18-2-8z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8 20 19M8.5 16 20 5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
    anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0 0 14 0M8 10h8"/>',
    wine: '<path d="M8 3h8l-1 7a3 3 0 0 1-6 0z"/><path d="M12 13v8M8 21h8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
    bolt: '<path fill="currentColor" stroke="none" d="M13.5 2 4 14h7l-1.5 8L20 10h-7z"/>',
    ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
    dot: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>'
  };
  // эмодзи → иконка; null — убрать
  var M = {
    '🔍': 'search', '🔎': 'search', '📷': 'camera', '📸': 'camera', '★': 'starFill', '⭐': 'starFill', '☆': 'star',
    '🖨': 'printer', '✓': 'check', '✔': 'check', '☑': 'checkCircle', '✅': 'checkCircle', '✕': 'x', '✖': 'x', '❌': 'x',
    '←': 'left', '↑': 'up', '↓': 'down', '↩': 'undo', '📱': 'phone', '☎': 'call', '📞': 'call',
    '👤': 'user', '👨': 'user', '👩': 'user', '👧': 'user', '♀': 'user', '♙': 'user',
    '🛍': 'bag', '👗': 'bag', '🧸': 'bag', '💄': 'bag', '💸': 'cash', '💰': 'cash', '💵': 'cash',
    '☰': 'menu', '🔔': 'bell', '🛎': 'bell', '⏳': 'hourglass', '⌛': 'hourglass', '⚠': 'alert', '🚨': 'alert',
    '✨': 'sparkle', '✦': null, '🤖': 'sparkle', '🚀': 'sparkle', '🎉': 'sparkle', '🎭': 'sparkle',
    '🎨': 'palette', '🧾': 'receipt', '📍': 'pin', '📌': 'pin', '📝': 'edit', '✏': 'edit', '✎': 'edit',
    '⚖': 'scale', '👍': 'like', '➕': 'plus', '📊': 'chart', '📈': 'chart', '🔥': 'flame',
    '↻': 'refresh', '↺': 'refresh', '🔁': 'refresh', '📋': 'clipboard', '📅': 'calendar', '🗓': 'calendar',
    '🎁': 'gift', '⇄': 'swap', '🏠': 'home', '🛋': 'home', '🛏': 'home', '🪑': 'home',
    '🔑': 'lock', '🔒': 'lock', '🔐': 'lock', '♡': 'heart', '😍': 'heart', '☺': 'heart',
    '🛒': 'cart', '🕘': 'clock', '⏰': 'clock', '🔜': 'clock', '📣': 'megaphone', '↗': 'external',
    '🚚': 'truck', '🛵': 'truck', '🛻': 'truck', '🚗': 'truck', '🚆': 'truck',
    '💳': 'card', '💬': 'chat', '✉': 'mail', '📨': 'mail', '🚫': 'ban', '⛔': 'ban',
    '🎵': 'music', '🎶': 'music', '🎬': 'film', '🏬': 'store', '🏪': 'store', '🏛': 'store',
    '💍': 'ring', '☕': 'coffee', '💼': 'briefcase', '🎂': 'cake', '💾': 'save', '✈': 'send',
    '👁': 'eye', '✂': 'scissors', '🗺': 'map', '📦': 'box', '🌊': 'anchor', '⛵': 'anchor', '🥂': 'wine',
    '🌐': 'globe', '📥': 'download', '🖼': 'image', '⚡': 'bolt', '🎟': 'ticket', '👋': null,
    '🍽': 'utensils', '🍣': 'utensils', '🥩': 'utensils', '🍰': 'cake', '🥡': 'utensils', '🌶': 'utensils',
    '🥟': 'utensils', '🍬': 'utensils', '🥐': 'utensils',
    '🔵': 'dot', '🟡': 'dot', '🔴': 'dot', '🔗': 'external', '📁': 'clipboard', '🗑': 'x'
  };
  var DOT_COLOR = { '🔵': '#2F6BFF', '🟡': '#E8B20E', '🔴': '#E0483E' };
  var RE = /([\u{1F300}-\u{1FAFF}☀-➿⭐⭕⏰-⏿←-⇿✅❌✔✖✨☑☆★☰✕✎♟♙])️?/gu;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1, NOSCRIPT: 1, svg: 1, SVG: 1, TEMPLATE: 1 };
  var STRIP_ONLY = { OPTION: 1, TITLE: 1, OPTGROUP: 1 };

  var css = document.createElement('style');
  css.textContent = '.zico{display:inline-block;width:1.1em;height:1.1em;vertical-align:-.2em;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}';
  (document.head || document.documentElement).appendChild(css);

  function svg(name, ch) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'zico');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = P[name];
    if (DOT_COLOR[ch]) s.style.color = DOT_COLOR[ch];
    return s;
  }
  function interactive(el) { return el && el.closest && el.closest('button,a,[role=button],.btn,label'); }
  function cleanText(t) { return t.replace(RE, function (m, c) { return c === '→' ? m : ''; }).replace(/\s+→\s*$/, '').replace(/\s{2,}/g, ' '); }

  function fixText(node) {
    var t = node.data;
    var parent = node.parentNode;
    if (!parent || !t) return;
    RE.lastIndex = 0;
    if (!RE.test(t)) return;
    for (var el = parent; el && el !== document.body; el = el.parentNode) {
      if (SKIP[el.nodeName] || el.isContentEditable || (el.hasAttribute && el.hasAttribute('data-noico'))) return;
    }
    if (STRIP_ONLY[parent.nodeName]) { node.data = cleanText(t); return; }
    var inBtn = interactive(parent);
    var frag = document.createDocumentFragment(), last = 0;
    RE.lastIndex = 0;
    var m;
    while ((m = RE.exec(t))) {
      var ch = m[1];
      var before = t.slice(last, m.index);
      last = m.index + m[0].length;
      if (ch === '→') {
        var rest = t.slice(last);
        if (inBtn && !/\S/.test(rest)) { frag.appendChild(document.createTextNode(before.replace(/\s+$/, ''))); last = t.length; break; }
        frag.appendChild(document.createTextNode(before + m[0]));
        continue;
      }
      if (before) frag.appendChild(document.createTextNode(before));
      var name = M[ch];
      if (name) frag.appendChild(svg(name, ch));
      else if (name === null || !(ch in M)) { /* убрать эмодзи без иконки */ if (!before && /^\s/.test(t.slice(last))) last++; }
    }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    parent.replaceChild(frag, node);
  }
  function fixAttrs(el) {
    ['placeholder', 'title', 'aria-label', 'alt'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v) { RE.lastIndex = 0; if (RE.test(v)) el.setAttribute(a, cleanText(v).trim()); }
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    fixAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), list = [], n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) list.push(n); else fixAttrs(n); }
    list.forEach(fixText);
  }
  var busy = false;
  function run(muts) {
    if (busy) return;
    busy = true;
    try {
      if (!muts) walk(document.body);
      else muts.forEach(function (m) {
        if (m.type === 'characterData') fixText(m.target);
        else if (m.type === 'attributes') fixAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
      RE.lastIndex = 0;
      if (RE.test(document.title)) document.title = cleanText(document.title).trim();
    } finally { busy = false; }
  }
  function start() {
    run();
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'] });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
