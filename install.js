'use strict';
(() => {
  const button = document.querySelector('#installBtn');
  const help = document.querySelector('#installHelp');
  const standalone = matchMedia('(display-mode: standalone)');
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const hosted = location.protocol === 'https:' ||
    (location.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname));
  const copy = {
    en: {
      label: 'Install app',
      iosTitle: 'Add to your iPhone',
      iosIntro: 'Safari installs the game on your Home Screen, and it opens full screen like an app.',
      iosSteps: [
        'Open this link in Safari, not inside another app.',
        'Tap the Share button (the square with an arrow) in the toolbar.',
        'Choose Add to Home Screen, then tap Add.',
        'Open the game from the new icon on your Home Screen.'
      ],
      ios: 'Open the Share menu, choose Add to Home Screen, then tap Add.',
      other: 'Open your browser menu and look for Install app or Add to Home screen. If you opened the link inside another app, open it in your browser first.',
      ok: 'Got it'
    },
    ar: {
      label: 'ثبّت التطبيق',
      iosTitle: 'ضيفها على الآيفون',
      iosIntro: 'سفاري بيضيف اللعبة على الشاشة الرئيسية، وهتفتح بشاشة كاملة زي أي تطبيق.',
      iosSteps: [
        'افتح اللينك في سفاري، مش جوّه تطبيق تاني.',
        'اضغط زرار المشاركة (المربع اللي فيه سهم لفوق) في الشريط تحت.',
        'اختار «إضافة إلى الشاشة الرئيسية»، وبعدين اضغط «إضافة».',
        'افتح اللعبة من الأيقونة اللي ظهرت على الشاشة الرئيسية.'
      ],
      ios: 'من قائمة المشاركة، اختار «إضافة إلى الشاشة الرئيسية» واضغط «إضافة».',
      other: 'من قائمة المتصفح، اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». لو فاتح اللينك جوّه تطبيق تاني، افتحه في المتصفح الأول.',
      ok: 'تمام'
    }
  };
  let promptEvent;
  let installed = false;
  let sheet = null;

  function text() {
    return document.documentElement.lang === 'ar' ? copy.ar : copy.en;
  }

  function buildSheet() {
    if (sheet) return sheet;
    sheet = document.createElement('div');
    sheet.className = 'dlg';
    sheet.id = 'installSheet';
    sheet.hidden = true;
    sheet.innerHTML =
      '<div class="dlg-card" role="dialog" aria-modal="true" aria-labelledby="installSheetTitle">' +
        '<h2 class="dlg-title" id="installSheetTitle"></h2>' +
        '<p class="dlg-text" id="installSheetText"></p>' +
        '<ol class="install-steps" id="installSteps"></ol>' +
        '<div class="dlg-actions"><button type="button" class="btn primary" id="installSheetOk"></button></div>' +
      '</div>';
    sheet.addEventListener('click', event => { if (event.target === sheet) closeSheet(); });
    sheet.querySelector('#installSheetOk').addEventListener('click', closeSheet);
    document.body.appendChild(sheet);
    return sheet;
  }

  function fillSheet() {
    if (!sheet) return;
    const t = text();
    sheet.querySelector('#installSheetTitle').textContent = t.iosTitle;
    sheet.querySelector('#installSheetText').textContent = t.iosIntro;
    const list = sheet.querySelector('#installSteps');
    list.innerHTML = '';
    t.iosSteps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      list.appendChild(li);
    });
    sheet.querySelector('#installSheetOk').textContent = t.ok;
  }

  function openSheet() {
    buildSheet();
    fillSheet();
    sheet.hidden = false;
    const ok = sheet.querySelector('#installSheetOk');
    if (ok) { try { ok.focus(); } catch (_) {} }
  }

  function closeSheet() {
    if (sheet) sheet.hidden = true;
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sheet && !sheet.hidden) closeSheet();
  });

  function refresh() {
    const isStandalone = installed || standalone.matches || navigator.standalone === true;
    const t = text();
    button.hidden = !hosted || isStandalone;
    button.textContent = t.label;
    help.textContent = isIOS ? t.ios : t.other;
    if (button.hidden) help.hidden = true;
    button.setAttribute('aria-expanded', String(!help.hidden));
    if (sheet && !sheet.hidden) fillSheet();
  }

  window.addEventListener('beforeinstallprompt', event => {
    if (!hosted) return;
    event.preventDefault();
    promptEvent = event;
    refresh();
  });

  button.addEventListener('click', async () => {
    if (promptEvent) {
      const event = promptEvent;
      promptEvent = undefined;
      try {
        const choice = await event.prompt();
        if (choice && choice.outcome === 'accepted') installed = true;
        help.hidden = true;
      } catch (_) { help.hidden = false; }
    } else if (isIOS) {
      openSheet();
      return;
    } else {
      help.hidden = !help.hidden;
    }
    refresh();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    promptEvent = undefined;
    refresh();
  });

  standalone.addEventListener?.('change', refresh);
  new MutationObserver(refresh).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  refresh();
  if (hosted && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Ludo offline setup failed:', error));
  }
})();
