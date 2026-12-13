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

  // Средняя зарплата по видам деятельности по Казахстану, III квартал 2026
  sectors: [
    { id: 'it',       ru: 'IT и связь',                kk: 'IT және байланыс',             national: 844985 },
    { id: 'mining',   ru: 'Горнодобыча',               kk: 'Тау-кен өндірісі',             national: 995297 },
    { id: 'industry', ru: 'Производство, инженерия',   kk: 'Өндіріс, инженерия',           national: 599500 },
    { id: 'build',    ru: 'Строительство',             kk: 'Құрылыс',                      national: 597396 },
    { id: 'finance',  ru: 'Финансы',                   kk: 'Қаржы',                        national: 974773 },
    { id: 'health',   ru: 'Медицина',                  kk: 'Медицина',                     national: 345170 },
    { id: 'edu',      ru: 'Образование',               kk: 'Білім беру',                   national: 306979 }
  ],

  sources: [
    { what: 'Зарплата по стране и по видам деятельности, III кв. 2026',
      who: 'Бюро национальной статистики', url: 'https://stat.gov.kz/api/iblock/element/522881/file/ru/' },
    { what: 'Зарплата финансового сектора, III кв. 2026 (данные БНС)',
      who: '24.kz', url: 'https://24.kz/ru/news/social/811197-skolko-zarabatyvayut-kazakhstantsy-nazvany-otrasli-s-samymi-vysokimi-zarplatami' },
    { what: 'Зарплата по регионам (Астана, Карагандинская обл.), III кв. 2026 (данные БНС)',
      who: 'finratings.kz', url: 'https://finratings.kz/news/17958-gde-v-kazakhstane-bolshe-zarabatyvaiut-i-v-kakikh-regionakh-obestsenivaiutsia-zarplaty/' },
    { what: 'Аренда 1-комнатной квартиры, 28.10.2026 (данные Krisha.kz)',
      who: 'NUR.KZ', url: 'https://www.nur.kz/nurfin/economy/2449230-kak-izmenilis-ceny-na-arendnoe-zhile-v-kazahstane/' }
  ]
};
