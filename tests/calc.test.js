// Тесты логики: node tests/calc.test.js
const assert = require('assert');
const calc = require('../calc.js');

global.window = {};
require('../data/stats.js');
require('../data/opportunities.js');
const stats = window.MEKEN_STATS;
const opps = window.MEKEN_OPPORTUNITIES;

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok  ' + name); }

test('оценка зарплаты пропорциональна региону', () => {
  // 844 985 × 440 057 / 463 834 ≈ 801 666 → округление до тысяч
  assert.strictEqual(calc.estimateSalary(844985, 440057, 463834), 802000);
});

test('ошибка при нулевых или пустых данных', () => {
  assert.throws(() => calc.estimateSalary(0, 440057, 463834));
  assert.throws(() => calc.estimateSalary(844985, undefined, 463834));
});

test('аренда учитывается только при выборе «снимаю»', () => {
  const r = calc.compare(stats, 'it', 'own', 'rent');
  assert.strictEqual(r.home.rent, 0);
  assert.strictEqual(r.city.rent, 240000);
  assert.strictEqual(r.home.left, r.home.salary);
  assert.strictEqual(r.diff, r.home.left - r.city.left);
});

test('при аренде в обоих городах разница меньше разницы зарплат', () => {
  const r = calc.compare(stats, 'it', 'rent', 'rent');
  assert.ok(Math.abs(r.diff) < Math.abs(r.home.salary - r.city.salary));
});

test('неизвестная сфера даёт ошибку', () => {
  assert.throws(() => calc.compare(stats, 'cosmos', 'rent', 'rent'));
});

test('для каждой сферы есть ровно 3 пути', () => {
  stats.sectors.forEach(s => assert.strictEqual(calc.opportunitiesFor(opps, s.id).length, 3, s.id));
});

test('все пути помечены как тестовые', () => {
  opps.forEach(o => assert.ok(o.org.ru.includes('(тест)') && o.org.kk.includes('(тест)'), o.org.ru));
});

test('у каждого пути есть направление, должности и перспектива на двух языках', () => {
  opps.forEach(o => {
    ['focus', 'steps', 'ahead'].forEach(key => {
      assert.ok(o[key] && o[key].ru && o[key].kk, o.role.ru + ' ' + key);
      assert.ok(o[key].ru.trim().length > 20 && o[key].kk.trim().length > 20, o.role.ru + ' ' + key);
    });
  });
});

function statsWith(sectorPatch) {
  return {
    home: { id: 'karaganda' },
    city: { id: 'astana' },
    nationalAvg: 463834,
    regionAvg: { karaganda: 440057, astana: 605243 },
    rent1room: { karaganda: 160000, astana: 240000 },
    sectors: [Object.assign({ id: 'it', national: 844985 }, sectorPatch)]
  };
}

test('точная зарплата Караганды подставляется вместо оценки', () => {
  const estimatedCity = calc.estimateSalary(844985, 605243, 463834);
  const r = calc.compare(statsWith({ exactSalary: { home: 390294 } }), 'it', 'rent', 'own');
  assert.strictEqual(r.home.salary, 390294);
  assert.strictEqual(r.city.salary, estimatedCity);
  assert.strictEqual(r.home.rent, 160000);
  assert.strictEqual(r.city.rent, 0);
  assert.strictEqual(r.home.left, 390294 - 160000);
});

test('точная зарплата Астаны подставляется вместо оценки', () => {
  const estimatedHome = calc.estimateSalary(844985, 440057, 463834);
  const r = calc.compare(statsWith({ exactSalary: { city: 754825 } }), 'it', 'own', 'rent');
  assert.strictEqual(r.home.salary, estimatedHome);
  assert.strictEqual(r.city.salary, 754825);
  assert.strictEqual(r.home.rent, 0);
  assert.strictEqual(r.city.rent, 240000);
  assert.strictEqual(r.city.left, 754825 - 240000);
});

test('обе точные зарплаты используются одновременно', () => {
  const r = calc.compare(statsWith({ exactSalary: { home: 111111, city: 222222.5 } }), 'it', 'rent', 'rent');
  assert.strictEqual(r.home.salary, 111111);
  assert.strictEqual(r.city.salary, 222222.5);
  assert.strictEqual(r.home.left, 111111 - 160000);
  assert.strictEqual(r.city.left, 222222.5 - 240000);
  assert.strictEqual(r.diff, r.home.left - r.city.left);

  const fromFile = {
    it: [390294, 754825],
    mining: [633434, 787500],
    industry: [492543, 542500],
    build: [477108, 579375],
    finance: [395900, 932070],
    health: [289508, 335070],
    edu: [274892, 366631]
  };
  Object.keys(fromFile).forEach((id) => {
    const live = calc.compare(stats, id, 'own', 'own');
    assert.strictEqual(live.home.salary, fromFile[id][0], id + ' home');
    assert.strictEqual(live.city.salary, fromFile[id][1], id + ' city');
    assert.strictEqual(live.home.left, fromFile[id][0], id + ' left');
    assert.strictEqual(live.city.rent, 0, id + ' rent');
  });
});

test('без exactSalary остаётся оценка по формуле', () => {
  const home = calc.estimateSalary(844985, 440057, 463834);
  const city = calc.estimateSalary(844985, 605243, 463834);
  const r = calc.compare(statsWith({}), 'it', 'own', 'own');
  assert.strictEqual(r.home.salary, home);
  assert.strictEqual(r.city.salary, city);
});

test('ноль, отрицательная и некорректная точная зарплата не используются', () => {
  const home = calc.estimateSalary(844985, 440057, 463834);
  const city = calc.estimateSalary(844985, 605243, 463834);
  [0, -390294, NaN, Infinity, '390294', null, undefined].forEach((bad) => {
    const r = calc.compare(statsWith({ exactSalary: { home: bad, city: bad } }), 'it', 'own', 'own');
    assert.strictEqual(r.home.salary, home, String(bad));
    assert.strictEqual(r.city.salary, city, String(bad));
  });
  const mixed = calc.compare(statsWith({ exactSalary: { home: 0, city: 754825 } }), 'it', 'own', 'own');
  assert.strictEqual(mixed.home.salary, home);
  assert.strictEqual(mixed.city.salary, 754825);
});

test('сообщение наставнику без цифр (нет телефонов) и на нужном языке', () => {
  const o = opps[0];
  const ru = calc.buildMessage('ru', 'Караганда', 'IT и связь', o);
  const kk = calc.buildMessage('kk', 'Қарағанды', 'IT және байланыс', o);
  assert.ok(ru.startsWith('Здравствуйте'));
  assert.ok(kk.startsWith('Сәлеметсіз бе'));
  assert.ok(!/\d{5,}/.test(ru) && !/\d{5,}/.test(kk));
});

console.log('\n' + passed + ' тестов пройдено');
