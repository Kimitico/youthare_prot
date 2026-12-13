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

test('сообщение наставнику без цифр (нет телефонов) и на нужном языке', () => {
  const o = opps[0];
  const ru = calc.buildMessage('ru', 'Караганда', 'IT и связь', o);
  const kk = calc.buildMessage('kk', 'Қарағанды', 'IT және байланыс', o);
  assert.ok(ru.startsWith('Здравствуйте'));
  assert.ok(kk.startsWith('Сәлеметсіз бе'));
  assert.ok(!/\d{5,}/.test(ru) && !/\d{5,}/.test(kk));
});

console.log('\n' + passed + ' тестов пройдено');
