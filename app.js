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
      testNote: 'Бұл жолдар — демонстрациялық мысал. Ұйымдар расталған бос орын да, жұмыс ұсынысы да емес: атауында «(тест)» тұр. Жалақы ауқымы да мысал үшін берілген.',
      actionDemo: 'Хабарламадағы ұйым демонстрациялық, атауында «(тест)» бар. Бұл бос орынға жауап та, жұмысқа шақыру да емес.',
      focus: 'Бағыт',
      steps: 'Лауазымдар',
      ahead: 'Қайда өсу',
      range: 'Демонстрациялық жалақы ауқымы',
      talk: 'Хабарлама дайындау',
      actionTitle: 'Telegram-ға хабарлама',
      actionText: 'Төмендегі мәтін дайын, бірақ әлі жіберілмеген. Жеке дерек жоқ. Батырма оны көшіріп, үйлестірушінің чатын ашады. Telegram-да мәтінді қойып, жіберуді өзіңіз басасыз.',
      actionLimit: 'Бұл байланыс сұрауы, расталған жазылу емес. Маман жауап беретініне және кеңес өтетініне кепілдік жоқ.',
      copyOpen: 'Telegram-да жалғастыру',
      copied: 'Хабарлама көшірілді, Telegram ашылды. Мәтінді чатқа қойып жіберіңіз. Жібермейінше сұрау кетпейді.',
      copiedClosed: 'Хабарлама көшірілді. Браузер Telegram-ды ашпады: оны өзіңіз ашып, мәтінді чатқа қойып жіберіңіз.',
      copyFail: 'Көшіру болмады, Telegram ашылды. Жоғарыдағы мәтінді белгілеп көшіріңіз де, чатқа өзіңіз жіберіңіз.',
      copyFailClosed: 'Көшіру болмады, браузер Telegram-ды да ашпады. Жоғарыдағы мәтінді белгілеп, үйлестірушінің чатына өзіңіз жіберіңіз.',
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
      testNote: 'Эти пути — демонстрационные примеры. Организации не являются подтверждёнными вакансиями или предложениями о работе: в названии стоит «(тест)». Вилка зарплаты тоже приведена для примера.',
      actionDemo: 'Организация в сообщении демонстрационная, в названии стоит «(тест)». Это не отклик на вакансию и не предложение о работе.',
      focus: 'Направление',
      steps: 'Должности',
      ahead: 'Куда расти',
      range: 'Демонстрационная вилка',
      talk: 'Подготовить сообщение',
      actionTitle: 'Сообщение в Telegram',
      actionText: 'Текст ниже уже составлен, но ещё не отправлен. Личных данных в нём нет. Кнопка копирует его и открывает чат координатора. В чате вставьте сообщение и отправьте его сами.',
      actionLimit: 'Это запрос на связь, а не подтверждённая запись. Ответ специалиста и консультация не гарантируются.',
      copyOpen: 'Продолжить в Telegram',
      copied: 'Сообщение скопировано, Telegram открыт. Вставьте текст в чат и отправьте. Пока вы не отправили, запрос не ушёл.',
      copiedClosed: 'Сообщение скопировано. Браузер не открыл Telegram: откройте его сами, вставьте текст в чат и отправьте.',
      copyFail: 'Скопировать не удалось, Telegram открыт. Выделите текст выше, скопируйте и отправьте его в чат сами.',
      copyFailClosed: 'Скопировать не удалось, и браузер не открыл Telegram. Выделите текст выше и отправьте его в чат координатора сами.',
      again: 'Посчитать для другой сферы',
      sum: ' ₸'
    }
  };

  var state = { lang: 'kk', screen: 'start', sphere: null, homeHousing: 'own', cityHousing: 'rent', opp: null, copyState: null };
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

  function go(screen) {
    if (screen !== 'action') state.copyState = null;
    state.screen = screen;
    render();
    window.scrollTo(0, 0);
  }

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
      function bit(label, value) {
        if (!value) return '';
        return '<p><span class="k">' + label + ':</span> ' + esc(name(value)) + '</p>';
      }
      var cards = list.map(function (o, i) {
        return '<div class="card path"><span class="badge">' + t('testBadge') + '</span>' +
          '<h3>' + esc(name(o.role)) + '</h3><p class="muted">' + esc(name(o.org)) + '</p>' +
          bit(t('focus'), o.focus) + bit(t('steps'), o.steps) + bit(t('ahead'), o.ahead) +
          '<p>' + t('range') + ': ' + money(o.from) + ' – ' + money(o.to) + '</p>' +
          '<button class="btn" data-opp="' + i + '">' + t('talk') + '</button></div>';
      }).join('');
      return '<h2>' + t('pathsTitle')(esc(name(sector))) + '</h2>' +
        '<p class="note warn">' + t('testNote') + '</p>' + cards +
        '<button class="btn secondary" data-go="result">' + t('back') + '</button>';
    },

    action: function () {
      progress(4);
      var sector = S.sectors.filter(function (s) { return s.id === state.sphere; })[0];
      var msg = C.buildMessage(state.lang, name(S.home), name(sector), state.opp);
      var statusText = state.copyState ? t(state.copyState) : '';
      return '<h2>' + t('actionTitle') + '</h2><p>' + t('actionText') + '</p>' +
        '<div class="msg" id="msg">' + esc(msg) + '</div>' +
        '<p class="note warn">' + t('actionDemo') + '</p>' +
        '<p class="note warn">' + t('actionLimit') + '</p>' +
        '<button class="btn" id="copyOpen">' + t('copyOpen') + '</button>' +
        '<p id="copyStatus" class="status" role="status"' + (statusText ? '' : ' hidden') + '>' + esc(statusText) + '</p>' +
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

  // Синхронно, внутри нажатия: иначе браузер запрещает и копирование, и новое окно.
  function copyNow(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('button');
    if (!el) return;
    if (el.dataset.lang) return setLang(el.dataset.lang);
    if (el.dataset.go) return go(el.dataset.go);
    if (el.dataset.opp !== undefined) {
      state.copyState = null;
      state.opp = C.opportunitiesFor(OPPS, state.sphere)[Number(el.dataset.opp)];
      return go('action');
    }
    if (el.id === 'copyOpen') {
      var status = document.getElementById('copyStatus');
      var text = document.getElementById('msg').textContent;
      var copied = copyNow(text);
      var popup = window.open('https://t.me/' + CFG.curatorTelegram, '_blank', 'noopener');
      function show(ok) {
        state.copyState = ok ? (popup ? 'copied' : 'copiedClosed') : (popup ? 'copyFail' : 'copyFailClosed');
        status.hidden = false;
        status.textContent = t(state.copyState);
      }
      if (copied || !(navigator.clipboard && window.isSecureContext)) return show(copied);
      navigator.clipboard.writeText(text).then(function () { show(true); }, function () { show(false); });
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
