// РЕАЛЬНЫЕ данные из открытых источников. Дата среза: 12.12.2026.
// Перед сдачей откройте каждую ссылку и сверьте цифры.
window.MEKEN_STATS = {
  updated: '2026-12-12',
  home: { id: 'karaganda', ru: 'Караганда', kk: 'Қарағанды' },
  city: { id: 'astana', ru: 'Астана', kk: 'Астана' },

  // Среднемесячная номинальная зарплата одного работника, III квартал 2026, до налогов
  nationalAvg: 463834,
  regionAvg: { karaganda: 440057, astana: 605243 },

  // Средняя аренда 1-комнатной квартиры на 28.10.2026
  rent1room: { karaganda: 160000, astana: 240000 },

  // national — средняя по виду деятельности по Казахстану, III квартал 2026.
  // exactSalary — среднемесячная зарплата 2026 из middle-stat.xlsx, лист «Лист1».
  // home — Карагандинская область (столбец BC), city — г. Астана (столбец DE).
  // Строки: it 17, mining 9, industry 10, build 13, finance 18, health 24, edu 23.
  // Квартал и месяц внутри года в таблице не указаны. Единица на листе: теңге.
  // Без учёта малых предприятий. Пересчёт по интервалам с шагом 5 тыс. тенге.
  sectors: [
    { id: 'it',       ru: 'IT и связь',                kk: 'IT және байланыс',   national: 844985, exactSalary: { home: 390294, city: 754825 } },
    { id: 'mining',   ru: 'Горнодобыча',               kk: 'Тау-кен өндірісі',   national: 995297, exactSalary: { home: 633434, city: 787500 } },
    { id: 'industry', ru: 'Производство, инженерия',   kk: 'Өндіріс, инженерия', national: 599500, exactSalary: { home: 492543, city: 542500 } },
    { id: 'build',    ru: 'Строительство',             kk: 'Құрылыс',            national: 597396, exactSalary: { home: 477108, city: 579375 } },
    { id: 'finance',  ru: 'Финансы',                   kk: 'Қаржы',              national: 974773, exactSalary: { home: 395900, city: 932070 } },
    { id: 'health',   ru: 'Медицина',                  kk: 'Медицина',           national: 345170, exactSalary: { home: 289508, city: 335070 } },
    { id: 'edu',      ru: 'Образование',               kk: 'Білім беру',         national: 306979, exactSalary: { home: 274892, city: 366631 } }
  ],

  sources: [
    { what: 'Зарплата по стране и по видам деятельности, III кв. 2026',
      who: 'Бюро национальной статистики', url: 'https://stat.gov.kz/api/iblock/element/522881/file/ru/' },
    { what: 'Зарплата финансового сектора, III кв. 2026 (данные БНС)',
      who: '24.kz', url: 'https://24.kz/ru/news/social/811197-skolko-zarabatyvayut-kazakhstantsy-nazvany-otrasli-s-samymi-vysokimi-zarplatami' },
    { what: 'Зарплата по регионам (Астана, Карагандинская обл.), III кв. 2026 (данные БНС)',
      who: 'finratings.kz', url: 'https://finratings.kz/news/17958-gde-v-kazakhstane-bolshe-zarabatyvaiut-i-v-kakikh-regionakh-obestsenivaiutsia-zarplaty/' },
    { what: 'Аренда 1-комнатной квартиры, 28.10.2026 (данные Krisha.kz)',
      who: 'NUR.KZ', url: 'https://www.nur.kz/nurfin/economy/2449230-kak-izmenilis-ceny-na-arendnoe-zhile-v-kazahstane/' },
    { what: 'Среднемесячная заработная плата по видам экономической деятельности, Карагандинская область и г. Астана, 2026, тенге в месяц. Квартал и месяц внутри года не указаны. Без учета малых предприятий, занимающихся предпринимательской деятельностью. Данные пересчитаны на основе интервальных рядов с шагом 5 тыс.тенге. Лист «Лист1».',
      who: 'middle-stat.xlsx', url: 'middle-stat.xlsx' }
  ]
};
