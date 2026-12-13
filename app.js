// Интерфейс: 4 экрана, без регистрации и без отправки данных на сервер.
(function () {
  'use strict';
  var S = window.MEKEN_STATS, OPPS = window.MEKEN_OPPORTUNITIES, CFG = window.MEKEN_CONFIG, C = window.MekenCalc;
  var app = document.getElementById('app');

  var T = {
    kk: {
      startTitle: 'Қарағандыға оралу керек пе? Болжаммен емес, цифрмен шешіңіз',
      startText: 'Қарағандыда сіздің салаңызда қанша төлейді, пәтерден кейін қанша қалады және кіммен сөйлесуге болады — 2 минутта.',
      startNote: 'Тіркелу жоқ. Атыңыз бен телефоныңыз сұралмайды.',
      start: 'Бастау',
      profileTitle: 'Өзіңіз туралы',
      sphere: 'Салаңыз',
      homeHousing: 'Қарағандыда қай жерде тұрар едіңіз?',
      cityHousing: 'Астанада қай жерде тұрасыз?',
      rent: '1 бөлмелі пәтер жалдаймын',
      ownHome: 'Өз үйім немесе туыстарымда',
      ownCity: 'Жатақхана, өз үйім немесе туыстарымда',
      calc: 'Есептеу',
      choose: 'Салаңызды таңдаңыз',
      resultTitle: 'Қарағанды мен Астана: ақшамен',
      salary: 'Орташа жалақы (салықтан бұрын)',
      rentRow: 'Пәтер ақысы',
      left: 'Қолда қалады',
      more: function (n, city) { return city + 'да айына ≈ ' + n + ' көбірек қалады'; },
      equal: 'Екі қалада қолда қалатын сома шамамен бірдей',
      resultNote: 'Жалақы — бағалау: ел бойынша сала жалақысы × өңірдің орташа жалақысы / ел бойынша орташа. Нақты ұсыныс өзгеше болуы мүмкін.',
      miningNote: 'Тау-кен өндірісі негізінен Қарағанды облысында, Астанада ондай жұмыс аз — Астана бағанын сақтықпен қараңыз.',
      neutral: 'Кету де — қалыпты таңдау. Біздің мақсат — шешімді нақты мүмкіндіктерге сүйеніп қабылдау.',
      sources: 'Дереккөздер',
      toPaths: 'Қарағандыдағы 3 жол',
      back: 'Артқа',
      pathsTitle: function (s) { return 'Қарағандыдағы жолдар: ' + s; },
      testBadge: 'Тестілік дерек',
      testNote: 'Бұл ұйымдар — демонстрацияға арналған тестілік деректер. Пилотта нақты ұйымдармен ауыстырылады.',
      range: 'Жалақы ауқымы',
      talk: '15 минут сөйлесуге жазылу',
      actionTitle: 'Маманмен сөйлесуге жазылу',
      actionText: 'Хабарлама дайын. Ол жоба үйлестірушісіне барады, ол сізді Қарағандыдағы маманмен байланыстырады. Хабарламада жеке деректер жоқ.',
      copyOpen: 'Көшіру және Telegram-ды ашу',
      copied: 'Хабарлама көшірілді. Telegram-да чатқа қойып, жіберіңіз.',
      copyFail: 'Көшіру мүмкін болмады: хабарламаны белгілеп, қолмен көшіріңіз.',
      again: 'Басқа салаға қайта есептеу',
      sum: ' ₸'
    },
    ru: {
      startTitle: 'Возвращаться в Караганду? Решайте по цифрам, а не по догадкам',
      startText: 'Сколько платят в вашей сфере в Караганде, сколько остаётся после аренды и с кем можно поговорить — за 2 минуты.',
      startNote: 'Без регистрации. Имя и телефон не спрашиваем.',
      start: 'Начать',
      profileTitle: 'О вас',
      sphere: 'Ваша сфера',
      homeHousing: 'Где бы вы жили в Караганде?',
      cityHousing: 'Где вы живёте в Астане?',
      rent: 'Снимаю 1-комнатную квартиру',
      ownHome: 'Своё жильё или у родных',
      ownCity: 'Общежитие, своё жильё или у родных',
      calc: 'Посчитать',
      choose: 'Выберите сферу',
      resultTitle: 'Караганда и Астана: в деньгах',
      salary: 'Средняя зарплата (до налогов)',
      rentRow: 'Аренда',
      left: 'Остаётся на руках',
      more: function (n, city) { return 'В городе ' + city + ' остаётся ≈ на ' + n + ' больше в месяц'; },
      equal: 'В обоих городах на руках остаётся примерно одинаково',
      resultNote: 'Зарплата — оценка: средняя по сфере в стране × средняя по региону / средняя по стране. Реальное предложение может отличаться.',
      miningNote: 'Горнодобыча сосредоточена в Карагандинской области, в Астане такой работы мало — к столбцу «Астана» относитесь осторожно.',
      neutral: 'Уехать — тоже нормальный выбор. Наша цель — чтобы решение опиралось на реальные возможности.',
      sources: 'Источники',
      toPaths: '3 пути в Караганде',
      back: 'Назад',
      pathsTitle: function (s) { return 'Пути в Караганде: ' + s; },
      testBadge: 'Тестовые данные',
      testNote: 'Эти организации — тестовые данные для демонстрации. В пилоте заменяются реальными.',
      range: 'Вилка зарплаты',
      talk: 'Записаться на разговор 15 минут',
      actionTitle: 'Запись на разговор со специалистом',
      actionText: 'Сообщение готово. Оно уходит координатору проекта, который свяжет вас со специалистом в Караганде. В сообщении нет личных данных.',
      copyOpen: 'Скопировать и открыть Telegram',
      copied: 'Сообщение скопировано. Вставьте его в чат Telegram и отправьте.',
      copyFail: 'Не удалось скопировать: выделите сообщение и скопируйте вручную.',
      again: 'Посчитать для другой сферы',
      sum: ' ₸'
    }
  };

  var state = { lang: 'kk', screen: 'start', sphere: null, homeHousing: 'own', cityHousing: 'rent', opp: null };
  try { var saved = localStorage.getItem('meken-lang'); if (saved === 'ru' || saved === 'kk') state.lang = saved; } catch (e) {}

  function t(key) { return T[state.lang][key]; }
  function money(n) { return Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ') + t('sum'); }
  function minus(n) { return n > 0 ? '−' + money(n) : money(0); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function name(o) { return o[state.lang]; }

  function setLang(l) {
    state.lang = l;
    try { localStorage.setItem('meken-lang', l); } catch (e) {}
    document.documentElement.lang = l;
    render();
  }

  function go(screen) { state.screen = screen; render(); window.scrollTo(0, 0); }

  function progress(n) {
    var bars = document.querySelectorAll('.steps span');
    for (var i = 0; i < bars.length; i++) bars[i].className = i < n ? 'on' : '';
  }

  function radio(nameAttr, value, label, checked) {
    return '<label class="opt"><input type="radio" name="' + nameAttr + '" value="' + value + '"' +
      (checked ? ' checked' : '') + '> ' + esc(label) + '</label>';
  }

  var screens = {
    start: function () {
      progress(1);
      return '<h1>' + t('startTitle') + '</h1><p>' + t('startText') + '</p>' +
        '<p class="muted">' + t('startNote') + '</p>' +
        '<button class="btn" data-go="profile">' + t('start') + '</button>';
    },

    profile: function () {
      progress(2);
      var spheres = S.sectors.map(function (s) { return radio('sphere', s.id, name(s), state.sphere === s.id); }).join('');
      return '<h2>' + t('profileTitle') + '</h2><form id="pf">' +
        '<fieldset><legend>' + t('sphere') + '</legend>' + spheres + '</fieldset>' +
        '<fieldset><legend>' + t('homeHousing') + '</legend>' +
          radio('home', 'own', t('ownHome'), state.homeHousing === 'own') +
          radio('home', 'rent', t('rent'), state.homeHousing === 'rent') + '</fieldset>' +
        '<fieldset><legend>' + t('cityHousing') + '</legend>' +
          radio('city', 'rent', t('rent'), state.cityHousing === 'rent') +
          radio('city', 'own', t('ownCity'), state.cityHousing === 'own') + '</fieldset>' +
        '<p id="err" class="muted" hidden role="alert"></p>' +
        '<button class="btn" type="submit">' + t('calc') + '</button>' +
        '<button class="btn secondary" type="button" data-go="start">' + t('back') + '</button></form>';
    },

    result: function () {
      progress(3);
      var r = C.compare(S, state.sphere, state.homeHousing, state.cityHousing);
      var homeN = name(S.home), cityN = name(S.city);
      var verdict = Math.abs(r.diff) < 20000 ? t('equal')
        : t('more')(money(Math.abs(r.diff)), r.diff > 0 ? homeN : cityN);
      var src = S.sources.map(function (s) {
        return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.who) + '</a> — ' + esc(s.what) + '</li>';
      }).join('');
      return '<h2>' + t('resultTitle') + '</h2><div class="card">' +
        '<p class="muted">' + esc(name(r.sector)) + '</p>' +
        '<table><thead><tr><th></th><th>' + homeN + '</th><th>' + cityN + '</th></tr></thead><tbody>' +
        '<tr><td>' + t('salary') + '</td><td>' + money(r.home.salary) + '</td><td>' + money(r.city.salary) + '</td></tr>' +
        '<tr><td>' + t('rentRow') + '</td><td>' + minus(r.home.rent) + '</td><td>' + minus(r.city.rent) + '</td></tr>' +
        '<tr class="total"><td>' + t('left') + '</td><td>' + money(r.home.left) + '</td><td>' + money(r.city.left) + '</td></tr>' +
        '</tbody></table><p class="verdict">' + verdict + '</p></div>' +
        '<p class="note">' + t('resultNote') + '</p>' +
        (r.sector.id === 'mining' ? '<p class="note">' + t('miningNote') + '</p>' : '') +
        '<p class="note">' + t('neutral') + '</p>' +
        '<button class="btn" data-go="paths">' + t('toPaths') + '</button>' +
        '<button class="btn secondary" data-go="profile">' + t('back') + '</button>' +
        '<details class="note" style="margin-top:16px"><summary>' + t('sources') + ' (' + S.updated + ')</summary><ul>' + src + '</ul></details>';
    },

    paths: function () {
      progress(3);
      var sector = S.sectors.filter(function (s) { return s.id === state.sphere; })[0];
      var list = C.opportunitiesFor(OPPS, state.sphere);
      var cards = list.map(function (o, i) {
        return '<div class="card path"><span class="badge">' + t('testBadge') + '</span>' +
          '<h3>' + esc(name(o.role)) + '</h3><p class="muted">' + esc(name(o.org)) + '</p>' +
          '<p>' + t('range') + ': ' + money(o.from) + ' – ' + money(o.to) + '</p>' +
          '<button class="btn" data-opp="' + i + '">' + t('talk') + '</button></div>';
      }).join('');
      return '<h2>' + t('pathsTitle')(esc(name(sector))) + '</h2>' +
        '<p class="note">' + t('testNote') + '</p>' + cards +
        '<button class="btn secondary" data-go="result">' + t('back') + '</button>';
    },

    action: function () {
      progress(4);
      var sector = S.sectors.filter(function (s) { return s.id === state.sphere; })[0];
      var msg = C.buildMessage(state.lang, name(S.home), name(sector), state.opp);
      return '<h2>' + t('actionTitle') + '</h2><p>' + t('actionText') + '</p>' +
        '<div class="msg" id="msg">' + esc(msg) + '</div>' +
        '<p id="copyStatus" class="muted" role="status"></p>' +
        '<button class="btn" id="copyOpen">' + t('copyOpen') + '</button>' +
        '<button class="btn secondary" data-go="paths">' + t('back') + '</button>' +
        '<button class="btn secondary" data-go="profile">' + t('again') + '</button>' +
        '<p class="note" style="margin-top:16px">' + t('neutral') + '</p>';
    }
  };

  function render() {
    var langBtns = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < langBtns.length; i++) langBtns[i].setAttribute('aria-pressed', langBtns[i].dataset.lang === state.lang);
    if ((state.screen === 'result' || state.screen === 'paths') && !state.sphere) state.screen = 'profile';
    if (state.screen === 'action' && !state.opp) state.screen = 'paths';
    app.innerHTML = screens[state.screen]();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('button');
    if (!el) return;
    if (el.dataset.lang) return setLang(el.dataset.lang);
    if (el.dataset.go) return go(el.dataset.go);
    if (el.dataset.opp !== undefined) {
      state.opp = C.opportunitiesFor(OPPS, state.sphere)[Number(el.dataset.opp)];
      return go('action');
    }
    if (el.id === 'copyOpen') {
      var status = document.getElementById('copyStatus');
      copyText(document.getElementById('msg').textContent)
        .then(function () { status.textContent = t('copied'); })
        .catch(function () { status.textContent = t('copyFail'); })
        .then(function () { window.open('https://t.me/' + CFG.curatorTelegram, '_blank', 'noopener'); });
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.name === 'sphere') { var err = document.getElementById('err'); if (err) err.hidden = true; }
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'pf') return;
    e.preventDefault();
    var f = new FormData(e.target);
    if (!f.get('sphere')) {
      var err = document.getElementById('err');
      err.textContent = t('choose'); err.hidden = false;
      return;
    }
    state.sphere = f.get('sphere');
    state.homeHousing = f.get('home');
    state.cityHousing = f.get('city');
    go('result');
  });

  document.documentElement.lang = state.lang;
  render();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
