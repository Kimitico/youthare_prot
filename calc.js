// Логика продукта: оценка зарплаты по сфере и сравнение «дом или большой город».
// Работает и в браузере (window.MekenCalc), и в Node (для тестов).
(function (root) {
  'use strict';

  // Оценка средней зарплаты сферы в регионе:
  // средняя по сфере в стране × (средняя по региону / средняя по стране).
  // Это приближение: БНС публикует сферы по стране, а не по каждому региону.
  function estimateSalary(nationalSector, regionAvg, nationalAvg) {
    if (!(nationalSector > 0) || !(regionAvg > 0) || !(nationalAvg > 0)) {
      throw new Error('salary inputs must be positive numbers');
    }
    return Math.round((nationalSector * regionAvg) / nationalAvg / 1000) * 1000;
  }

  // housing: 'rent' — снимает 1-комнатную; 'own' — своё жильё, у родных или общежитие (аренда 0)
  function compare(stats, sphereId, homeHousing, cityHousing) {
    var sector = null;
    for (var i = 0; i < stats.sectors.length; i++) {
      if (stats.sectors[i].id === sphereId) { sector = stats.sectors[i]; break; }
    }
    if (!sector) throw new Error('unknown sphere: ' + sphereId);

    // Точная зарплата из таблицы: home — Караганда, city — Астана.
    // Ноль, отрицательное и нечисло отбрасываем и считаем по формуле.
    function salaryFor(exactValue, regionAvg) {
      if (typeof exactValue === 'number' && exactValue > 0 && exactValue !== Infinity && exactValue === exactValue) {
        return exactValue;
      }
      return estimateSalary(sector.national, regionAvg, stats.nationalAvg);
    }

    var homeId = stats.home.id, cityId = stats.city.id;
    var exact = sector.exactSalary || {};
    var home = { salary: salaryFor(exact.home, stats.regionAvg[homeId]) };
    var city = { salary: salaryFor(exact.city, stats.regionAvg[cityId]) };
    home.rent = homeHousing === 'rent' ? stats.rent1room[homeId] : 0;
    city.rent = cityHousing === 'rent' ? stats.rent1room[cityId] : 0;
    home.left = home.salary - home.rent;
    city.left = city.salary - city.rent;
    return { sector: sector, home: home, city: city, diff: home.left - city.left };
  }

  function opportunitiesFor(list, sphereId) {
    return list.filter(function (o) { return o.sphere === sphereId; }).slice(0, 3);
  }

  // Сообщение наставнику: без имени, телефона и других персональных данных
  function buildMessage(lang, homeName, sectorName, opp) {
    if (lang === 'kk') {
      return 'Сәлеметсіз бе! Мен Мекен қосымшасы арқылы жазып отырмын. ' +
        homeName + 'дағы «' + sectorName + '» саласы туралы білгім келеді. ' +
        '«' + opp.role.kk + '» рөлі бойынша маманмен 15 минут онлайн сөйлесуге бола ма? ' +
        '(' + opp.org.kk + ')';
    }
    return 'Здравствуйте! Пишу через приложение «Мекен». Хочу узнать о сфере «' + sectorName +
      '» в городе ' + homeName + '. Можно 15 минут поговорить онлайн со специалистом по роли «' +
      opp.role.ru + '»? (' + opp.org.ru + ')';
  }

  var api = { estimateSalary: estimateSalary, compare: compare,
    opportunitiesFor: opportunitiesFor, buildMessage: buildMessage };
  root.MekenCalc = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
