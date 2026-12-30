/* Обучающая программа по книге «Шарх ‘Акида ахль ас-Сунна ва-ль-Джама‘а» шейха Ибн ‘Усаймина.
   Движок: на основе qawaid-class (группы с кодом, очки, рейтинг, панель учителя, SRS).
   Содержание уроков — content/*.json (указатель — content/index.json). Пока URL Supabase не задан, работает демо-режим. */
'use strict';
const CFG = { url: 'https://api.darulmaarif.ru', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjIwMDAwMDAwMDB9.00lodS8B7xvdCUJ8Nr7HgBuWmBN4bYIpKtJlO_eP8OU', vapid: '' };   // Self-hosted Supabase на Beget VPS
const DEMO = !CFG.url || new URLSearchParams(location.search).has('demo');   // ?demo — пробный режим: данные только в браузере
const COURSES = [
  { id: 'aqida', title: 'Шарх ‘Акида', sub: 'вероубеждение ахль ас-Сунна', ar: 'شَرْحُ عَقِيدَةِ أَهْلِ السُّنَّةِ وَالجَمَاعَةِ' },
  { id: 'muthla', title: 'Шарх аль-Кава‘ид аль-Мусля', sub: 'правила имён и атрибутов Аллаха', ar: 'شَرْحُ القَوَاعِدِ المُثْلَى' },
  { id: 'tawhid', title: 'Аль-Кауль аль-Муфид', sub: 'шарх на «Китаб ат-Таухид»', ar: 'القَوْلُ المُفِيدُ عَلَى كِتَابِ التَّوْحِيدِ' },
  { id: 'wasitiyya', title: 'Шарх аль-‘Акида аль-Васитийя', sub: 'вероубеждение Ибн Таймийи', ar: 'شَرْحُ العَقِيدَةِ الوَاسِطِيَّةِ' },
  { id: 'hamawiyya', title: 'Шарх Фатх Рабб аль-Барийя', sub: 'тальхис «аль-Хамавийи»', ar: 'شَرْحُ فَتْحِ رَبِّ البَرِيَّةِ بِتَلْخِيصِ الحَمَوِيَّةِ' },
];
const LEVELS = [
  { n: 1, c: 'aqida', num: 1, title: 'Часть 1. Введения (комментатора и автора)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 19–46)', file: 'content/part1.json' },
  { n: 2, c: 'aqida', num: 2, title: 'Часть 2. Вера в Аллаха: господство, поклонение, имена и атрибуты', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 47–59)', file: 'content/part2.json' },
  { n: 3, c: 'aqida', num: 3, title: 'Часть 3. Аят аль-Курси: построчное разъяснение', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 59–68)', file: 'content/part3.json' },
  { n: 4, c: 'aqida', num: 4, title: 'Часть 4. Пользы из Аята аль-Курси (1–19)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 68–85)', file: 'content/part4.json' },
  { n: 5, c: 'aqida', num: 5, title: 'Часть 5. Имена Аллаха в суре «аль-Хашр» (59:22–24)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 86–107)', file: 'content/part5.json' },
  { n: 6, c: 'aqida', num: 6, title: 'Часть 6. Владычество Аллаха, отрицание подобия, слух, зрение и ключи небес и земли', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 108–128)', file: 'content/part6.json' },
  { n: 7, c: 'aqida', num: 7, title: 'Часть 7. Пропитание живых существ и всеохватное знание Аллаха', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 128–145)', file: 'content/part7.json' },
  { n: 8, c: 'aqida', num: 8, title: 'Часть 8. Речь Всевышнего Аллаха и Благородный Коран', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 145–164)', file: 'content/part8.json' },
  { n: 9, c: 'aqida', num: 9, title: 'Часть 9. Возвышенность Всевышнего Аллаха Сущностью и атрибутами', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 164–179)', file: 'content/part9.json' },
  { n: 10, c: 'aqida', num: 10, title: 'Часть 10. Вознесение (аль-истива) Всевышнего Аллаха над Троном', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 180–197)', file: 'content/part10.json' },
  { n: 11, c: 'aqida', num: 11, title: 'Часть 11. Сопутствие (аль-ма‘ийя) Аллаха, нисхождение к нижнему небу и пришествие', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 197–217)', file: 'content/part11.json' },
  { n: 12, c: 'aqida', num: 12, title: 'Часть 12. Воля Всевышнего Аллаха (бытийная и шариатская) и мудрость Его предопределений', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 218–227)', file: 'content/part12.json' },
  { n: 13, c: 'aqida', num: 13, title: 'Часть 13. Любовь, довольство, неприязнь и гнев Всевышнего Аллаха', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 228–246)', file: 'content/part13.json' },
  { n: 14, c: 'aqida', num: 14, title: 'Часть 14. Лик, две Руки, Пальцы и два Глаза Всевышнего Аллаха', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 247–259)', file: 'content/part14.json' },
  { n: 15, c: 'aqida', num: 15, title: 'Часть 15. Видение Всевышнего Аллаха в Последней жизни', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 260–269)', file: 'content/part15.json' },
  { n: 16, c: 'aqida', num: 16, title: 'Часть 16. Отрицаемые атрибуты, тамсиль, такйиф и обязательность манхаджа саляфов', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 269–285)', file: 'content/part16.json' },
  { n: 17, c: 'aqida', num: 17, title: 'Часть 17. Источники акыды, три ложных пути и пять великих правил', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 286–307)', file: 'content/part17.json' },
  { n: 18, c: 'aqida', num: 18, title: 'Часть 18. Вера в ангелов (второй столп веры)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 308–327)', file: 'content/part18.json' },
  { n: 19, c: 'aqida', num: 19, title: 'Часть 19. Вера в Писания (третий столп веры)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 328–344)', file: 'content/part19.json' },
  { n: 20, c: 'aqida', num: 20, title: 'Часть 20. Вера в посланников (часть 1): Нух, Мухаммад, улю-ль-‘азм и совершенство ислама', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 345–369)', file: 'content/part20.json' },
  { n: 21, c: 'aqida', num: 21, title: 'Часть 21. Вера в посланников (часть 2): Праведные халифы, достоинство уммы и права сподвижников', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 370–393)', file: 'content/part21.json' },
  { n: 22, c: 'aqida', num: 22, title: 'Часть 22. Вера в Последний день (часть 1): Воскрешение, свитки, Весы, заступничество, Водоём и Мост', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 394–417)', file: 'content/part22.json' },
  { n: 23, c: 'aqida', num: 23, title: 'Часть 23. Вера в Последний день (часть 2): Рай и Огонь, свидетельство о них и жизнь в могиле', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 418–445)', file: 'content/part23.json' },
  { n: 24, c: 'aqida', num: 24, title: 'Часть 24. Вера в предопределение (часть 1): Добро и зло, четыре ступени и взятие причин', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 446–463)', file: 'content/part24.json' },
  { n: 25, c: 'aqida', num: 25, title: 'Часть 25. Вера в предопределение (часть 2): Выбор раба, опровержение оправданий и мудрость кадара', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 463–484)', file: 'content/part25.json' },
  { n: 26, c: 'aqida', num: 26, title: 'Часть 26. Плоды этого вероубеждения (заключение книги)', book: '«Шарх Акыды Ахль ас-Сунна ва-ль-Джама‘а» Ибн Усаймина (стр. 485–524)', file: 'content/part26.json' },
  { n: 27, c: 'muthla', num: 1, title: 'Часть 1. Введение: таухид, имена Аллаха и цель книги', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 19–33)', file: 'content/part27.json' },
  { n: 28, c: 'muthla', num: 2, title: 'Часть 2. Правило 1: все имена Аллаха прекрасны (хусна)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 34–48)', file: 'content/part28.json' },
  { n: 29, c: 'muthla', num: 3, title: 'Часть 3. Правила 2 и 3: имена собственные, описания и переходность', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 49–63)', file: 'content/part29.json' },
  { n: 30, c: 'muthla', num: 4, title: 'Часть 4. Правило 4: указание имён (мутабака, тадаммун, ильтизам)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 64–88)', file: 'content/part30.json' },
  { n: 31, c: 'muthla', num: 5, title: 'Часть 5. Правило 5 (таукифийя) и Правило 6 (неисчислимость имён Аллаха)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 88–103)', file: 'content/part31.json' },
  { n: 32, c: 'muthla', num: 6, title: 'Часть 6. 99 имён из Корана и Сунны и Правило 7 (ильхад в именах Аллаха)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 104–122)', file: 'content/part32.json' },
  { n: 33, c: 'muthla', num: 7, title: 'Часть 7. Правила об атрибутах (Правила 1 и 2): совершенство атрибутов и их широта', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 123–146)', file: 'content/part33.json' },
  { n: 34, c: 'muthla', num: 8, title: 'Часть 8. Правило 3 об атрибутах: утвердительные (субутийя) и отрицаемые (сальбийя)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 147–163)', file: 'content/part34.json' },
  { n: 35, c: 'muthla', num: 9, title: 'Часть 9. Правила 4 и 5 об атрибутах: утвердительные, сущностные и действенные атрибуты', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 163–175)', file: 'content/part35.json' },
  { n: 36, c: 'muthla', num: 10, title: 'Часть 10. Правило 6 об атрибутах: очищение от тамсиля и такйифа', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 176–197)', file: 'content/part36.json' },
  { n: 37, c: 'muthla', num: 11, title: 'Часть 11. Правило 7 об атрибутах и Правило 1 о доказательствах (ч. 1)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 197–217)', file: 'content/part37.json' },
  { n: 38, c: 'muthla', num: 12, title: 'Часть 12. Правило 1 о доказательствах (ч. 2): следование Корану, Сунне и место разума', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 217–230)', file: 'content/part38.json' },
  { n: 39, c: 'muthla', num: 13, title: 'Часть 13. Правило 2 о доказательствах: оставление текстов на их внешнем смысле (захир)', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 231–242)', file: 'content/part39.json' },
  { n: 40, c: 'muthla', num: 14, title: 'Часть 14. Правило 3 о доказательствах: известность смысла, неизвестность образа и опровержение тафвида', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 243–258)', file: 'content/part40.json' },
  { n: 41, c: 'muthla', num: 15, title: 'Часть 15. Правило 4 о доказательствах (ч. 1): контекст, отрицание маджаза и опровержение тамсиля', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 259–283)', file: 'content/part41.json' },
  { n: 42, c: 'muthla', num: 16, title: 'Часть 16. Правило 4 о доказательствах (ч. 2): несостоятельность та‘тыля и его пять ложных следствий', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 284–308)', file: 'content/part42.json' },
  { n: 43, c: 'muthla', num: 17, title: 'Часть 17. Опровержение пути ашаритов и начало раздела о 15 примерах та’виля', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 309–330)', file: 'content/part43.json' },
  { n: 44, c: 'muthla', num: 18, title: 'Часть 18. Примеры 1–4: Чёрный камень, два Пальца Милостивого, «нафас» и 2:29', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 331–356)', file: 'content/part44.json' },
  { n: 45, c: 'muthla', num: 19, title: 'Часть 19. Примеры 5 и 6 (ч. 1): сопутствие Аллаха (аль-ма‘ийя) и опровержение хулюля', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 357–374)', file: 'content/part45.json' },
  { n: 46, c: 'muthla', num: 20, title: 'Часть 20. Примеры 5 и 6 (ч. 2): сопутствие Аллаха и Его возвышенность над Троном', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 375–390)', file: 'content/part46.json' },
  { n: 47, c: 'muthla', num: 21, title: 'Часть 21. Примеры 5 и 6 (ч. 3): доводы возвышенности Аллаха и разъяснение автора о сопутствии', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 391–406)', file: 'content/part47.json' },
  { n: 48, c: 'muthla', num: 22, title: 'Часть 22. Примеры 7–12: близость, «под Нашими Очами» и приближение раба к Аллаху', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 407–431)', file: 'content/part48.json' },
  { n: 49, c: 'muthla', num: 23, title: 'Часть 23. Примеры 13–15: «Наши Руки», присяга (48:10) и хадис «О сын Адама, Я болел…»', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 432–451)', file: 'content/part49.json' },
  { n: 50, c: 'muthla', num: 24, title: 'Часть 24. Заключение (ч. 1): сомнение о большинстве ашаритов и три этапа Абу аль-Хасана аль-Аш‘ари', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 452–467)', file: 'content/part50.json' },
  { n: 51, c: 'muthla', num: 25, title: 'Часть 25. Заключение (ч. 2): истина не взвешивается людьми и справедливость к учёным', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 468–481)', file: 'content/part51.json' },
  { n: 52, c: 'muthla', num: 26, title: 'Часть 26. Заключение (ч. 3): вопрос такфира и тафсика сторонников та’виля', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 482–497)', file: 'content/part52.json' },
  { n: 53, c: 'muthla', num: 27, title: 'Часть 27. Заключение (ч. 4): условия и препятствия такфира и слова Ибн Таймийи', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 498–511)', file: 'content/part53.json' },
  { n: 54, c: 'muthla', num: 28, title: 'Часть 28. Заключение (ч. 5 — финал книги): различие слова и говорящего и заключительная мольба', book: '«Шарх аль-Кава‘ид аль-Мусля» Ибн ‘Усаймина (стр. 512–526)', file: 'content/part54.json' },
  { n: 55, c: 'tawhid', num: 1, title: 'Часть 1. Китаб ат-Таухид (ч. 1): определение и три вида таухида, аяты 51:56, 16:36, 17:23 и 4:36', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 16–32)', file: 'content/part55.json' },
  { n: 56, c: 'tawhid', num: 2, title: 'Часть 2. Китаб ат-Таухид (ч. 2): десять заповедей (6:151–153), хадис Му‘аза и вопросы главы', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 32–49)', file: 'content/part56.json' },
  { n: 57, c: 'tawhid', num: 3, title: 'Часть 3. Глава о достоинстве таухида и том, какие грехи он искупает', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 50–72)', file: 'content/part57.json' },
  { n: 58, c: 'tawhid', num: 4, title: 'Часть 4. Глава о том, что воплотивший таухид войдёт в Рай без расчёта', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 73–89)', file: 'content/part58.json' },
  { n: 59, c: 'tawhid', num: 5, title: 'Часть 5. Главы о страхе перед ширком и о призыве к свидетельству «ля иляха илля Ллах»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 90–114)', file: 'content/part59.json' },
  { n: 60, c: 'tawhid', num: 6, title: 'Часть 6. Толкование таухида и свидетельства «ля иляха илля Ллах»; ношение кольца и нити', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 115–136)', file: 'content/part60.json' },
  { n: 61, c: 'tawhid', num: 7, title: 'Часть 7. Заклинания (рукья), амулеты (тамаим) и поиск благодати у деревьев или камней', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 137–163)', file: 'content/part61.json' },
  { n: 62, c: 'tawhid', num: 8, title: 'Часть 8. Жертвоприношение не Аллаху и запрет закалывать в месте жертвоприношений не Аллаху', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 164–187)', file: 'content/part62.json' },
  { n: 63, c: 'tawhid', num: 9, title: 'Часть 9. Обет (назр) не Аллаху и прибегание за защитой (исти‘аза) не к Аллаху', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 188–199)', file: 'content/part63.json' },
  { n: 64, c: 'tawhid', num: 10, title: 'Часть 10. Взывание о помощи (истигаса) и мольба (ду‘а) не к Аллаху', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 200–215)', file: 'content/part64.json' },
  { n: 65, c: 'tawhid', num: 11, title: 'Часть 11. «Неужели они приобщают в сотоварищи тех, кто ничего не творит…»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 216–231)', file: 'content/part65.json' },
  { n: 66, c: 'tawhid', num: 12, title: 'Часть 12. «Когда же страх покинет их сердца…» (величие Аллаха и трепет ангелов)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 232–248)', file: 'content/part66.json' },
  { n: 67, c: 'tawhid', num: 13, title: 'Часть 13. Заступничество (шафа‘а) и аят «Поистине, ты не ведёшь прямым путём, кого любишь»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 249–272)', file: 'content/part67.json' },
  { n: 68, c: 'tawhid', num: 14, title: 'Часть 14. Причина неверия сынов Адама — чрезмерность (гулювв) в отношении праведников', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 273–295)', file: 'content/part68.json' },
  { n: 69, c: 'tawhid', num: 15, title: 'Часть 15. Суровое предостережение тому, кто поклоняется Аллаху у могилы праведника', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 296–316)', file: 'content/part69.json' },
  { n: 70, c: 'tawhid', num: 16, title: 'Часть 16. Чрезмерность у могил праведников и защита Пророком границ таухида', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 317–343)', file: 'content/part70.json' },
  { n: 71, c: 'tawhid', num: 17, title: 'Часть 17. Поклонение идолам в части этой общины', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 344–369)', file: 'content/part71.json' },
  { n: 72, c: 'tawhid', num: 18, title: 'Часть 18. Колдовство (сихр) и разъяснение некоторых его видов', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 370–400)', file: 'content/part72.json' },
  { n: 73, c: 'tawhid', num: 19, title: 'Часть 19. Прорицатели (куххан), гадалки и снятие колдовства (нушра)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 401–421)', file: 'content/part73.json' },
  { n: 74, c: 'tawhid', num: 20, title: 'Часть 20. Суеверие (татайюр) и астрология (танджим)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 422–449)', file: 'content/part74.json' },
  { n: 75, c: 'tawhid', num: 21, title: 'Часть 21. Испрашивание дождя у звёзд (аль-истиска биль-анва’)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 450–468)', file: 'content/part75.json' },
  { n: 76, c: 'tawhid', num: 22, title: 'Часть 22. Любовь к Аллаху и страх перед Ним', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 469–499)', file: 'content/part76.json' },
  { n: 77, c: 'tawhid', num: 23, title: 'Часть 23. Упование (таваккуль), безопасность от хитрости Аллаха и терпение к предопределению', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 500–526)', file: 'content/part77.json' },
  { n: 78, c: 'tawhid', num: 24, title: 'Часть 24. Показуха (рия) и стремление к мирскому посредством деяний', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 527–544)', file: 'content/part78.json' },
  { n: 79, c: 'tawhid', num: 25, title: 'Часть 25. Подчинение учёным и правителям в запрете дозволенного и обращение за судом к тагуту', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 545–568)', file: 'content/part79.json' },
  { n: 80, c: 'tawhid', num: 26, title: 'Часть 26. Отрицание имён и атрибутов Аллаха и неблагодарность за Его милости', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 569–587)', file: 'content/part80.json' },
  { n: 81, c: 'tawhid', num: 27, title: 'Часть 27. Запрет равнять с Аллахом, клятва не Аллахом и слова «как пожелал Аллах и пожелал ты»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 588–610)', file: 'content/part81.json' },
  { n: 82, c: 'tawhid', num: 28, title: 'Часть 28. Ругание времени, титул «Судья судей» и уважение к именам Аллаха', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 611–631)', file: 'content/part82.json' },
  { n: 83, c: 'tawhid', num: 29, title: 'Часть 29. Насмешка над религией и приписывание милостей себе', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 632–655)', file: 'content/part83.json' },
  { n: 84, c: 'tawhid', num: 30, title: 'Часть 30. Имена с «‘абд» не Аллаху, Прекрасные имена Аллаха и запрет говорить «мир Аллаху»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 656–678)', file: 'content/part84.json' },
  { n: 85, c: 'tawhid', num: 31, title: 'Часть 31. Слова «прости, если пожелаешь», «мой раб», просьба ради Аллаха и ради Его Лика', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 679–702)', file: 'content/part85.json' },
  { n: 86, c: 'tawhid', num: 32, title: 'Часть 32. Слово «если бы» (ляу) и запрет ругать ветер', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 703–718)', file: 'content/part86.json' },
  { n: 87, c: 'tawhid', num: 33, title: 'Часть 33. Дурные мысли об Аллахе (занн аль-джахилия)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 719–728)', file: 'content/part87.json' },
  { n: 88, c: 'tawhid', num: 34, title: 'Часть 34. Отрицающие предопределение (ч. 1): течения, ступени кадара и асар Ибн ‘Умара', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 729–745)', file: 'content/part88.json' },
  { n: 89, c: 'tawhid', num: 35, title: 'Часть 35. Отрицающие предопределение (ч. 2): хадис ‘Убады о Пере, хукм отрицания кадара и выводы главы', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 745–757)', file: 'content/part89.json' },
  { n: 90, c: 'tawhid', num: 36, title: 'Часть 36. Изображающие живых существ (аль-мусаввирун)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 758–771)', file: 'content/part90.json' },
  { n: 91, c: 'tawhid', num: 37, title: 'Часть 37. Частые клятвы (касрат аль-хальф)', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 772–786)', file: 'content/part91.json' },
  { n: 92, c: 'tawhid', num: 38, title: 'Часть 38. Завет (зимма) Аллаха и Его Пророка; клятва именем Аллаха в требовании к Нему', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 787–809)', file: 'content/part92.json' },
  { n: 93, c: 'tawhid', num: 39, title: 'Часть 39. Запрет просить заступничества Аллаха перед творениями и защита Пророком границ таухида', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 810–822)', file: 'content/part93.json' },
  { n: 94, c: 'tawhid', num: 40, title: 'Часть 40. Финал книги: «Не оценили они Аллаха должным образом…»', book: '«Аль-Кауль аль-Муфид ‘аля Китаб ат-Таухид» Ибн ‘Усаймина (стр. 823–842)', file: 'content/part94.json' },
  { n: 95, c: 'wasitiyya', num: 1, title: 'Часть 1. Введение комментатора, три вида таухида и вступление Ибн Таймийи', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 17–40)', file: 'content/part95.json' },
  { n: 96, c: 'wasitiyya', num: 2, title: 'Часть 2. Шесть столпов веры и основы веры в имена и атрибуты Аллаха', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 41–64)', file: 'content/part96.json' },
  { n: 97, c: 'wasitiyya', num: 3, title: 'Часть 3. Без искажения, отрицания, придания образа и уподобления', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 65–88)', file: 'content/part97.json' },
  { n: 98, c: 'wasitiyya', num: 4, title: 'Часть 4. Искажение (ильхад) в именах и знамениях, неприменимость кияса и прямой путь', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 88–114)', file: 'content/part98.json' },
  { n: 99, c: 'wasitiyya', num: 5, title: 'Часть 5. Сура «аль-Ихляс», Аят аль-Курси и имена Аллаха: Первый, Последний, Живой, Знающий', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 115–140)', file: 'content/part99.json' },
  { n: 100, c: 'wasitiyya', num: 6, title: 'Часть 6. Атрибуты Знания, Могущества, Силы, Пропитания, Слуха, Зрения и Воли', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 141–164)', file: 'content/part100.json' },
  { n: 101, c: 'wasitiyya', num: 7, title: 'Часть 7. Атрибуты Любви (махабба), Милости (рахма) и Довольства (рида)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 165–191)', file: 'content/part101.json' },
  { n: 102, c: 'wasitiyya', num: 8, title: 'Часть 8. Атрибуты Гнева, Неприязни, Пришествия (маджи’) и Лика (Ваджх) Аллаха', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 192–213)', file: 'content/part102.json' },
  { n: 103, c: 'wasitiyya', num: 9, title: 'Часть 9. Атрибуты двух Рук (аль-Ядайн) и двух Глаз (аль-‘Айнайн) Аллаха', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 214–235)', file: 'content/part103.json' },
  { n: 104, c: 'wasitiyya', num: 10, title: 'Часть 10. Атрибуты Слуха, Зрения, Хитрости (макр/кайд), Прощения и Величия (‘изза)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 236–255)', file: 'content/part104.json' },
  { n: 105, c: 'wasitiyya', num: 11, title: 'Часть 11. Отрицаемые атрибуты и Вознесение (аль-истива) Аллаха над Троном', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 256–282)', file: 'content/part105.json' },
  { n: 106, c: 'wasitiyya', num: 12, title: 'Часть 12. Возвышенность Аллаха (‘улювв) и Его Сопутствие (аль-ма‘ийя)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 283–306)', file: 'content/part106.json' },
  { n: 107, c: 'wasitiyya', num: 13, title: 'Часть 13. Речь Аллаха (аль-калям) и Коран как ниспосланная несотворённая Речь Аллаха', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 306–327)', file: 'content/part107.json' },
  { n: 108, c: 'wasitiyya', num: 14, title: 'Часть 14. Видение Аллаха, роль Сунны и хадисы об атрибутах (ч. 1: нисхождение, радость, смех)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 328–354)', file: 'content/part108.json' },
  { n: 109, c: 'wasitiyya', num: 15, title: 'Часть 15. Хадисы об атрибутах (ч. 2): удивление, Стопа, Голос, возвышенность, близость и видение', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 355–379)', file: 'content/part109.json' },
  { n: 110, c: 'wasitiyya', num: 16, title: 'Часть 16. Срединность Ахль ас-Сунна, Сопутствие (аль-ма‘ийя) и Близость Аллаха', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 380–401)', file: 'content/part110.json' },
  { n: 111, c: 'wasitiyya', num: 17, title: 'Часть 17. Подлинность Речи Аллаха, видение Господа и испытание в могиле', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 402–426)', file: 'content/part111.json' },
  { n: 112, c: 'wasitiyya', num: 18, title: 'Часть 18. Великое Воскресение: собрание, Весы, свитки, расчёт, Водоём и Мост', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 427–452)', file: 'content/part112.json' },
  { n: 113, c: 'wasitiyya', num: 19, title: 'Часть 19. Вход в Рай, Заступничество (шафа‘а) и основы веры в Предопределение', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 453–474)', file: 'content/part113.json' },
  { n: 114, c: 'wasitiyya', num: 20, title: 'Часть 20. Две ступени веры в Предопределение: Знание, Запись, Воля и Сотворение деяний', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 475–501)', file: 'content/part114.json' },
  { n: 115, c: 'wasitiyya', num: 21, title: 'Часть 21. Вера (аль-иман), совершающий тяжкий грех и достоинство сподвижников (ч. 1)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 502–525)', file: 'content/part115.json' },
  { n: 116, c: 'wasitiyya', num: 22, title: 'Часть 22. Праведные халифы, семья Пророка, матери правоверных и воздержание от хулы на сподвижников', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 526–549)', file: 'content/part116.json' },
  { n: 117, c: 'wasitiyya', num: 23, title: 'Часть 23. Чудеса праведников (караматы) и практический путь Ахль ас-Сунна (Сунна, бид‘а и иджма‘)', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 550–573)', file: 'content/part117.json' },
  { n: 118, c: 'wasitiyya', num: 24, title: 'Часть 24. Повеление одобряемого, джихад с правителями, наставление, терпение и благой нрав', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 574–593)', file: 'content/part118.json' },
  { n: 119, c: 'wasitiyya', num: 25, title: 'Часть 25. Финал книги: благочестие к родителям, 73 течения, Победоносная община и заключение', book: '«Шарх аль-‘Акида аль-Васитийя» Ибн ‘Усаймина (стр. 594–612)', file: 'content/part119.json' },
  { n: 120, c: 'hamawiyya', num: 1, title: 'Часть 1. Введение, история «аль-Хамавийи» и Глава 1: что обязательно для раба в его религии', book: '«Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя» Ибн ‘Усаймина (стр. 15–44)', file: 'content/part120.json' },
  { n: 121, c: 'hamawiyya', num: 2, title: 'Часть 2. Глава 2: Послание Пророка — разъяснение истины в основах и ответвлениях религии', book: '«Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя» Ибн ‘Усаймина (стр. 45–75)', file: 'content/part121.json' },
  { n: 122, c: 'hamawiyya', num: 3, title: 'Часть 3. Глава 3 (ч. 1): Путь Ахль ас-Сунна в отношении имён и атрибутов Аллаха', book: '«Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя» Ибн ‘Усаймина (стр. 76–100)', file: 'content/part122.json' },
  { n: 123, c: 'hamawiyya', num: 4, title: 'Часть 4. Глава 3 (ч. 2): Искажение (тахриф), отрицание (та‘тыль), придание образа (такйиф), уподобление (тамсиль) и отклонение (ильхад)', book: '«Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя» Ибн ‘Усаймина (стр. 101–126)', file: 'content/part123.json' },
  { n: 124, c: 'hamawiyya', num: 5, title: 'Часть 5. Глава 4: Истинность пути саляфов и несостоятельность предпочтения пути халяфов в знании и мудрости', book: '«Шарх Фатх Рабб аль-Барийя би-тальхис аль-Хамавийя» Ибн ‘Усаймина (стр. 127–159)', file: 'content/part124.json' },
];
const LV = n => LEVELS.find(L => L.n === n);
const CR = id => COURSES.find(c => c.id === id);
const lvName = n => { const L = LV(n); return L ? L.title : 'Часть ' + n };
const VER = 1;

/* ===== утилиты ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isAr = s => /[؀-ۿ]/.test(s) && !/[a-zа-яё]/i.test(s);
const arw = s => esc(s).replace(/([؀-؋؍-ۿ][؀-؋؍-ۿً-ْ .…"]*[؀-؋؍-ۿً-ْ])/g, '<span class="ar inl">$1</span>');
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' });
const addDays = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10) };
const GOALS = [10, 15, 20, 30];
let tt; const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200) };
const fail = e => { console.error(e); toast(e?.message || 'Ошибка. Попробуйте ещё раз') };
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c) };

/* ===== оформление: тема, режим и шрифты (хранится в браузере) ===== */
const THEMES = [['indigo', 'Индиго', '#2f2a9e', '#ffbf2e'], ['emerald', 'Изумруд', '#0f6e56', '#e8b84a'], ['sand', 'Песок', '#993c1d', '#f2c14e'], ['sea', 'Синева', '#185fa5', '#ffbf2e'], ['garnet', 'Гранат', '#8e2a4b', '#f0b84a'], ['night', 'Ночь и золото', '#1f2433', '#e3b94a']];
const TMODES = [['auto', 'Как в системе'], ['light', 'Светлая'], ['dark', 'Тёмная']];
const TFONTS = [
  ['manrope', 'Обычный', 'Manrope · по умолчанию', 'Manrope,system-ui,sans-serif', ''],
  ['literata', 'Книжный', 'Literata', "'Literata',Georgia,serif", 'Literata:wght@400;600;700'],
  ['ptserif', 'Академический', 'PT Serif', "'PT Serif',Georgia,serif", 'PT+Serif:wght@400;700'],
  ['golos', 'Спокойный', 'Golos Text', "'Golos Text',system-ui,sans-serif", 'Golos+Text:wght@400;600;700']
];
const ARFONTS = [
  ['amiri', 'Amiri', 'Amiri,serif', ''],
  ['scheh', 'Scheherazade', "'Scheherazade New',serif", 'Scheherazade+New:wght@400;700'],
  ['noto', 'Noto Naskh', "'Noto Naskh Arabic',serif", 'Noto+Naskh+Arabic:wght@400;700']
];
const FSIZES = [['md', 'Обычный'], ['lg', 'Крупнее'], ['xl', 'Большой']];
const _loadedFonts = new Set();
function loadFont(spec) {
  if (!spec || _loadedFonts.has(spec)) return;
  _loadedFonts.add(spec);
  const lk = document.createElement('link');
  lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=' + spec + '&display=swap';
  document.head.appendChild(lk);
}
const TH = (() => {
  let t = 'night', m = 'light', f = 'manrope', af = 'amiri', fs = 'md';
  try { t = localStorage.getItem('theme') || t; m = localStorage.getItem('theme_mode') || m; f = localStorage.getItem('font_ru') || f; af = localStorage.getItem('font_ar') || af; fs = localStorage.getItem('font_sz') || fs } catch (e) { }
  if (!THEMES.some(x => x[0] === t)) t = 'night';
  if (!TMODES.some(x => x[0] === m)) m = 'light';
  if (!TFONTS.some(x => x[0] === f)) f = 'manrope';
  if (!ARFONTS.some(x => x[0] === af)) af = 'amiri';
  if (!FSIZES.some(x => x[0] === fs)) fs = 'md';
  return { t, m, f, af, fs };
})();
function applyTheme(t, m, f = TH.f, af = TH.af, fs = TH.fs) {
  TH.t = t; TH.m = m; TH.f = f; TH.af = af; TH.fs = fs;
  const e = document.documentElement;
  if (t === 'indigo') delete e.dataset.theme; else e.dataset.theme = t;
  if (m === 'auto') delete e.dataset.mode; else e.dataset.mode = m;
  if (f === 'manrope') delete e.dataset.font; else e.dataset.font = f;
  if (af === 'amiri') delete e.dataset.arfont; else e.dataset.arfont = af;
  if (fs === 'md') delete e.dataset.fsize; else e.dataset.fsize = fs;
  loadFont(TFONTS.find(x => x[0] === f)?.[4]);
  loadFont(ARFONTS.find(x => x[0] === af)?.[3]);
  try { localStorage.setItem('theme', t); localStorage.setItem('theme_mode', m); localStorage.setItem('font_ru', f); localStorage.setItem('font_ar', af); localStorage.setItem('font_sz', fs) } catch (x) { }
  const mt = document.querySelector('meta[name=theme-color]'); if (mt && document.body) mt.content = getComputedStyle(document.body).backgroundColor;
}
applyTheme(TH.t, TH.m, TH.f, TH.af, TH.fs);
function themeHtml() {
  return `<div class="thp" role="dialog" aria-modal="true" aria-label="Настройки"><h3 style="margin:0 0 6px">Настройки</h3>
   <div class="mut small">Цвет</div><div class="thg">${THEMES.map(([k, n, a, s2]) => `<button type="button" data-th="${k}" class="${TH.t === k ? 'on' : ''}" aria-pressed="${TH.t === k}"><i style="background:linear-gradient(135deg,${a} 0 60%,${s2} 60% 100%)"></i><span>${n}</span></button>`).join('')}</div>
   <div class="mut small">Режим</div><div class="thm">${TMODES.map(([k, n]) => `<button type="button" class="chip ${TH.m === k ? 'on' : ''}" data-thm="${k}" aria-pressed="${TH.m === k}">${n}</button>`).join('')}</div>
   <div class="mut small">Шрифт текста уроков</div><div class="thf-g">${TFONTS.map(([k, n, sub, fam]) => `<button type="button" data-thf="${k}" class="${TH.f === k ? 'on' : ''}" aria-pressed="${TH.f === k}" style="font-family:${fam}"><b>${n}</b><span>${sub}</span></button>`).join('')}</div>
   <div class="mut small">Арабский шрифт</div><div class="thm">${ARFONTS.map(([k, n, fam]) => `<button type="button" class="chip ${TH.af === k ? 'on' : ''}" data-thaf="${k}" aria-pressed="${TH.af === k}"><span style="font-family:${fam};font-size:18px;margin-inline-end:6px">الْحُسْنَى</span>${n}</button>`).join('')}</div>
   <div class="mut small">Размер текста в уроках</div><div class="thm">${FSIZES.map(([k, n]) => `<button type="button" class="chip ${TH.fs === k ? 'on' : ''}" data-thfs="${k}" aria-pressed="${TH.fs === k}">${n}</button>`).join('')}</div>
   ${D.me ? `<div class="mut small">Имя</div><form class="row" id="f-name" style="margin:8px 0 16px;gap:8px"><input type="text" id="nm" required value="${esc(D.me.full_name)}" style="flex:1;min-width:0" aria-label="Имя и фамилия"><button class="btn alt sm">Сохранить</button></form>${D.group && !isT() ? `<p class="mut small" style="margin:-6px 0 14px">Группа: <b>${esc(D.group.name)}</b> · ${esc(D.user?.email || '')}</p>` : ''}` : ''}
   ${D.me && !DEMO ? `<div class="mut small">Уведомления</div>${PUSH_OK ? `<div class="row" style="margin:8px 0 6px;gap:8px;align-items:center"><span style="flex:1">${D.push ? 'Включены на этом устройстве' : 'Выключены на этом устройстве'}</span><button type="button" class="btn alt sm" data-push="${D.push ? 'off' : 'on'}">${D.push ? 'Выключить' : 'Включить'}</button></div><p class="mut small" style="margin:0 0 14px">${isT() ? 'Учителю придёт только пробное уведомление — для проверки.' : 'Сообщения учителя, новые задания и напоминание за день до срока.'}</p>` : `<p class="mut small" style="margin:8px 0 14px">${IOS ? 'На iPhone и iPad уведомления работают, если добавить сайт на экран «Домой»: откройте его в Safari, нажмите «Поделиться» → «На экран „Домой“», запустите с экрана и включите уведомления здесь.' : 'Этот браузер не поддерживает уведомления.'}</p>`}` : ''}
   <button type="button" class="btn" data-thx style="width:100%">Готово</button></div>`;
}
function openTheme() { TFONTS.forEach(x => loadFont(x[4])); ARFONTS.forEach(x => loadFont(x[3])); let ov = document.querySelector('.thov'); if (!ov) { ov = document.createElement('div'); ov.className = 'thov'; document.body.appendChild(ov) } ov.innerHTML = themeHtml() }
function closeTheme() { document.querySelector('.thov')?.remove(); $('thbtn')?.focus() }

/* ===== уведомления (Web Push) ===== */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const PUSH_OK = !DEMO && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
if (PUSH_OK) navigator.serviceWorker.register('sw.js').catch(() => { });
const u8 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
const pushSub = async () => (await navigator.serviceWorker.ready).pushManager.getSubscription();
async function pushOn() {
  if (await Notification.requestPermission() !== 'granted') throw new Error('Уведомления запрещены в настройках браузера. Разрешите их для этого сайта и попробуйте снова.');
  const r = await navigator.serviceWorker.ready, s = await r.pushManager.getSubscription() || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(CFG.vapid) });
  await API.pushSave(s.toJSON()); D.push = true; await API.pushTest();
}
async function pushOff() { const s = await pushSub(); if (s) { await API.pushDrop(s.endpoint); await s.unsubscribe() } D.push = false }
// после входа: если на этом устройстве уведомления уже разрешены, привязать подписку к вошедшему пользователю
async function pushSync() { D.push = false; if (!PUSH_OK || Notification.permission !== 'granted') return; const s = await pushSub(); if (s) { await API.pushSave(s.toJSON()); D.push = true } }

/* ===== данные ===== */
const D = { user: null, me: null, group: null, prog: [], srs: { due: [], dueN: 0, total: 0 }, plan: null, dailyDone: false, tasks: [], materials: [], inbox: [], sent: [], content: {}, idx: {}, groups: [], members: [], mprog: [], board: [] };
const U = { tab: 'home', auth: 'login', authErr: /error_description=/.test(location.hash + location.search) ? 'Не удалось войти через Google. Попробуйте ещё раз.' : '', recover: location.hash.includes('type=recovery'), course: null, level: null, lesson: null, grp: null, edit: null, period: 'week', plevel: 1, pbook: 'aqida', sec: 'all' };

/* ===== сервер: Supabase или демо ===== */
const API = DEMO ? demoApi() : sbApi();
function sbApi() {
  const sb = supabase.createClient(CFG.url, CFG.key);
  const ok = r => { if (r.error) throw r.error; return r.data };
  const all = async mk => { let out = []; for (let i = 0; i < 20; i++) { const page = ok(await mk().range(i * 1000, i * 1000 + 999)); out = out.concat(page); if (page.length < 1000) break } return out };   // ответ сервера ограничен 1000 строк
  return {
    async session() { const { data } = await sb.auth.getSession(); return data.session?.user || null },
    async signUp(name, email, pass) { const d = ok(await sb.auth.signUp({ email, password: pass, options: { data: { full_name: name }, emailRedirectTo: location.origin + location.pathname } })); if (!d.session) throw new Error('Мы отправили письмо на ' + email + '. Откройте его, подтвердите почту и войдите.') },
    async signIn(email, pass) { ok(await sb.auth.signInWithPassword({ email, password: pass })) },
    async providers() { try { return (await (await fetch(CFG.url + '/auth/v1/settings', { headers: { apikey: CFG.key } })).json()).external || {} } catch (e) { return {} } },   // какие способы входа включены в Supabase
    async signInGoogle() { ok(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } })) },
    async signOut() { await sb.auth.signOut() },
    async pushSave(s) { ok(await sb.rpc('push_subscribe', { p_endpoint: s.endpoint, p_p256dh: s.keys.p256dh, p_auth: s.keys.auth })) },
    async pushDrop(ep) { ok(await sb.rpc('push_unsubscribe', { p_endpoint: ep })) },
    async pushTest() { const r = await sb.functions.invoke('push', { body: { op: 'test' } }); if (r.error) throw new Error('Не удалось отправить пробное уведомление'); return r.data },
    async notify(op, id) { try { await sb.functions.invoke('push', { body: { op, id } }) } catch (e) { } },   // оповещение учеников; ошибка не мешает основному действию
    async resetPassword(email) { ok(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })) },
    async setPassword(pass) { ok(await sb.auth.updateUser({ password: pass })) },
    onRecovery(cb) { sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') cb() }) },
    async me(uid) { return ok(await sb.from('profiles').select('*').eq('id', uid).single()) },
    async setName(n) { ok(await sb.rpc('set_my_name', { p_name: n })) },
    async myGroup(uid) { const m = ok(await sb.from('group_members').select('group_id,groups(*)').eq('student_id', uid).maybeSingle()); return m?.groups || null },
    async join(code) { ok(await sb.rpc('join_group', { code })) },
    async progress(uid) { return ok(await sb.from('lesson_progress').select('*').eq('student_id', uid)) },
    async start(key) { return ok(await sb.rpc('quiz_start', { p_key: key })) },
    async submit(tok, kind, level, lesson, n, k, pass, fin) { return ok(await sb.rpc('lesson_submit', { p_token: tok, p_kind: kind, p_level: level, p_lesson: lesson, p_n: n, p_ok: k, p_pass_pct: pass, p_final: !!fin })) },
    async board(period, g) { return ok(await sb.rpc('group_board', { p_period: period, p_group: g || null })) },
    async groups(uid) { return ok(await sb.from('groups').select('*').eq('teacher_id', uid).is('archived_at', null).order('created_at')) },
    async createGroup(name, uid, gender) { return ok(await sb.from('groups').insert({ name, teacher_id: uid, gender: gender || null }).select().single()) },
    async members(g) {
      const m = ok(await sb.from('group_members').select('student_id,joined_at,profiles(id,full_name,xp,streak,last_active)').eq('group_id', g));
      const ids = m.map(x => x.student_id);
      const p = ids.length ? await all(() => sb.from('lesson_progress').select('*').in('student_id', ids).order('student_id').order('level').order('lesson')) : [];
      const dl = ids.length ? ok(await sb.from('daily_log').select('student_id').in('student_id', ids).eq('day', today())) : [];
      return { members: m.map(x => ({ ...x.profiles, joined_at: x.joined_at, daily_today: dl.some(y => y.student_id === x.student_id) })), prog: p };
    },
    async removeMember(g, sid) { ok(await sb.from('group_members').delete().eq('group_id', g).eq('student_id', sid)) },
    // повторение: с сервера берутся только вопросы, у которых подошёл срок, и счётчики — не весь список
    async srs(uid) {
      const d = today(), q = () => sb.from('question_progress');
      const due = ok(await q().select('qid,lapses,due').eq('student_id', uid).lte('due', d).order('lapses', { ascending: false }).order('due').limit(100));
      const c1 = await q().select('qid', { count: 'exact', head: true }).eq('student_id', uid).lte('due', d), c2 = await q().select('qid', { count: 'exact', head: true }).eq('student_id', uid);
      return { due, dueN: c1.count || 0, total: c2.count || 0 };
    },
    async seen(uid, ids) { return ok(await sb.from('question_progress').select('qid').eq('student_id', uid).in('qid', ids)).map(r => r.qid) },
    async dailyDone(uid) { return ok(await sb.from('daily_log').select('day').eq('student_id', uid).eq('day', today())).length > 0 },
    async record(items) { ok(await sb.rpc('record_answers', { p_items: items })) },
    async setGoal(g) { ok(await sb.rpc('set_daily_goal', { p_goal: g })) },
    async daily(tok, items) { return ok(await sb.rpc('daily_submit', { p_token: tok, p_items: items })) },
    async quick(tok, items) { return ok(await sb.rpc('quick_submit', { p_token: tok, p_items: items })) },
    async setStudentName(sid, n) { ok(await sb.rpc('teacher_set_name', { p_student: sid, p_name: n })) },
    async moveStudent(sid, g) { ok(await sb.rpc('move_student', { p_student: sid, p_group: g })) },
    async tasks(g) { const t = ok(await sb.from('tasks').select('*, task_attempts(student_id,ok,n,finished_at,late)').eq('group_id', g).order('created_at', { ascending: false })); return t.map(x => ({ ...x, attempts: x.task_attempts || [] })) },
    async myTasks(uid) { const t = ok(await sb.from('tasks').select('*, task_attempts(student_id,ok,n,finished_at,late)').order('due')); return t.map(x => ({ ...x, mine: (x.task_attempts || []).find(a => a.student_id === uid) || null })) },
    async createTask(t) { let res = await sb.from('tasks').insert(t).select('id').single(); if (res.error && /min_part_pct/i.test(res.error.message || '')) { const { min_part_pct, ...rest } = t; res = await sb.from('tasks').insert(rest).select('id').single() } const r = ok(res); await this.notify('task', r.id) },
    async deleteTask(id) { ok(await sb.from('tasks').delete().eq('id', id)) },
    async taskStart(id) { return ok(await sb.rpc('task_start', { p_task: id })) },
    async taskSubmit(id, n, k) { return ok(await sb.rpc('task_submit', { p_task: id, p_n: n, p_ok: k })) },
    async sendMessage(kind, target, title, body) { const id = ok(await sb.rpc('send_message', { p_kind: kind, p_target: target, p_title: title, p_body: body })); await this.notify('message', id) },
    async sent() { const m = ok(await sb.from('messages').select('*, message_recipients(read_at)').order('created_at', { ascending: false })); return m.map(x => ({ ...x, total: x.message_recipients.length, read: x.message_recipients.filter(r => r.read_at).length })) },
    async deleteMessage(id) { ok(await sb.from('messages').delete().eq('id', id)) },
    async inbox(uid) { const r = ok(await sb.from('message_recipients').select('read_at, messages(id,title,body,created_at)').eq('student_id', uid)); return r.map(x => ({ ...x.messages, read: !!x.read_at })).sort((a, b) => a.created_at < b.created_at ? 1 : -1) },
    async markRead() { ok(await sb.rpc('mark_messages_read')) },
    async setGroupLevel(g, lv) { ok(await sb.from('groups').update({ level: lv }).eq('id', g)) },
    async materials(g) { try { return ok(await sb.from('materials').select('*').eq('group_id', g).order('created_at', { ascending: false })) } catch (e) { return [] } },
    async createMaterial(m) { ok(await sb.from('materials').insert(m)) },
    async deleteMaterial(id) { ok(await sb.from('materials').delete().eq('id', id)) },
  };
}
function demoApi() {
  const K = 'aqida_demo';
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || null } catch (e) { return null } };
  let S = load() || { users: [], groups: [], members: [], prog: [], xp: [], sessions: [], cur: null };
  S.srs = S.srs || []; S.daily = S.daily || []; S.tasks = S.tasks || []; S.att = S.att || []; S.msgs = S.msgs || []; S.rcpt = S.rcpt || [];
  const save = () => { try { localStorage.setItem(K, JSON.stringify(S)) } catch (e) {} };
  const uid = () => { if (!S.cur) throw new Error('Нужно войти'); return S.cur };
  const prof = id => S.users.find(u => u.id === id);
  const rid = () => Math.random().toString(36).slice(2, 10);
  const grant = (u, src, ref, amt) => {
    if (amt <= 0) return; const d = today(), p = prof(u);
    S.xp.push({ student_id: u, day: d, source: src, ref, amount: amt });
    const y = new Date(Date.now() - 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' });
    p.streak = p.last_active === d ? p.streak : p.last_active === y ? p.streak + 1 : 1; p.last_active = d; p.xp += amt;
  };
  const pub = p => p && ({ id: p.id, full_name: p.full_name, role: p.role, xp: p.xp, streak: p.streak, last_active: p.last_active, daily_goal: p.daily_goal || 15 });
  const stage = iv => iv < 3 ? 1 : iv < 7 ? 2 : iv < 14 ? 3 : iv < 30 ? 4 : 5;
  const record = (u, items) => { const d = today();
    for (const it of items) { if (!/^\d+\.\d{1,2}\.\d{1,3}$/.test(it.id)) continue;
      let r = S.srs.find(x => x.student_id === u && x.qid === it.id);
      if (!r) { const iv = it.ok ? 3 : 1; S.srs.push({ student_id: u, qid: it.id, ivl: iv, stage: stage(iv), due: addDays(d, iv), lapses: it.ok ? 0 : 1 }) }
      else if (it.ok) { if (r.due > d) continue; r.ivl = Math.min(180, r.ivl * 2); r.due = addDays(d, r.ivl); r.stage = stage(r.ivl) }
      else { r.ivl = Math.max(1, Math.floor(r.ivl / 4)); r.due = addDays(d, 1); r.lapses++; r.stage = stage(r.ivl) } } };
  return {
    async session() { return S.cur ? { id: S.cur, email: prof(S.cur)?.email } : null },
    async signUp(name, email, pass) {
      if (S.users.some(u => u.email === email)) throw new Error('Эта почта уже зарегистрирована');
      const u = { id: rid(), email, pass, full_name: name, role: S.users.length ? 'student' : 'teacher', xp: 0, streak: 0, last_active: null };
      S.users.push(u); S.cur = u.id; save();
    },
    async signIn(email, pass) { const u = S.users.find(u => u.email === email && u.pass === pass); if (!u) throw new Error('Неверная почта или пароль'); S.cur = u.id; save() },
    async signOut() { S.cur = null; save() },
    async resetPassword() { throw new Error('В пробном режиме восстановление пароля недоступно') },
    async providers() { return {} }, async signInGoogle() { throw new Error('В пробном режиме вход через Google недоступен') }, async pushSave() { }, async pushDrop() { }, async pushTest() { }, async notify() { },
    async setPassword() { throw new Error('В пробном режиме недоступно') },
    onRecovery() { },
    async me(id) { return pub(prof(id)) },
    async setName(n) { prof(uid()).full_name = n.trim(); save() },
    async myGroup(id) { const m = S.members.find(m => m.student_id === id); return m ? S.groups.find(g => g.id === m.group_id) : null },
    async join(code) {
      const g = S.groups.find(g => g.invite_code === code.trim().toUpperCase()); if (!g) throw new Error('Группа с таким кодом не найдена');
      S.members = S.members.filter(m => m.student_id !== uid()); S.members.push({ group_id: g.id, student_id: uid(), joined_at: new Date().toISOString() }); save();
    },
    async progress(id) { return S.prog.filter(p => p.student_id === id) },
    async start(key) { const t = rid(); S.sessions.push({ id: t, key, at: Date.now(), student_id: uid() }); save(); return t },
    async submit(tok, kind, level, lesson, n, k, pass, fin) {
      const u = uid(), ref = level + '.' + lesson, s = S.sessions.find(x => x.id === tok && x.student_id === u && !x.used && x.key === kind + ':' + ref);
      if (!s) throw new Error('Сессия устарела. Начните заново'); s.used = true;
      if ((Date.now() - s.at) / 1000 < n * 1.5) { save(); throw new Error('Слишком быстро — ответы не засчитаны') }
      const sc = Math.round(k * 100 / n);
      let r = S.prog.find(p => p.student_id === u && p.level === level && p.lesson === lesson);
      if (kind === 'test' && (level <= 4 || (level >= 11 && level <= 13) || level >= 21) && !fin && !r?.passed && (r?.practice_best || 0) < 70) throw new Error('Сначала пройдите упражнения этого урока на 70%');
      if (!r) { r = { student_id: u, level, lesson, best: 0, passed: false, attempts: 0, practiced: 0, practice_best: 0 }; S.prog.push(r) }
      const was = r.passed; let got = 0;
      if (kind === 'practice') { r.practiced += k; r.practice_best = Math.max(r.practice_best || 0, sc); const done = S.xp.filter(x => x.student_id === u && x.day === today() && x.source === 'practice' && x.ref === ref).reduce((a, x) => a + x.amount, 0); got = Math.min(k, Math.max(0, 30 - done)); grant(u, 'practice', ref, got) }
      else {
        r.best = Math.max(r.best, sc); r.attempts++; r.passed = r.passed || sc >= pass;
        if (!S.xp.some(x => x.student_id === u && x.day === today() && x.source === 'test' && x.ref === ref)) { got = k * 2; grant(u, 'test', ref, got) }
        if (r.passed && !was) { grant(u, 'pass', ref, 50); got += 50 }
      }
      r.updated_at = new Date().toISOString(); save();
      return { progress: r, score: sc, xp: got, first_pass: r.passed && !was };
    },
    async board(period, g) {
      const u = uid(); g = g || S.members.find(m => m.student_id === u)?.group_id; if (!g) return [];
      const d = today(), mon = (() => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); return x.toISOString().slice(0, 10) })();
      return S.members.filter(m => m.group_id === g).map(m => { const p = prof(m.student_id);
        const xp = period === 'all' ? p.xp : S.xp.filter(x => x.student_id === p.id && x.day >= (period === 'day' ? d : mon)).reduce((a, x) => a + x.amount, 0);
        return { id: p.id, full_name: p.full_name, xp, passed: S.prog.filter(r => r.student_id === p.id && r.passed).length } });
    },
    async groups(id) { return S.groups.filter(g => g.teacher_id === id) },
    async createGroup(name, id, gender) { const g = { id: rid(), name, gender: gender || null, teacher_id: id, invite_code: rid().slice(0, 6).toUpperCase(), level: 1, created_at: new Date().toISOString() }; S.groups.push(g); save(); return g },
    async members(g) { const m = S.members.filter(x => x.group_id === g); return { members: m.map(x => ({ ...pub(prof(x.student_id)), joined_at: x.joined_at, daily_today: S.daily.some(y => y.student_id === x.student_id && y.day === today()) })), prog: S.prog.filter(p => m.some(x => x.student_id === p.student_id)) } },
    async removeMember(g, sid) { S.members = S.members.filter(m => !(m.group_id === g && m.student_id === sid)); save() },
    async srs(id) { const d = today(), a = S.srs.filter(r => r.student_id === id), due = a.filter(r => r.due <= d).sort((x, y) => y.lapses - x.lapses || (x.due < y.due ? -1 : 1)); return { due: due.slice(0, 100), dueN: due.length, total: a.length } },
    async seen(id, ids) { return S.srs.filter(r => r.student_id === id && ids.includes(r.qid)).map(r => r.qid) },
    async dailyDone(id) { return S.daily.some(x => x.student_id === id && x.day === today()) },
    async record(items) { record(uid(), items); save() },
    async setGoal(g) { if (!GOALS.includes(g)) throw new Error('Недопустимые данные'); prof(uid()).daily_goal = g; save() },
    async quick(tok, items) {
      const u = uid(), s = S.sessions.find(x => x.id === tok && x.student_id === u && !x.used && x.key === 'quick');
      if (!s) throw new Error('Сессия устарела. Начните заново'); s.used = true;
      if ((Date.now() - s.at) / 1000 < items.length * 1.5) { save(); throw new Error('Слишком быстро — ответы не засчитаны') }
      record(u, items); const d = today(), k = items.filter(i => i.ok).length, had = S.xp.filter(x => x.student_id === u && x.day === d && x.source === 'quick').reduce((a, x) => a + x.amount, 0), got = Math.min(k, Math.max(0, 10 - had));
      grant(u, 'quick', d, got); save(); return { xp: got };
    },
    async daily(tok, items) {
      const u = uid(), s = S.sessions.find(x => x.id === tok && x.student_id === u && !x.used && x.key === 'daily');
      if (!s) throw new Error('Сессия устарела. Начните заново'); s.used = true;
      if ((Date.now() - s.at) / 1000 < items.length * 1.5) { save(); throw new Error('Слишком быстро — ответы не засчитаны') }
      record(u, items); const d = today(); let got = 0, first = false;
      if (!S.daily.some(x => x.student_id === u && x.day === d)) { S.daily.push({ student_id: u, day: d, goal: prof(u).daily_goal || 15, n: items.length, ok: items.filter(i => i.ok).length }); first = true; got = 50; grant(u, 'norm', d, 50) }
      save(); return { xp: got, first };
    },
    async setStudentName(sid, n) { if (n.trim().length < 2) throw new Error('Введите имя и фамилию'); prof(sid).full_name = n.trim(); save() },
    async moveStudent(sid, g) { const m = S.members.find(x => x.student_id === sid); if (m) { m.group_id = g; m.joined_at = new Date().toISOString() } save() },
    async tasks(g) { return S.tasks.filter(t => t.group_id === g).map(t => ({ ...t, attempts: S.att.filter(a => a.task_id === t.id) })).reverse() },
    async myTasks(id) { const g = S.members.find(m => m.student_id === id)?.group_id; return S.tasks.filter(t => t.group_id === g && (!t.students || t.students.includes(id))).map(t => ({ ...t, mine: S.att.find(a => a.task_id === t.id && a.student_id === id) || null })).sort((a, b) => a.due < b.due ? -1 : 1) },
    async createTask(t) { if (t.open_from > t.due) throw new Error('Проверьте даты'); S.tasks.push({ ...t, id: rid(), created_at: new Date().toISOString() }); save() },
    async deleteTask(id) { S.tasks = S.tasks.filter(t => t.id !== id); S.att = S.att.filter(a => a.task_id !== id); save() },
    async taskStart(id) {
      const u = uid(), t = S.tasks.find(x => x.id === id), d = new Date().toISOString(); if (!t) throw new Error('Задание не найдено');
      if (d < t.open_from) throw new Error('Задание ещё не открыто'); if (t.kind === 'exam' && d > t.due) throw new Error('Срок экзамена прошёл');
      if (S.att.some(a => a.task_id === id && a.student_id === u)) throw new Error('Попытка уже использована');
      const a = { task_id: id, student_id: u, started_at: new Date().toISOString(), finished_at: null, n: null, ok: null, late: d > t.due }; S.att.push(a); save(); return a.started_at;
    },
    async taskSubmit(id, n, k) {
      const u = uid(), t = S.tasks.find(x => x.id === id), a = S.att.find(x => x.task_id === id && x.student_id === u);
      if (!t || !a) throw new Error('Задание не найдено'); if (a.finished_at) throw new Error('Попытка уже использована');
      const secs = (Date.now() - new Date(a.started_at)) / 1000; if (n > 0 && secs < n * 1.5) k = 0;
      if (t.kind === 'exam' && secs > t.minutes * 60 + 60) throw new Error('Время экзамена вышло');
      a.finished_at = new Date().toISOString(); a.n = t.n; a.ok = k; let got = 0;
      if (t.kind === 'hw') { got = k * 3 + (k === t.n ? 20 : 0); grant(u, 'hw', id, got) }
      save(); return { xp: got, ok: k, n: t.n };
    },
    async sendMessage(kind, target, title, body) {
      const u = uid(); if (!title.trim() || !body.trim()) throw new Error('Проверьте заголовок и текст');
      const gs = S.groups.filter(g => g.teacher_id === u), to = S.members.filter(m => { const g = gs.find(x => x.id === m.group_id); return g && (kind === 'all' || (kind === 'class' && g.gender === target) || (kind === 'group' && g.id === target) || (kind === 'student' && m.student_id === target)) });
      if (!to.length) throw new Error('Нет получателей');
      const label = kind === 'all' ? 'Всем ученикам' : kind === 'class' ? (target === 'm' ? 'Мужской класс' : 'Женский класс') : kind === 'group' ? 'Группа: ' + gs.find(g => g.id === target)?.name : prof(target)?.full_name;
      const m = { id: rid(), teacher_id: u, title: title.trim().slice(0, 120), body: body.trim().slice(0, 4000), target: label, created_at: new Date().toISOString() };
      S.msgs.push(m); to.forEach(x => S.rcpt.push({ message_id: m.id, student_id: x.student_id, read_at: null })); save();
    },
    async sent() { return S.msgs.filter(m => m.teacher_id === uid()).map(m => { const r = S.rcpt.filter(x => x.message_id === m.id); return { ...m, total: r.length, read: r.filter(x => x.read_at).length } }).reverse() },
    async deleteMessage(id) { S.msgs = S.msgs.filter(m => m.id !== id); S.rcpt = S.rcpt.filter(r => r.message_id !== id); save() },
    async inbox(id) { return S.rcpt.filter(r => r.student_id === id).map(r => ({ ...S.msgs.find(m => m.id === r.message_id), read: !!r.read_at })).filter(m => m.id).reverse() },
    async markRead() { S.rcpt.forEach(r => { if (r.student_id === uid() && !r.read_at) r.read_at = new Date().toISOString() }); save() },
    async setGroupLevel(g, lv) { const x = S.groups.find(y => y.id === g); if (x) x.level = lv; save() },
    async materials(g) { S.mats = S.mats || []; return S.mats.filter(m => m.group_id === g).slice().reverse() },
    async createMaterial(m) { S.mats = S.mats || []; S.mats.push({ ...m, id: rid(), created_at: new Date().toISOString() }); save() },
    async deleteMaterial(id) { S.mats = (S.mats || []).filter(m => m.id !== id); save() },
    async seedDemo(role) {
      S.mats = S.mats || [];
      let t = S.users.find(u => u.email === 'teacher@demo.local');
      if (!t) {
        const d = today(), y = addDays(d, -1), old = addDays(d, -4);
        t = { id: rid(), email: 'teacher@demo.local', pass: 'demo123', full_name: 'Рамис', role: 'teacher', xp: 0, streak: 0, last_active: d };
        S.users.push(t);
        const g1 = { id: rid(), name: '‘Акида: Мужской класс', gender: 'm', teacher_id: t.id, invite_code: 'AQD101', level: 1, created_at: new Date().toISOString() };
        const g2 = { id: rid(), name: '‘Акида: Женский класс', gender: 'f', teacher_id: t.id, invite_code: 'AQD202', level: 1, created_at: new Date().toISOString() };
        S.groups.push(g1, g2);
        const sample = [
          ['Ученик (демо)', 'student@demo.local', 1890, 12, d, g1.id],
          ['Ахмад Хасанов', 's1@demo.local', 2350, 15, d, g1.id],
          ['Искандер Рахимов', 's2@demo.local', 1740, 9, y, g1.id],
          ['Рустем Фазылов', 's3@demo.local', 1420, 4, old, g1.id],
          ['Амина Сафина', 's4@demo.local', 1960, 14, d, g2.id],
        ];
        const ids = [];
        for (const [nm, em, xp, st, la, gid] of sample) {
          const u = { id: rid(), email: em, pass: 'demo123', full_name: nm, role: 'student', xp, streak: st, last_active: la };
          S.users.push(u); S.members.push({ group_id: gid, student_id: u.id, joined_at: new Date().toISOString() });
          ids.push(u.id);
        }
        const t1 = { id: rid(), kind: 'hw', group_id: g1.id, teacher_id: t.id, title: 'Повторение: Аят аль-Курси', level: 3, lesson_from: 1, lesson_to: 3, lessons: ['3.1', '3.2', '3.3'], n: 10, minutes: null, open_from: new Date(Date.now() - 864e5 * 2).toISOString(), due: new Date(Date.now() + 864e5 * 5).toISOString(), pass_pct: 0, show_results: true, students: null, created_at: new Date().toISOString() };
        const t2 = { id: rid(), kind: 'hw', group_id: g1.id, teacher_id: t.id, title: 'Имена Аллаха (сура аль-Хашр)', level: 5, lesson_from: 1, lesson_to: 2, lessons: ['5.1', '5.2'], n: 10, minutes: null, open_from: new Date(Date.now() - 864e5).toISOString(), due: new Date(Date.now() + 864e5 * 6).toISOString(), pass_pct: 0, show_results: true, students: null, created_at: new Date().toISOString() };
        S.tasks.push(t1, t2);
        S.att.push(
          { task_id: t1.id, student_id: ids[0], started_at: new Date().toISOString(), finished_at: new Date().toISOString(), n: 10, ok: 9, late: false },
          { task_id: t1.id, student_id: ids[1], started_at: new Date().toISOString(), finished_at: new Date().toISOString(), n: 10, ok: 10, late: false },
          { task_id: t1.id, student_id: ids[2], started_at: new Date().toISOString(), finished_at: new Date().toISOString(), n: 10, ok: 7, late: false },
          { task_id: t2.id, student_id: ids[1], started_at: new Date().toISOString(), finished_at: new Date().toISOString(), n: 10, ok: 9, late: false }
        );
        S.mats.push(
          { id: rid(), group_id: g1.id, teacher_id: t.id, title: 'Памятка: пять великих правил в именах и атрибутах', kind: 'note', level: 17, url: '', body: 'Повторите пять правил из части 17 перед экзаменом. Обратите особое внимание на различие между такйифом и смыслом атрибута.', created_at: new Date().toISOString() }
        );
      }
      const target = role === 'teacher' ? t : S.users.find(u => u.email === 'student@demo.local');
      S.cur = target.id; save();
    },
  };
}

let QIDX = null;
/* ===== загрузка ===== */
const isT = () => D.me?.role === 'teacher';
async function loadLevel(n) {
  if (D.content[n]) return D.content[n];
  const L = LEVELS.find(l => l.n === n); if (!L?.file) return null;
  const r = await fetch(L.file + '?v=' + VER); if (!r.ok) throw new Error('Не удалось загрузить часть'); D.content[n] = await r.json(); QIDX = null; return D.content[n];
}
async function boot() {
  try {
    D.user = await API.session();
    if (!D.user) { render(); return }
    D.me = await API.me(D.user.id); pushSync().catch(() => { });
    if (!D.idx[1]) D.idx = await (await fetch('content/index.json?v=' + VER)).json();
    if (isT()) { D.groups = await API.groups(D.me.id); if (!U.grp && D.groups[0]) U.grp = D.groups[0].id; if (U.grp) { await loadMembers(); D.tasks = await API.tasks(U.grp); D.materials = await API.materials(U.grp) } D.sent = await API.sent(); if (!['groups', 'tasks', 'materials', 'progress', 'exam', 'messages', 'lessons'].includes(U.tab)) U.tab = 'groups' }
    else { D.group = await API.myGroup(D.me.id); D.prog = await API.progress(D.me.id); await Promise.all([...new Set(D.prog.map(p => p.level))].map(loadLevel)); await refreshSrs(); D.dailyDone = await API.dailyDone(D.me.id); D.tasks = await API.myTasks(D.me.id); D.inbox = await API.inbox(D.me.id); if (D.group) { D.board = await API.board(U.period); D.materials = await API.materials(D.group.id) } }
    $('me').textContent = D.me.full_name + (isT() ? ' · учитель' : ''); $('logout').hidden = false; bell();
    render();
  } catch (e) { fail(e); $('app').innerHTML = '<div class="loading">Не удалось загрузить данные. Обновите страницу.</div>' }
}
function bell() { const b = $('bell'), n = D.inbox.filter(m => !m.read).length; b.hidden = !D.me || isT(); b.innerHTML = '🔔' + (n ? `<b class="cnt">${n}</b>` : '') }
async function loadMembers() { const r = await API.members(U.grp); D.members = r.members; D.mprog = r.prog }

/* ===== прогресс ===== */
const pr = (lv, n) => D.prog.find(p => p.level === lv && p.lesson === n);
const lastN = lv => D.idx[lv]?.lessons.length || 0;
const prevLv = lv => { const L = LV(lv); return LEVELS.find(x => x.c === L.c && x.num === L.num - 1) };
const UNLOCK_ALL = DEMO; // временно открываем все уроки в демо для проверки переводов
const opened = (lv, n) => UNLOCK_ALL || isT() || (n === 1 ? (!prevLv(lv) || !!pr(prevLv(lv).n, lastN(prevLv(lv).n))?.passed) : !!pr(lv, n - 1)?.passed);
const lvDone = lv => D.prog.filter(p => p.level === lv && p.passed).length;
function nextLesson(c) { for (const L of LEVELS.filter(L => L.c === c)) { const l = (D.idx[L.n]?.lessons || []).find(l => !pr(L.n, l.n)?.passed && opened(L.n, l.n)); if (l) return { lv: L.n, ...l } } return null }
function curLevel(c) { const nx = nextLesson(c); return nx ? nx.lv : LEVELS.filter(L => L.c === c).pop().n }
const lastCourse = () => { const p = D.prog.slice().sort((a, b) => (a.updated_at || '') < (b.updated_at || '') ? 1 : -1)[0]; return p ? LV(p.level)?.c : null };

/* ===== повторение дня ===== */
function qIndex() { if (!QIDX) { QIDX = new Map(); for (const L of LEVELS) for (const l of (D.content[L.n]?.lessons || [])) for (const q of l.questions) QIDX.set(q.id, q) } return QIDX }
function learned() { let c = []; for (const p of D.prog) if (p.passed || p.practiced) { const l = D.content[p.level]?.lessons.find(x => x.n === p.lesson); if (l && !l.review) c = c.concat(l.questions) } return c }
function termOfDay() { let t = []; for (const p of D.prog) if (p.passed || p.practiced) { const l = D.content[p.level]?.lessons.find(x => x.n === p.lesson); if (l?.terms) t = t.concat(l.terms) } return t.length ? t[Math.floor(Date.now() / 864e5) % t.length] : null }
async function refreshSrs() {
  D.srs = await API.srs(D.me.id);
  const goal = D.me.daily_goal || 15, idx = qIndex();
  let list = D.srs.due.filter(r => idx.has(r.qid)).slice(0, goal).map(r => idx.get(r.qid));
  if (list.length < goal) {
    let cand = []; for (const p of D.prog) if (p.passed || p.practiced) { const l = D.content[p.level]?.lessons.find(x => x.n === p.lesson); if (l && !l.review) cand = cand.concat(l.questions) }
    cand = shuf(cand).slice(0, 120); const seen = new Set(cand.length ? await API.seen(D.me.id, cand.map(q => q.id)) : []);
    list = list.concat(cand.filter(q => !seen.has(q.id))).slice(0, goal);
  }
  D.plan = { goal, due: D.srs.dueN, list };
  D.pool = learned();
}
const dailyPlan = () => D.plan || { goal: D.me.daily_goal || 15, due: 0, list: [] };
function dailyCard() {
  const pl = dailyPlan(), g = pl.goal, C = 2 * Math.PI * 34, done = D.dailyDone ? 1 : 0;
  const head = `<div class="row" style="justify-content:space-between"><span class="tag">Норма · ${plural(g, 'вопрос', 'вопроса', 'вопросов')} в день</span><button class="chip" data-act="goal" style="min-height:32px;padding:4px 12px;font-size:13px">Изменить норму</button></div>
    ${U.goalEdit ? `<div class="row" style="margin-top:10px">${GOALS.map(x => `<button class="chip ${x === g ? 'on' : ''}" data-goal="${x}">${x}</button>`).join('')}</div>` : ''}`;
  const info = `<p class="mut small" style="margin:10px 0 0">Всего в повторении: <b>${D.srs.total}</b> · к повторению сегодня: <b>${pl.due}</b></p>`;
  if (pl.list.length < 3) return `<div class="card">${head}<h3 style="margin-top:12px">Повторение дня</h3><p class="mut small">Пройдите упражнения первого урока — и здесь появится ежедневное повторение.</p></div>`;
  return `<div class="card">${head}
    <div style="display:flex;gap:16px;align-items:center;margin-top:14px"><div class="ring"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--ok)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * done} ${C}"/></svg><b>${done ? g : 0}/${g}</b></div>
     <div><h3 style="margin:0">${done ? 'Норма на сегодня выполнена' : `Сегодня: ${plural(pl.list.length, 'вопрос', 'вопроса', 'вопросов')} на повторение`}</h3><p class="mut small" style="margin:4px 0 0">${done ? 'Можно повторить ещё — очки за норму уже начислены.' : 'Сначала те, где были ошибки и подошёл срок. За норму — +50 очков.'}</p></div></div>
    <button class="btn ${done ? 'alt' : ''}" data-daily="1" style="width:100%;margin-top:14px">${done ? 'Повторить ещё' : 'Начать'}</button>${info}</div>`;
}

/* ===== экраны ===== */
const NAV = { st: [['home', 'Главная'], ['lessons', 'Уроки'], ['tasks', 'Задания'], ['stats', 'Прогресс']], te: [['groups', 'Группа'], ['tasks', 'Задания'], ['materials', 'Материал'], ['progress', 'Статистика'], ['exam', 'Экзамен'], ['messages', 'Сообщения'], ['lessons', 'Уроки']] };
function nav() { $('nav').classList.toggle('many', isT()); $('nav').innerHTML = NAV[isT() ? 'te' : 'st'].map(([k, t]) => `<button data-tab="${k}" class="${U.tab === k ? 'on' : ''}">${t}</button>`).join('') }
function render() {
  $('demo').hidden = !DEMO;
  if (U.recover) { $('nav').innerHTML = ''; $('app').innerHTML = newPassView(); return }
  if (!D.user) { $('nav').innerHTML = ''; $('me').textContent = ''; $('logout').hidden = true; $('bell').hidden = true; document.body.classList.remove('wide'); $('app').innerHTML = authView(); return }
  if (!D.me) { $('app').innerHTML = '<div class="loading">Загрузка…</div>'; return }
  if ((D.me.full_name || '').trim().length < 2) { $('nav').innerHTML = ''; $('app').innerHTML = nameView(); return }
  if (!isT() && !D.group) { $('nav').innerHTML = ''; $('app').innerHTML = joinView(); return }
  nav(); document.body.classList.toggle('wide', isT() && ['groups', 'materials', 'progress', 'tasks', 'exam'].includes(U.tab));
  $('app').innerHTML = (U.lesson ? lessonView() : (V[U.tab] || V.home)());
  window.scrollTo(0, 0);
}
function authView() {
  const reg = U.auth === 'reg', cover = `<div class="cover"><div class="ckick">Обучающий курс</div><div class="ctitle">Класс ‘Акиды</div><div class="crule"></div><p>Вероубеждение Ахль ас-Сунна по трудам шейха Ибн ‘Усаймина</p></div>`;
  if (U.auth === 'forgot') return `<div class="auth">${cover}<form class="form card" id="f-forgot"><h3>Восстановление пароля</h3><p class="mut" style="margin:0">Укажите почту, с которой вы регистрировались. Мы пришлём ссылку для нового пароля.</p>
   <div><label for="a-email">Почта</label><input type="email" id="a-email" required autocomplete="email"></div><div class="err">${esc(U.authErr)}</div><button class="btn" type="submit">Прислать ссылку</button></form>
   <p style="text-align:center"><button class="chip" data-auth="login">← Ко входу</button></p></div>`;
  return `<div class="auth">${cover}
  <div class="row" style="margin-bottom:12px"><button class="chip ${reg ? '' : 'on'}" data-auth="login">Вход</button><button class="chip ${reg ? 'on' : ''}" data-auth="reg">Регистрация</button></div>
  <form class="form card" id="f-auth">
   ${reg ? '<div><label for="a-name">Имя и фамилия</label><input type="text" id="a-name" required autocomplete="name"></div>' : ''}
   <div><label for="a-email">Почта</label><input type="email" id="a-email" required autocomplete="email"></div>
   <div><label for="a-pass">Пароль${reg ? ' (не меньше 6 символов)' : ''}</label><input type="password" id="a-pass" minlength="6" required autocomplete="${reg ? 'new-password' : 'current-password'}"></div>
   <div class="err">${esc(U.authErr)}</div><button class="btn" type="submit">${reg ? 'Зарегистрироваться' : 'Войти'}</button></form>
   ${DEMO ? '<div class="row" style="margin-top:10px;gap:8px"><button type="button" class="btn alt" data-demogo="teacher" style="flex:1">Демо-вход: учитель</button><button type="button" class="btn alt" data-demogo="student" style="flex:1">Демо-вход: ученик</button></div>' : ''}
   ${!U.google ? '' : `<p class="mut small" style="text-align:center;margin:12px 0 8px">или</p><button type="button" class="btn alt" data-google="1" style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.2 13.6 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.500-4.8 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z"/><path fill="#FBBC05" d="M10.4 28.700c-.5-1.500-.8-3.100-.8-4.700s.3-3.200.8-4.700l-7.800-6.100C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800l7.800-6.100z"/><path fill="#34A853" d="M24 48c6.200 0 11.500-2.100 15.300-5.600l-7.500-5.800c-2.100 1.400-4.700 2.200-7.800 2.200-6.400 0-11.800-4.100-13.600-9.800l-7.800 6.100C6.500 42.600 14.600 48 24 48z"/></svg>${reg ? 'Зарегистрироваться через Google' : 'Войти через Google'}</button>`}
   ${reg ? '' : '<p style="text-align:center"><button class="chip" data-auth="forgot">Забыли пароль?</button></p>'}
   ${DEMO ? '<p class="mut small" style="text-align:center">Пробный режим: данные хранятся только в этом браузере.</p>' : ''}</div>`;
}
const newPassView = () => `<div class="auth"><form class="form card" id="f-newpass"><h3>Новый пароль</h3><div><label for="np">Пароль (не меньше 6 символов)</label><input type="password" id="np" minlength="6" required autocomplete="new-password"></div><div class="err">${esc(U.authErr)}</div><button class="btn">Сохранить пароль</button></form></div>`;
const nameView = () => `<div class="auth"><form class="form card" id="f-name"><h3>Как вас зовут?</h3><div><label for="nm">Имя и фамилия</label><input type="text" id="nm" required></div><button class="btn">Сохранить</button></form></div>`;
const joinView = () => `<div class="auth"><div class="cover"><div class="ar big">أَهْلًا وَسَهْلًا</div><p>Чтобы начать, вступите в группу по коду от учителя</p></div><form class="form card" id="f-join"><div><label for="jc">Код группы</label><input type="text" id="jc" required autocomplete="off" style="text-transform:uppercase;letter-spacing:.1em"></div><button class="btn">Вступить</button></form></div>`;

const V = {
  home() {
    const me = D.me, xpIn = me.xp % 200, rank = Math.floor(me.xp / 200) + 1, dn = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], d = today(), ti = (new Date(d + 'T12:00:00Z').getUTCDay() + 6) % 7;
    const act = me.last_active === d ? 1 : 0, run = me.streak && (me.last_active === d || me.last_active === addDays(d, -1)) ? me.streak : 0;
    const week = dn.map((_, i) => { const back = ti - i; if (back < 0) return 0; const end = act ? 0 : 1; return back >= end && back < end + run ? 1 : 0 });
    const board = D.board.slice().sort((a, b) => b.xp - a.xp), lc = lastCourse() || COURSES[0].id, nx = nextLesson(lc), p = D.tasks.find(taskOpen), td = termOfDay();
    const tabs = ['week', 'day', 'all'].map(x => `<button class="chip ${U.period === x ? 'on' : ''}" data-period="${x}">${{ day: 'Сегодня', week: 'Неделя', all: 'Всё время' }[x]}</button>`).join('');
    const mats = (D.materials || []).length ? `<h2>Материалы от учителя</h2><div class="list">${D.materials.map(matItem).join('')}</div>` : '';
    return `${dailyCard()}
     <section class="cover" style="margin-top:14px"><div><div class="ar big">أَهْلًا وَسَهْلًا</div><p>${esc(me.full_name)}, рады вас видеть! Несколько минут в день — и основы вероубеждения закрепятся в сердце.</p>
      <div class="stat"><div><b>${run}</b>дней подряд</div><div><b>${me.xp}</b>очков</div><div><b>${rank}</b>ранг</div></div>
      <div class="lvl"><i style="width:${xpIn / 2}%"></i></div><p class="small">${200 - xpIn} очков до ранга ${rank + 1}</p></div>
      <div><div class="small" style="opacity:.85">Эта неделя</div><div class="week">${week.map((x, i) => `<div class="day ${x ? 'd' : ''} ${i === ti ? 't' : ''}">${dn[i]}</div>`).join('')}</div>
      <button class="btn sun" style="width:100%;margin-top:16px" data-act="quick" ${(D.pool || []).length >= 4 ? '' : 'disabled'}>Быстрая тренировка</button></div></section>
     ${COURSES.map(courseCard).join('')}
     <div class="grid" style="margin-top:14px">
      <div class="card">${nx ? `<span class="tag">Рекомендуем</span><h3 style="margin-top:8px">${lvName(nx.lv)} · урок ${nx.n}</h3><p class="mut small" style="margin:0 0 12px">${arw(nx.title)}</p><button class="btn" data-open="${nx.lv}:${nx.n}">Открыть урок</button>` : `<span class="tag ok">Все уроки пройдены</span><h3 style="margin-top:8px">Отлично!</h3><p class="mut small">Новые уроки появятся здесь.</p>`}</div>
      <div class="card">${p ? `<span class="tag late">${p.kind === 'exam' ? 'Экзамен' : 'Задание'} до ${fmtDT(p.due)}</span><h3 style="margin-top:8px">${esc(p.title)}</h3><p class="mut small" style="margin:0 0 12px">${plural(p.n, 'вопрос', 'вопроса', 'вопросов')}${p.kind === 'exam' ? ` · ${p.minutes} мин` : ''}</p><button class="btn" data-task="${p.id}">${p.kind === 'exam' ? 'Начать экзамен' : 'Выполнить'}</button>` : `<span class="tag ok">Все задания сданы</span><h3 style="margin-top:8px">Отлично!</h3><p class="mut small">Новые задания появятся здесь.</p>`}</div>
      ${td ? `<div class="card" style="text-align:center"><span class="tag">Термин дня</span><div class="ar" style="font-size:42px;margin:6px 0">${esc(td.ar)}</div><div class="mut">${arw(td.ru)}</div></div>` : ''}
     </div>
     ${mats}
     <h2>Рейтинг группы «${esc(D.group.name)}»</h2><div class="row" style="margin:10px 0">${tabs}</div>${boardList(board.slice(0, 10))}${board.findIndex(x => x.id === me.id) >= 10 ? `<p class="mut small">Ваше место: ${board.findIndex(x => x.id === me.id) + 1}</p>` : ''}`;
  },
  lessons() {
    if (!U.course) return `<h2>Уроки</h2>${COURSES.map(courseCard).join('')}`;
    const C = CR(U.course), levels = LEVELS.filter(L => L.c === C.id);
    if (!U.level) return `<button class="chip" data-course="">← Книги курса</button><div class="chead ${C.id}"><span class="ar">${C.ar}</span><h2>${C.title} <span>(${C.sub})</span></h2></div>` + levels.map(L => {
      const tot = lastN(L.n), done = isT() ? 0 : lvDone(L.n), op = opened(L.n, 1);
      return `<button class="li lvc" data-level="${L.n}"><span class="book b${L.num}" aria-hidden="true"></span><span class="grow"><span class="t">${esc(L.title)}</span><span class="sub2">${arw(L.book)} · ${plural(tot, 'урок', 'урока', 'уроков')}</span>${isT() ? '' : `<span class="prog"><i style="width:${tot ? done / tot * 100 : 0}%"></i></span>`}</span><span>${isT() ? '›' : op ? (done === tot && tot ? '<span class="tag ok">✓</span>' : `<span class="mut small">${done}/${tot}</span> ›`) : '🔒'}</span></button>`
    }).join('');
    const L = LV(U.level), ls = D.idx[L.n]?.lessons || []; let unit = '';
    return `<button class="chip" data-level="">← ${C.title}: части</button><div class="les"><h2>${esc(L.title)}</h2><p class="mut small">${arw(L.book)}</p>` + ls.map(l => {
      const p = pr(L.n, l.n), op = opened(L.n, l.n), hd = l.unit && l.unit !== unit ? `<h3 class="unit">${arw(l.unit.replace(/\s*\(\d+ уро\S+\)$/, ''))}</h3>` : ''; if (l.unit) unit = l.unit;
      const st = p?.passed ? `<span class="tag ok">✓ ${p.best}%</span>` : p?.attempts ? `<span class="tag late">${p.best}%</span>` : op ? (isSarf(L.n) && !isT() && !l.final ? `<span class="tag">${(p?.practice_best || 0) >= PRACT ? 'шаг 2 · тест' : 'шаг 1 · упражнения'}</span>` : '') : '🔒';
      return hd + `<button class="li" ${op ? `data-open="${L.n}:${l.n}"` : 'disabled style="opacity:.55"'}><span><span class="mut" style="margin-right:8px">${l.n}</span>${arw(l.title)}${l.review ? ' <span class="tag">проверка</span>' : ''}</span><span>${st}</span></button>`
    }).join('') + '</div>';
  },
  stats() {
    const tabs = ['day', 'week', 'all'].map(p => `<button class="chip ${U.period === p ? 'on' : ''}" data-period="${p}">${{ day: 'Сегодня', week: 'Неделя', all: 'Всё время' }[p]}</button>`).join('');
    const rows = c => LEVELS.filter(L => L.c === c.id).map(L => { const tot = lastN(L.n), done = lvDone(L.n); return `<div class="item"><div class="grow"><b>${esc(L.title)}</b><span class="prog" style="display:block;margin-top:6px"><i style="width:${tot ? done / tot * 100 : 0}%"></i></span></div><b>${done}/${tot}</b></div>` }).join('');
    return `<h2>Прогресс</h2><div class="card"><div class="stat dark"><div><b>${D.me.xp}</b>очков</div><div><b>${Math.floor(D.me.xp / 200) + 1}</b>ранг</div><div><b>${D.me.streak || 0}</b>дней подряд</div><div><b>${D.srs.total}</b>вопросов в повторении</div></div></div>
     ${COURSES.map(c => `<h3 style="margin-top:20px">${c.title} (${c.sub})</h3><div class="list">${rows(c)}</div>`).join('')}
     <h3 style="margin-top:20px">Рейтинг группы</h3><div class="row" style="margin:10px 0">${tabs}</div><div class="card">${boardList(D.board.slice().sort((a, b) => b.xp - a.xp))}</div>`;
  },
  rating() {
    const tabs = ['day', 'week', 'all'].map(p => `<button class="chip ${U.period === p ? 'on' : ''}" data-period="${p}">${{ day: 'Сегодня', week: 'Неделя', all: 'Всё время' }[p]}</button>`).join('');
    const sel = isT() ? groupSel() : '';
    return `<h2>Рейтинг</h2>${sel}<div class="row" style="margin:10px 0">${tabs}</div><div class="card">${boardList(D.board.slice().sort((a, b) => b.xp - a.xp))}</div>`;
  },
  groups() {
    const vis = visGroups(), g = D.groups.find(x => x.id === U.grp && vis.includes(x));
    const chips = `<div class="row" style="margin-bottom:10px">${[['all', 'Все'], ['m', 'Мужской класс'], ['f', 'Женский класс']].map(([k, t]) => `<button class="chip ${U.sec === k ? 'on' : ''}" data-sec="${k}">${t}</button>`).join('')}</div>`;
    const form = `<form class="row" id="f-grp" style="gap:8px;margin-top:8px"><input type="text" id="gn" required placeholder="Название группы" style="max-width:320px" aria-label="Название группы"><select id="gg" aria-label="Класс" style="width:auto"><option value="">Без класса</option><option value="m" ${U.sec === 'm' ? 'selected' : ''}>Мужской класс</option><option value="f" ${U.sec === 'f' ? 'selected' : ''}>Женский класс</option></select><button class="btn alt">Создать</button></form>`;
    if (!D.groups.length) return `<h1>Создайте первую группу</h1><p class="mut">Ученики вступят в неё по коду приглашения.</p><div class="card" style="margin-top:14px">${form}</div>`;
    if (!g) return `${chips}<h1>${U.sec === 'm' ? 'Мужской класс' : 'Женский класс'}</h1><p class="mut">В этом классе пока нет групп. Создайте первую.</p><div class="card" style="margin-top:14px">${form}</div>`;
    const rows = D.members.slice().sort((a, b) => b.xp - a.xp), last = D.tasks.slice(0, 3), d = today(), old = addDays(d, -2), others = D.groups.filter(x => x.id !== g.id);
    const curLv = LV(g.level || 1) || LEVELS[0];
    const res = (t, id) => {
      const a = t.attempts.find(x => x.student_id === id);
      if (a?.finished_at) { const pct = Math.round(a.ok / a.n * 100); return pct >= 85 ? `<span class="tag ok">${pct}%</span>` : pct + '%' }
      return a ? '<span class="tag late">прервал(а)</span>' : '<span class="tag late">нет</span>';
    };
    const tr = r => `<tr><td>${esc(r.full_name)}${U.edit?.id === r.id ? `<form class="row" id="f-rename" style="margin-top:8px;gap:8px"><input type="text" id="rn" value="${esc(r.full_name)}" required style="flex:1;min-width:140px"><button class="btn sm">Сохранить</button></form>` : ''}</td><td class="n">${r.xp}</td><td class="n hide-s">${r.streak || 0}</td><td class="n hide-s">${r.last_active ? fmtS(r.last_active) : '—'}</td>${last.map(t => `<td class="n">${res(t, r.id)}</td>`).join('')}
      <td style="white-space:nowrap"><button class="btn sm alt" data-edit="name:${r.id}" title="Исправить имя" aria-label="Исправить имя ученика">✎ Имя</button> ${others.length ? `<select data-mv="${r.id}" aria-label="Перевести ученика" style="width:auto;max-width:130px"><option value="">Перевести…</option>${others.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select> ` : ''}<button class="btn sm del" data-rm="${r.id}">Убрать</button></td></tr>`;
    return `${chips}<div class="row" style="justify-content:space-between;align-items:flex-end"><div><h1>${esc(g.name)}</h1><p class="mut" style="margin:0">${plural(rows.length, 'ученик', 'ученика', 'учеников')} · <b>Текущая часть ${curLv.num}</b> (${CR(curLv.c).title})</p></div>
     ${vis.length ? `<select id="g-sel" aria-label="Группа" style="width:auto;min-width:220px">${vis.map(x => `<option value="${x.id}" ${x.id === g.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : ''}</div>
     <div class="grid" style="margin:16px 0"><div class="card"><div class="mut small">Код приглашения — продиктуйте или отправьте ученикам</div><div class="code">${esc(g.invite_code)}</div><button class="btn sm alt" data-copy="${esc(g.invite_code)}">Скопировать приглашение</button></div>
     <div class="card"><div class="mut small">Занимались сегодня</div><div style="font-size:34px;font-weight:800">${rows.filter(r => r.last_active === d).length} из ${rows.length}</div><div class="small mut">${rows.filter(r => !r.last_active || r.last_active < old).length} не заходили 3+ дня</div></div></div>
     ${rows.length ? `<div class="scroll"><table><thead><tr><th>Ученик</th><th class="n">Очки</th><th class="n hide-s">Серия</th><th class="n hide-s">Был(а)</th>${last.map(t => `<th class="n" title="${esc(t.title)}">${esc(t.title.slice(0, 14))}${t.title.length > 14 ? '…' : ''}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(tr).join('')}</tbody></table></div>` : '<p class="mut">Пока никто не вступил. Отправьте ученикам ссылку на приложение и код.</p>'}
     <details class="tree" style="margin-top:24px"><summary>Создать новую группу</summary>${form}</details>`;
  },
  tasks() { return isT() ? tasksTeacher('hw') : tasksStudent() },
  materials() { return materialsView() },
  exam() { return tasksTeacher('exam') },
  messages() { return messagesView() },
  progress() {
    if (!U.grp) return '<p class="mut">Сначала создайте группу.</p>';
    const bookLevels = LEVELS.filter(L => L.c === U.pbook);
    if (!bookLevels.some(L => L.n === U.plevel)) U.plevel = bookLevels[0]?.n || 1;
    const lv = U.plevel, c = D.idx[lv];
    const ls = c.lessons;
    const cell = (sid, n) => { const p = D.mprog.find(x => x.student_id === sid && x.level === lv && x.lesson === n); if (!p) return '<td class="n mut">·</td>';
      const col = p.passed ? 'var(--ok)' : p.attempts ? 'var(--cor)' : 'var(--mut)'; return `<td class="n" title="попыток: ${p.attempts}, решено в упражнениях: ${p.practiced}" style="color:${col};font-weight:700">${p.attempts ? p.best + (p.passed ? '✓' : '') : '✎'}</td>` };
    const bookTabs = COURSES.length > 1 ? `<div class="row" style="margin:8px 0">${COURSES.map(cr => `<button class="chip ${U.pbook === cr.id ? 'on' : ''}" data-pbook="${cr.id}">${esc(cr.title)}</button>`).join('')}</div>` : '';
    const idxPos = bookLevels.findIndex(L => L.n === lv);
    const prevBtn = idxPos > 0 ? `<button class="btn sm alt" data-plevel="${bookLevels[idxPos - 1].n}">← Пред.</button>` : '';
    const nextBtn = idxPos < bookLevels.length - 1 ? `<button class="btn sm alt" data-plevel="${bookLevels[idxPos + 1].n}">След. →</button>` : '';
    return `<h1>Статистика</h1>${groupSel()}${bookTabs}
     <div class="row" style="margin:10px 0;gap:8px">${prevBtn}<select id="plv-sel" aria-label="Выберите часть" style="width:auto;max-width:520px">${bookLevels.map(L => `<option value="${L.n}" ${L.n === lv ? 'selected' : ''}>${esc(L.title)}</option>`).join('')}</select>${nextBtn}</div>
     <p class="mut small">✓ — тест урока пройден (≥ ${c.pass_pct}%), число — лучший результат теста, ✎ — решал только упражнения. Наведите на ячейку, чтобы увидеть попытки.</p>
     <div class="card scroll"><table><thead><tr><th>Ученик</th><th class="n">Очки</th><th class="n">Серия</th>${ls.map(l => `<th class="n" title="${esc(l.title)}">${l.n}</th>`).join('')}</tr></thead><tbody>
     ${D.members.map(m => `<tr><td><b>${esc(m.full_name)}</b><div class="mut small">был(а) ${m.last_active ? fmtS(m.last_active) : '—'}</div></td><td class="n">${m.xp}</td><td class="n">${m.streak || 0}</td>${ls.map(l => cell(m.id, l.n)).join('')}</tr>`).join('') || `<tr><td colspan="${ls.length + 3}" class="mut">В группе пока нет учеников.</td></tr>`}</tbody></table></div>
     <h2>Рейтинг группы</h2><div class="row" style="margin:10px 0">${['day', 'week', 'all'].map(p => `<button class="chip ${U.period === p ? 'on' : ''}" data-period="${p}">${{ day: 'Сегодня', week: 'Неделя', all: 'Всё время' }[p]}</button>`).join('')}</div><div class="card">${boardList(D.board.slice().sort((a, b) => b.xp - a.xp))}</div>`;
  },
};
const MAT_KINDS = { note: 'Памятка / конспект', link: 'Ссылка', audio: 'Аудиоурок', file: 'Файл / PDF' };
function matItem(m, canDel) {
  const lv = m.level ? LV(m.level) : null;
  const href = m.url && /^https?:\/\//i.test(m.url) ? m.url : '';
  return `<div class="item" style="flex-wrap:wrap;align-items:flex-start"><div class="grow"><b>${esc(m.title)}</b> <span class="tag">${MAT_KINDS[m.kind] || 'Материал'}</span>${lv ? ` <span class="mut small">· ${esc(CR(lv.c).title)}, часть ${lv.num}</span>` : ''}${m.created_at ? `<div class="mut small">${fmtD(m.created_at.slice(0, 10))}</div>` : ''}${m.body ? `<div class="small" style="white-space:pre-wrap;margin-top:6px">${arw(m.body)}</div>` : ''}${href ? `<div style="margin-top:8px"><a class="btn sm alt" href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;text-decoration:none">Открыть материал ↗</a></div>` : ''}</div>${canDel ? `<button class="btn sm del" data-delmat="${m.id}">Удалить</button>` : ''}</div>`;
}
function materialsView() {
  if (!U.grp) return '<p class="mut">Сначала создайте группу.</p>';
  const g = D.groups.find(x => x.id === U.grp);
  return `<h1>Материал</h1>${groupSel()}
   <div class="card" style="margin:12px 0">
    <h3>Текущая часть группы «${esc(g?.name || '')}»</h3>
    <p class="mut small" style="margin:0 0 10px">Отображается в шапке группы и помогает ориентироваться в программе.</p>
    <select id="glv-sel" aria-label="Текущая часть группы" style="max-width:560px">${COURSES.map(c => `<optgroup label="${esc(c.title)}">${LEVELS.filter(L => L.c === c.id).map(L => `<option value="${L.n}" ${(g?.level || 1) === L.n ? 'selected' : ''}>${esc(L.title)}</option>`).join('')}</optgroup>`).join('')}</select>
   </div>
   <h2>Добавить материал для группы</h2>
   <form class="form card" id="f-mat">
    <div><label for="mat-t">Название</label><input type="text" id="mat-t" required maxlength="140" placeholder="Например: Конспект по пяти правилам"></div>
    <div class="row" style="gap:12px">
     <div style="flex:1;min-width:180px"><label for="mat-k">Тип</label><select id="mat-k">${Object.entries(MAT_KINDS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>
     <div style="flex:1;min-width:220px"><label for="mat-l">К какой части относится</label><select id="mat-l"><option value="">Ко всему курсу</option>${COURSES.map(c => `<optgroup label="${esc(c.title)}">${LEVELS.filter(L => L.c === c.id).map(L => `<option value="${L.n}">Часть ${L.num}: ${esc(L.title.replace(/^Часть \d+\.\s*/, '').slice(0, 48))}</option>`).join('')}</optgroup>`).join('')}</select></div>
    </div>
    <div><label for="mat-u">Ссылка (необязательно)</label><input type="text" id="mat-u" placeholder="https://..."></div>
    <div><label for="mat-b">Текст / памятка для учеников</label><textarea id="mat-b" maxlength="4000" placeholder="Краткие пояснения, вопросы для повторения или ссылки на источники"></textarea></div>
    <button class="btn">Добавить материал</button>
   </form>
   <h2 style="margin-top:24px">Материалы группы (${D.materials.length})</h2>
   <div class="list">${D.materials.map(m => matItem(m, true)).join('') || '<p class="mut">Материалы для этой группы пока не добавлены.</p>'}</div>`;
}
function courseCard(c) {
  const num = COURSES.indexOf(c) + 1;
  const lv = isT() ? null : curLevel(c.id), L = lv && LV(lv), tot = lv ? lastN(lv) : 0, done = lv ? lvDone(lv) : 0;
  return `<button class="li crs ${c.id}" data-course="${c.id}"><span class="cic" aria-hidden="true"><b>${num}</b><small>КНИГА</small></span><span class="grow"><span class="t">${c.title}</span><span class="sub2">(${c.sub})${L ? ` · часть ${L.num}: ${done} из ${tot}` : ''}</span></span><span>›</span></button>`;
}
const visGroups = () => D.groups.filter(g => U.sec === 'all' || g.gender === U.sec);
const MON = ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
const fmtS = d => { const [, m, day] = d.split('-'); return +day + ' ' + MON[m - 1] };
const fmtD = d => d ? d.split('-').reverse().join('.') : '';
const fmtDT = x => new Date(x).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const dtLocal = ms => { const x = new Date(ms - new Date().getTimezoneOffset() * 60000); return x.toISOString().slice(0, 16) };
const taskLessons = t => t.lessons?.length ? t.lessons.map(x => x.split('.').map(Number)) : Array.from({ length: t.lesson_to - t.lesson_from + 1 }, (_, i) => [t.level, t.lesson_from + i]);
const taskMeta = t => { const ls = taskLessons(t), lv = [...new Set(ls.map(x => x[0]))], ex = t.kind === 'exam';
  const partsTxt = lv.length > 3 ? plural(lv.length, 'часть', 'части', 'частей') : lv.map(lvName).join(', ');
  return `${partsTxt} · ${plural(ls.length, 'урок', 'урока', 'уроков')} · ${plural(t.n, 'вопрос', 'вопроса', 'вопросов')}${ex ? ` · ${t.minutes} мин` : ''} · ${ex ? `с ${fmtDT(t.open_from)} по ${fmtDT(t.due)}` : `сдать до ${fmtDT(t.due)}`}${t.pass_pct ? ` · проходной ${t.pass_pct}%` : ''}${ex && t.min_part_pct ? ` · не ниже ${t.min_part_pct}% в части` : ''}` };
const taskVis = t => t.kind === 'hw' || (t.show_results !== false && Date.now() > +new Date(t.due));   // виден ли ученику результат
const passTag = (t, a) => t.pass_pct ? (a.ok / a.n * 100 >= t.pass_pct ? ' · сдан' : ' · не сдан') : '';
function taskAct(t) {
  const a = t.mine, now = Date.now(), open = +new Date(t.open_from), due = +new Date(t.due);
  if (a?.finished_at) return taskVis(t) ? `<span class="tag ${t.pass_pct && a.ok / a.n * 100 < t.pass_pct ? 'late' : 'ok'}">${a.ok} из ${a.n}${passTag(t, a)}${a.late ? ' · с опозданием' : ''}</span>` : `<span class="tag ok">сдано${t.show_results !== false ? ' · результат после закрытия' : ''}</span>`;
  if (a) return '<span class="tag late">попытка прервана</span>';
  if (now < open) return `<span class="tag">откроется ${fmtDT(t.open_from)}</span>`;
  if (t.kind === 'exam' && now > due) return '<span class="tag late">срок прошёл</span>';
  return `<button class="btn sm" data-task="${t.id}">${t.kind === 'exam' ? 'Начать экзамен' : 'Выполнить'}</button>`;
}
const taskOpen = t => !t.mine && Date.now() >= +new Date(t.open_from) && (t.kind === 'hw' || Date.now() <= +new Date(t.due));
function tasksStudent() {
  const row = t => `<div class="item" style="flex-wrap:wrap"><div class="grow"><b>${esc(t.title)}</b> <span class="tag">${t.kind === 'exam' ? 'экзамен' : 'домашнее задание'}</span><div class="mut small">${taskMeta(t)}${t.kind === 'hw' && !t.mine && Date.now() > +new Date(t.due) ? ' · <b>срок прошёл, сдайте с опозданием</b>' : ''}</div></div>${taskAct(t)}</div>`;
  return `<h1>Задания</h1><p class="mut small">Попытка одна. Экзамен идёт по времени; домашнее задание — 3 очка за верный ответ и +20 за все верные.</p><div class="list">${D.tasks.map(row).join('') || '<p class="mut">Учитель пока ничего не задал.</p>'}</div>`;
}
function lessonTree() {
  return COURSES.map(c => `<details class="tree"${COURSES.length === 1 ? ' open' : ''}><summary><b>${esc(c.title)}</b> <span class="mut small">(${esc(c.sub)})</span></summary>` + LEVELS.filter(L => L.c === c.id).map(L => {
    const ls = (D.idx[L.n]?.lessons || []).filter(l => !l.review), units = [];
    for (const l of ls) { const u = l.unit || ''; if (u && units.length && units[units.length - 1].u === u) units[units.length - 1].ls.push(l); else units.push({ u, ls: [l] }) }
    const box = (label, arr) => `<label class="ck"><input type="checkbox" name="les" value="${arr.map(l => L.n + '.' + l.n).join(',')}"> ${label}</label>`;
    return `<details class="tree"><summary>${esc(L.title)}</summary><label class="ck"><input type="checkbox" data-all="1"> <b>Вся часть</b> <span class="mut small">(${plural(ls.length, 'урок', 'урока', 'уроков')})</span></label>
      ${units.map(x => x.u ? box(`${arw(x.u.replace(/\s*\(\d+ уро\S+\)$/, ''))} <span class="mut small">(уроки ${x.ls[0].n}${x.ls.length > 1 ? '–' + x.ls[x.ls.length - 1].n : ''})</span>`, x.ls) : x.ls.map(l => box(`${l.n}. ${arw(l.title)}`, [l])).join('')).join('')}</details>`;
  }).join('') + '</details>').join('');
}
function examPartTree() {
  return COURSES.map((c, idx) => {
    const parts = LEVELS.filter(L => L.c === c.id);
    return `<details class="ex-vol"><summary>Книга ${idx + 1} — ${esc(c.title)}</summary><div class="ex-list"><label class="ck"><input type="checkbox" data-all="1"> <b>вся книга</b></label>` + parts.map(L => {
      const ls = (D.idx[L.n]?.lessons || []).filter(l => !l.review);
      const qTot = ls.reduce((s, l) => s + (l.q_n || 0), 0);
      const val = ls.map(l => L.n + '.' + l.n).join(',');
      const shortT = L.title.replace(/^Часть\s+\d+\.\s*/, '');
      return `<label class="ck"><input type="checkbox" name="les" value="${val}"> <span><b>Часть ${L.num} — ${esc(shortT)}</b> <span class="mut">(${ls.length} · ${qTot})</span></span></label>`;
    }).join('') + '</div></details>';
  }).join('');
}
function tasksTeacher(kind) {
  if (!U.grp) return '<p class="mut">Сначала создайте группу.</p>';
  const ex = kind === 'exam', list = D.tasks.filter(t => t.kind === kind), now = Date.now();
  const res = t => D.members.filter(m => !t.students || t.students.includes(m.id)).map(m => { const a = t.attempts.find(x => x.student_id === m.id); return `<tr><td>${esc(m.full_name)}</td><td class="n">${a?.finished_at ? `<b>${a.ok} из ${a.n}</b> (${Math.round(a.ok / a.n * 100)}%)${passTag(t, a)}${a.late ? ' · поздно' : ''}` : a ? 'прервал(а)' : '<span class="mut">не сдавал(а)</span>'}</td></tr>` }).join('');
  const assigned = `<h2>${ex ? 'Назначенные экзамены' : 'Заданные'}</h2>${list.map(t => `<div class="card" style="margin-top:12px;max-width:600px"><div class="row" style="justify-content:space-between"><div><b>${esc(t.title)}</b>${t.students ? ` <span class="tag">выбранным: ${t.students.length}</span>` : ''}<div class="mut small">${taskMeta(t)}</div></div><button class="btn sm del" data-deltask="${t.id}">Удалить</button></div>
     <details style="margin-top:8px"><summary class="small" style="cursor:pointer;font-weight:700">Результаты: сдали ${t.attempts.filter(a => a.finished_at).length} из ${t.students ? t.students.length : D.members.length}</summary><table><tbody>${res(t)}</tbody></table></details></div>`).join('') || `<p class="mut">Пока ничего не ${ex ? 'назначено' : 'задано'}.</p>`}`;
  if (ex) {
    return `<h1>Новый экзамен</h1>${groupSel()}
   <form class="form card ex-form" id="f-task" data-kind="exam">
    <div><label for="tt">Название</label><input type="text" id="tt" required maxlength="120" value="Экзамен, ${new Date().toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}"></div>
    <div><label>Какие части входят в экзамен</label><p class="mut small" style="margin:0 0 6px">В скобках: уроков · вопросов.</p>${examPartTree()}</div>
    <div class="ex-nums"><div><label for="tn">Вопросов</label><input type="text" inputmode="numeric" id="tn" value="30" required></div><div><label for="tm">Минут</label><input type="text" inputmode="numeric" id="tm" value="40" required></div></div>
    <div class="ex-grid2"><div><label for="ts">Открывается</label><input type="datetime-local" id="ts" value="${dtLocal(now)}" required></div><div><label for="td">Закрывается</label><input type="datetime-local" id="td" value="${dtLocal(now + 2 * 864e5)}" required></div></div>
    <div class="ex-grid2"><div><label for="tp">Проходной балл, % от всего экзамена</label><input type="text" inputmode="numeric" id="tp" class="sm-num" value="85"></div><div><label for="tpm">Не ниже, % в каждой части</label><input type="text" inputmode="numeric" id="tpm" class="sm-num" value="70"></div></div>
    <label class="ck"><input type="checkbox" id="tsr" checked> <b>Показать ученикам результат после закрытия экзамена</b></label>
    <p class="mut small" style="margin:-8px 0 0">0 — без проходного балла. «Каждая часть» — каждая выбранная часть по отдельности.</p>
    <div><label>Кому</label><p class="mut small" style="margin:0 0 4px">Если никого не отметить, экзамен получит вся группа. Если отметить учеников, экзамен увидят только они.</p>
     <details class="ex-vol"><summary>Только выбранным ученикам</summary><div class="ex-list">${D.members.map(m => `<label class="ck"><input type="checkbox" name="stu" value="${m.id}"> ${esc(m.full_name)}</label>`).join('') || '<p class="mut small">В группе пока нет учеников.</p>'}</div></details></div>
    <button class="btn ex-submit">Создать экзамен</button></form>${assigned}`;
  }
  return `<h1>Задания</h1>${groupSel()}
   <h2>Новое домашнее задание</h2>
   <form class="form card" id="f-task" data-kind="hw">
    <div><label for="tt">Название</label><input type="text" id="tt" required maxlength="120" value="" placeholder="Например: Имена и атрибуты Аллаха"></div>
    <div><label>По каким урокам задание</label><p class="mut small" style="margin:0 0 6px">Раскройте часть и отметьте уроки. Можно выбрать из нескольких частей.</p>${lessonTree()}</div>
    <div class="row" style="gap:16px"><div><label for="tn">Вопросов</label><input type="text" inputmode="numeric" id="tn" value="15" required style="width:90px"></div></div>
    <div class="row" style="gap:16px"><div><label for="ts">Открывается</label><input type="datetime-local" id="ts" value="${dtLocal(now)}" required style="width:auto"></div><div><label for="td">Срок сдачи</label><input type="datetime-local" id="td" value="${dtLocal(now + 7 * 864e5)}" required style="width:auto"></div></div>
    <div><label>Кому</label><p class="mut small" style="margin:0 0 6px">Если никого не отметить, задание получит вся группа. Если отметить учеников, его увидят только они.</p>
     <details class="tree"><summary>Только выбранным ученикам</summary>${D.members.map(m => `<label class="ck"><input type="checkbox" name="stu" value="${m.id}"> ${esc(m.full_name)}</label>`).join('') || '<p class="mut small">В группе пока нет учеников.</p>'}</details></div>
    <button class="btn">Задать группе</button></form>${assigned}`;
}
function messagesView() {
  const opts = [`<option value="all:">Всем ученикам</option>`, `<option value="class:m">Мужской класс</option>`, `<option value="class:f">Женский класс</option>`]
    .concat(D.groups.map(g => `<option value="group:${g.id}">Группа: ${esc(g.name)}</option>`), D.members.map(m => `<option value="student:${m.id}">${esc(m.full_name)}</option>`));
  return `<h1>Сообщения</h1><form class="form card" id="f-msg"><div><label for="mk">Кому</label><select id="mk">${opts.join('')}</select><div class="mut small">Отдельные ученики — из выбранной группы.</div></div>
    <div><label for="mt">Заголовок</label><input type="text" id="mt" required maxlength="120"></div><div><label for="mb">Текст</label><textarea id="mb" required maxlength="4000"></textarea></div><button class="btn">Отправить</button></form>
   <h3 style="margin-top:22px">Отправленные</h3><div class="list">${D.sent.map(m => `<div class="item" style="flex-wrap:wrap"><div class="grow"><b>${esc(m.title)}</b><div class="mut small">${esc(m.target)} · ${fmtD(m.created_at.slice(0, 10))} · прочитали ${m.read} из ${m.total}</div><div class="small" style="white-space:pre-wrap;margin-top:4px">${esc(m.body)}</div></div><button class="btn sm del" data-delmsg="${m.id}">Удалить</button></div>`).join('') || '<p class="mut">Пока ничего не отправлено.</p>'}</div>`;
}
async function openInbox() {
  $('ov').classList.add('show');
  $('ov').innerHTML = `<div class="qz"><div class="qtop"><button class="x" data-act="close" aria-label="Закрыть">×</button><b>Сообщения учителя</b></div><div class="list" style="margin-top:14px">${D.inbox.map(m => `<div class="item" style="${m.read ? '' : 'border-color:var(--ind)'}"><div class="grow"><b>${esc(m.title)}</b><div class="mut small">${fmtD(m.created_at.slice(0, 10))}${m.read ? '' : ' · новое'}</div><div style="white-space:pre-wrap;margin-top:6px">${esc(m.body)}</div></div></div>`).join('') || '<p class="mut">Сообщений пока нет.</p>'}</div></div>`;
  if (D.inbox.some(m => !m.read)) { await API.markRead(); D.inbox = await API.inbox(D.me.id); bell() }
}
const groupSel = () => D.groups.length > 1 ? `<div class="row">${D.groups.map(g => `<button class="chip ${U.grp === g.id ? 'on' : ''}" data-grp="${g.id}">${esc(g.name)}</button>`).join('')}</div>` : '';
const boardList = rows => rows.length ? `<div class="list">${rows.map((r, i) => `<div class="item" style="${r.id === D.me.id ? 'border-color:var(--ind)' : ''}"><b style="width:24px">${i + 1}</b><div class="grow">${esc(r.full_name)}<div class="mut small">${plural(r.passed, 'урок пройден', 'урока пройдено', 'уроков пройдено')}</div></div><b>${r.xp}</b></div>`).join('')}</div>` : '<p class="mut">Пока пусто.</p>';

function lessonView() {
  const [lv, n] = U.lesson, c = D.content[lv], l = c.lessons.find(x => x.n === n), p = pr(lv, n);
  const tables = (l.tables || []).map(t => `<div class="card scroll" style="margin-top:14px"><h3>${arw(t.title)}</h3><table><thead><tr>${t.head.map(h => `<th>${arw(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(x => `<td class="${isAr(x) ? 'ar tcell' : ''}">${isAr(x) ? esc(x) : arw(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
  const ayat = (l.ayat || []).length ? `<div class="card" style="margin-top:14px"><h3>Из Корана <span class="mut small" style="font-weight:600">· чтение Хафса от Асыма</span></h3>${l.ayat.map(a => `<div class="ayah"><div class="ar">﴿${esc(a.text)}﴾</div><div class="mut small">${esc(a.sura)} (${a.sura_no}), ${a.ayah}${a.meaning ? ` · смысл: «${esc(a.meaning)}»` : ''}</div>${a.note ? `<div class="small"><b>${arw(a.note)}</b></div>` : ''}</div>`).join('')}</div>` : '';
  const vhead = v => v.source.includes('مائة المعاني') ? 'Из «Ста байтов» <span class="mut small" style="font-weight:600">· читать и разбирать, наизусть не учить</span>' : v.source.includes('لامية') ? 'Из «Ламийи» <span class="mut small" style="font-weight:600">· дополнительно, без заучивания</span>' : v.source.includes('شذا') ? 'Из «Шазы»' : v.source.includes('المفتاح') ? 'Из «Мифтаха»' : v.source.includes('مراح') ? 'Из «Мараха»' : 'Из «Бакуры»';
  const bayt = m => typeof m === 'string' ? `<div class="ar verse">${esc(m.replace(' ... ', ' ۞ '))}</div>` : `<div class="bayt"><div class="ar verse">${esc(m.ar.replace(' ... ', ' ۞ '))}</div><p class="bm"><b>Смысл:</b> ${arw(m.ru)}</p>${(m.words || []).length ? `<p class="bw">${m.words.map(w => `<span><span class="ar">${esc(w[0])}</span> — ${esc(w[1])}</span>`).join('')}</p>` : ''}</div>`;
  const vs = [].concat(l.verses || []).map(v => `<div class="card" style="margin-top:14px"><h3>${vhead(v)}</h3>${v.lines.map(bayt).join('')}<p class="mut small">${arw(v.note)}<br>${arw(v.source)}</p></div>`).join('');
  const shItem = t => {
    if (typeof t === 'string') return `<p>${arw(t)}</p>`;
    if (t.type === 'ayah') return `<div class="blk blk-ayah"><div class="lbl">Аят Корана</div>${t.ar ? `<div class="ar" style="font-size:21px;margin:4px 0">﴿${esc(t.ar)}﴾</div>` : ''}<p>${arw(t.text)}</p>${t.ref ? `<div class="ref">${arw(t.ref)}</div>` : ''}</div>`;
    if (t.type === 'hadith') return `<div class="blk blk-hadith"><div class="lbl">${t.label ? esc(t.label) : 'Хадис'}</div>${t.ar ? `<div class="ar" style="font-size:20px;margin:4px 0">${esc(t.ar)}</div>` : ''}<p>${arw(t.text)}</p>${t.ref ? `<div class="ref">${arw(t.ref)}</div>` : ''}</div>`;
    if (t.type === 'scholar') return `<div class="blk blk-scholar"><div class="lbl">${t.author ? 'Слова учёного · ' + esc(t.author) : 'Слова учёных'}</div><p>${arw(t.text)}</p>${t.ref ? `<div class="ref">${arw(t.ref)}</div>` : ''}</div>`;
    if (t.type === 'note') return `<div class="blk blk-note"><div class="lbl">Примечание переводчика</div><p>${arw(t.text)}</p></div>`;
    return `<p>${arw(t.text || '')}</p>`;
  };
  const matnLbl = LV(lv)?.c === 'hamawiyya' ? 'текст «Фатх Рабб аль-Барийя»' : LV(lv)?.c === 'wasitiyya' ? 'текст «аль-‘Акида аль-Васитийя»' : LV(lv)?.c === 'tawhid' ? 'текст «Китаб ат-Таухид»' : LV(lv)?.c === 'muthla' ? 'текст «аль-Кава‘ид аль-Мусля»' : 'текст «Акыды»';
  const sharh = (l.sharh || []).length ? `<div class="card" style="margin-top:14px"><h3>Матн и шарх</h3><p class="mut small" style="margin:0 0 10px;line-height:1.7"><span class="lg lg-m">Матн</span> ${matnLbl} · <span class="lg lg-s">Шарх</span> разъяснение Ибн Усаймина · <span class="lg lg-a">Аят</span> · <span class="lg lg-h">Хадис</span> · <span class="lg lg-u">Слова учёных</span></p>${l.sharh.map((x, i) => `<details class="sh"${i === 0 ? ' open' : ''}><summary>${arw(x.title)}</summary>${(x.matn || []).length ? `<div class="mtn${x.matn_kind === 'sharh' ? ' q' : ''}"><div class="lbl">${x.matn_kind === 'sharh' ? 'Текст шарха (оригинал)' : 'Матн · ' + matnLbl}</div>${x.matn.map(bayt).join('')}${x.matn_ru ? `<p class="mru"><b>Перевод:</b> ${arw(x.matn_ru)}</p>` : ''}</div>` : ''}<div class="shr"><div class="lbl">Шарх · разъяснение Мухаммада ибн Салиха аль-Усаймина</div>${x.body.map(shItem).join('')}${x.src ? `<p class="mut small">${arw(x.src)}</p>` : ''}</div></details>`).join('')}</div>` : '';
  const theoryCard = (l.theory || []).length ? `<div class="card" style="margin-top:14px">${l.theory.map(t => `<p>${arw(t)}</p>`).join('')}</div>` : '';
  const terms = (l.terms || []).length ? `<div class="card" style="margin-top:14px"><h3>Термины</h3>${l.terms.map(t => `<div class="term"><span class="ar">${esc(t.ar)}</span><span>${arw(t.ru)}</span></div>`).join('')}</div>` : '';
  const exs = (l.examples || []).length ? `<div class="card" style="margin-top:14px"><h3>Примеры</h3>${l.examples.map(x => `<div class="ayah"><div class="mut small" style="font-weight:700">${arw(x.label)}</div><div class="ar" style="font-size:22px">${esc(x.ar)}</div></div>`).join('')}</div>` : '';
  const wr = l.written && (l.written.ar || []).length ? `<div class="card" style="margin-top:14px"><h3>Письменное задание <span class="mut small" style="font-weight:600">· в тетради, проверяет учитель</span></h3><ol class="wr">${l.written.ar.map(x => `<li class="ar">${esc(x)}</li>`).join('')}</ol>${l.written.ru ? `<p class="mut small">${arw(l.written.ru)}</p>` : ''}</div>` : '';
  const need = l.test_n, pass = c.pass_pct, sarf = isSarf(lv), pbest = p?.practice_best || 0, pdone = pbest >= PRACT || !!p?.passed, topen = testOpen(lv, n);
  return `<button class="chip" data-act="back">← ${lvName(lv)}</button>
   <h1 style="margin:.4em 0 .1em">${n}. ${arw(l.title)}</h1><p class="mut" style="margin:0">${arw(l.goal)}</p>
   ${p ? `<p>${p.passed ? `<span class="tag ok">Пройден · лучший результат ${p.best}%</span>` : p.attempts ? `<span class="tag late">Лучший результат ${p.best}% · нужно ${pass}%</span>` : ''}</p>` : ''}
   ${theoryCard}${sharh}${terms}${exs}${tables}${vs}${ayat}${wr}
   <div class="card sticky-act" style="margin-top:14px">
    ${sarf && !l.final ? `<div class="steps">
      <div class="step"><div class="sn ${pdone ? 'ok' : ''}">${pdone ? '✓' : '1'}</div><div class="sb"><b>Шаг 1. Упражнения</b><span class="mut small">${pdone ? `Пройдено · лучший результат ${pbest}%` : pbest ? `Лучший результат ${pbest}% · нужно ${PRACT}%` : `Тренировка: ${[(l.terms || []).length ? 'термины' : '', l.questions.some(q => rootItem(q)) ? 'корень' : '', pronTables(l).length ? 'таблица' : '', (l.drills || []).some(d => d.t === 'pairs') ? 'пары' : '', (l.drills || []).some(d => d.t === 'sort') ? 'группы' : '', (l.drills || []).some(d => d.t === 'fill') ? 'цепочка форм' : '', 'вопросы'].filter(Boolean).join(', ')}. Нужно ${PRACT}% верных`}</span></div><button class="btn ${topen ? 'alt' : ''} sm" data-quiz="practice">${pdone ? 'Повторить' : 'Начать'}</button></div>
      <div class="step ${topen ? '' : 'off'}"><div class="sn ${p?.passed ? 'ok' : ''}">${p?.passed ? '✓' : topen ? '2' : '🔒'}</div><div class="sb"><b>Шаг 2. Тест</b><span class="mut small">${topen ? `${need} вопросов${pronTables(l).length || (l.drills || []).some(d => d.t === 'fill') || l.review ? ' и таблица' : ''}, без подсказок. Нужно ${pass}% — и откроется следующий урок` : 'Откроется после упражнений'}</span></div><button class="btn ${topen ? '' : 'alt'} sm" data-quiz="test" ${topen ? '' : 'data-locked="1"'}>${p?.passed ? 'Ещё раз' : 'Начать'}</button></div></div>
     <p class="mut small" style="margin:.6em 0 0">Упражнения: 1 очко за верный ответ (до 30 в день на урок). Тест: 2 очка за ответ раз в день, +50 за первое прохождение.</p>`
    : `<div class="row" style="gap:10px">${l.final ? '' : `<button class="btn alt" data-quiz="practice">Упражнения · ${Math.min(20, l.questions.length)} вопросов</button>`}
    <button class="btn" data-quiz="test">${l.final ? 'Экзамен' : 'Тест'} · ${need} вопросов</button></div>
    <p class="mut small" style="margin:.6em 0 0">${sarf ? `Экзамен — без подсказок, разбор ошибок в конце. Открывает следующую часть при ${pass}% верных.` : `Тест открывает следующий урок при ${pass}% верных. Упражнения: 1 очко за верный ответ (до 30 в день на урок), тест: 2 очка за ответ раз в день, +50 за первое прохождение.`}</p>`}</div>`;
}

/* ===== тест и упражнения ===== */
let Q = null;
async function startQuiz(kind) {
  const [lv, n] = U.lesson, l = D.content[lv].lessons.find(x => x.n === n);
  const mix = n => { const sh = shuf(l.questions.filter(x => x.kind === 'sharh')).slice(0, Math.round(n / 4)); return shuf(sh.concat(shuf(l.questions.filter(x => x.kind !== 'sharh')).slice(0, n - sh.length))); };
  const sarf = isSarf(lv), quiet = sarf && kind === 'test';
  let extra = [], cards = [], want = kind === 'test' ? l.test_n : 20;
  if (sarf) {
    const src = l.review ? covered(lv, l).concat([l]) : [l];   // проверочный урок берёт задания пройденных уроков
    const tb = shuf(src.flatMap(x => pronTables(x).concat(fillDrills(x))))[0];   // таблица спряжения или цепочка форм
    if (tb) extra.push(tb);
    if (kind !== 'test') { const g = shuf(src.flatMap(gameDrills))[0]; if (g) extra.push(g) }   // пары или группы — только в упражнениях
    if (kind !== 'test') want = Math.max(8, want - extra.reduce((a, x) => a + units(x), 0));
    if (kind !== 'test') cards = (l.terms || []).map(t => ({ t: 'card', ar: t.ar, ru: t.ru }));
  }
  const even = k => { const g = {}; shuf(l.questions).forEach(q => (g[q.kind] = g[q.kind] || []).push(q)); const ks = shuf(Object.keys(g)), out = []; for (let i = 0; out.length < k && ks.some(x => g[x].length); i++) { const a = g[ks[i % ks.length]]; if (a.length) out.push(a.pop()) } return shuf(out) };   // поровну из всех тем урока
  const pick0 = l.review ? mix(want) : quiet ? even(want) : shuf(l.questions).slice(0, want);
  const cut = [Math.ceil(pick0.length / 3), Math.ceil(pick0.length * 2 / 3)];
  const pick = cards.concat(extra.length === 2 ? pick0.slice(0, cut[0]).concat(extra[0], pick0.slice(cut[0], cut[1]), extra[1], pick0.slice(cut[1])) : extra.length ? pick0.slice(0, Math.ceil(pick0.length / 2)).concat(extra, pick0.slice(Math.ceil(pick0.length / 2))) : pick0).map(q => q.t ? q : (sarf && rootItem(q)) || q);
  Q = { kind, lv, n, quiet, rev: [], list: pick.map(q => q.options ? ({ ...q, order: shuf(q.options.map((_, i) => i)) }) : q), at: 0, ok: 0, first: 0, ans: null, pick: null, log: [], tok: isT() ? Promise.resolve(null) : API.start(`${kind}:${lv}.${n}`).catch(e => { fail(e); return null }) };
  $('ov').classList.add('show'); drawQ();
}
let TM = null;
async function startTask(id) {
  const t = D.tasks.find(x => x.id === id); if (!t) return;
  const ls = taskLessons(t), lvs = [...new Set(ls.map(x => x[0]))], want = new Set(ls.map(x => x.join('.')));
  await Promise.all(lvs.map(loadLevel));
  let pool = []; for (const lv of lvs) for (const l of D.content[lv].lessons) if (!l.review && want.has(lv + '.' + l.n)) pool = pool.concat(l.questions);
  if (pool.length < 3) throw new Error('В этих уроках нет вопросов');
  const st = await API.taskStart(id);
  Q = { kind: 'task', task: t, list: shuf(pool).slice(0, t.n).map(q => ({ ...q, order: shuf(q.options.map((_, i) => i)) })), at: 0, ok: 0, first: 0, ans: null, pick: null, log: [], end: t.kind === 'exam' ? new Date(st).getTime() + t.minutes * 60000 : null };
  $('ov').classList.add('show'); drawQ();
  clearInterval(TM); if (Q.end) TM = setInterval(() => { if (!Q || Q.kind !== 'task') return clearInterval(TM); const left = Math.max(0, Q.end - Date.now()), el = $('tm'); if (el) el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (left <= 0) { clearInterval(TM); toast('Время вышло'); finish() } }, 500);
}
async function finishTask() {
  const t = Q.task, k = Q.ok, log = Q.log; clearInterval(TM);
  $('ov').innerHTML = '<div class="qz"><div class="loading">Сохраняем результат…</div></div>'; let r = null;
  try { r = await API.taskSubmit(t.id, Q.first, k); await API.record(log).catch(() => {}); D.tasks = await API.myTasks(D.me.id); await refreshSrs(); D.me = await API.me(D.me.id); D.board = await API.board(U.period) } catch (e) { fail(e) }
  const ok = r ? r.ok : k;
  $('ov').innerHTML = `<div class="qz"><div class="res"><div class="mut" style="font-weight:700">${t.kind === 'exam' ? 'Экзамен сдан' : 'Задание сдано'}</div>${taskVis(t) ? `<div class="score">${Math.round(ok / t.n * 100)}%</div><p>${ok} из ${t.n} верно${r?.xp ? ` · <b>+${r.xp} очков</b>` : ''}</p>` : `<p style="margin:16px 0">${t.show_results !== false ? 'Результат появится в «Заданиях» после закрытия экзамена: ' + fmtDT(t.due) + '.' : 'Результат сообщит учитель.'}</p>`}<p class="mut">Учитель увидит результат.</p><button class="btn" data-act="close">Готово</button></div></div>`;
  Q = null;
}
async function startQuick() {
  const list = shuf(D.pool || []).slice(0, 10); if (list.length < 4) return;
  Q = { kind: 'quick', lv: null, n: null, list: list.map(q => ({ ...q, order: shuf(q.options.map((_, i) => i)) })), at: 0, ok: 0, first: 0, ans: null, pick: null, log: [], tok: API.start('quick').catch(e => { fail(e); return null }) };
  $('ov').classList.add('show'); drawQ();
}
async function finishQuick() {
  const total = Q.first, k = Q.ok, log = Q.log;
  $('ov').innerHTML = '<div class="qz"><div class="loading">Сохраняем результат…</div></div>'; let r = null;
  try { const tok = await Q.tok; if (!tok) throw new Error('Нет связи с сервером. Пройдите ещё раз'); r = await API.quick(tok, log); D.me = await API.me(D.me.id); await refreshSrs(); D.board = await API.board(U.period) } catch (e) { fail(e) }
  $('ov').innerHTML = `<div class="qz"><div class="res"><div class="mut" style="font-weight:700">Тренировка завершена</div><div class="score">${Math.round(k / total * 100)}%</div><p>${k} из ${total} верно${r?.xp ? ` · <b>+${r.xp} очков</b>` : ''}</p><p class="mut">За быструю тренировку — до 10 очков в день.</p><button class="btn" data-act="close">Готово</button></div></div>`;
  Q = null;
}
async function startDaily() {
  const pl = dailyPlan(); if (pl.list.length < 3) return;
  Q = { kind: 'daily', lv: null, n: null, list: pl.list.map(q => ({ ...q, order: shuf(q.options.map((_, i) => i)) })), at: 0, ok: 0, first: 0, ans: null, pick: null, log: [], tok: API.start('daily').catch(e => { fail(e); return null }) };
  $('ov').classList.add('show'); drawQ();
}
/* ===== сарф: карточки терминов, корень, таблица спряжения ===== */
const isSarf = lv => lv >= 1;   // упражнения → тест, карточки, пары, группы
const PRACT = 70;   // тест открывается после упражнений с таким процентом
const testOpen = (lv, n) => { if (!isSarf(lv) || isT()) return true; const p = pr(lv, n), l = D.content[lv]?.lessons.find(x => x.n === n); return !!(l?.final || p?.passed || (p?.practice_best || 0) >= PRACT) };
const bare = s => s.replace(/[ً-ْٰـ]/g, '');
const nrm = c => 'أإآؤئء'.includes(c) ? 'ء' : c;
// вопрос «найдите корень» → нажать корневые буквы в самом слове (если все они есть в слове как написаны)
function rootItem(q) {
  if (q.kind !== 'root' || !q.ar || !q.options) return null;
  const root = q.options[q.answer].split(' ').filter(Boolean), word = q.ar.trim();
  if (root.length < 3 || root.length > 4 || /\s/.test(word)) return null;
  const cl = []; for (const ch of word) { if (/[ً-ْٰـ]/.test(ch)) { if (cl.length) cl[cl.length - 1].s += ch } else cl.push({ c: ch, s: ch }) }
  if (word.includes('ّ')) return null;   // удвоенную букву дважды не нажать
  let i = 0; for (const x of cl) if (i < root.length && nrm(x.c) === nrm(root[i])) i++;
  if (i < root.length || cl.length <= root.length) return null;   // слово из одних корневых букв — обычным вопросом
  return { t: 'root', id: q.id, kind: q.kind, ar: word, root, cl, explain: q.explain, sel: [] };
}
// таблицы «местоимение → форма»: один столбец, кусок до 7 строк
function pronTables(l) {
  const out = [];
  for (const t of l.tables || []) {
    if (t.head[0] !== 'Местоимение') continue; const tr = t.head[1] === 'Перевод' ? 1 : 0;
    for (let c = tr + 1; c < t.head.length; c++) {
      const rows = t.rows.map(r => ({ pr: r[0], ru: tr ? r[1] : '', f: r[c] })).filter(r => r.f && isAr(r.f));
      if (rows.length < 4) continue;
      const parts = rows.length > 8 ? [rows.slice(0, 6), rows.slice(6)] : [rows];
      for (const p of parts) { const bank = shuf([...new Set(p.map(r => r.f))]); if (bank.length >= 3) out.push({ t: 'table', title: t.title, col: t.head[c], rows: p, bank, fill: p.map(() => null), bad: p.map(() => false), cur: 0 }) }
    }
  }
  return out;
}
const mkTable = (title, col, rows) => { const bank = shuf([...new Set(rows.map(r => r.f))]); return { t: 'table', title, col, rows, bank, fill: rows.map(() => null), bad: rows.map(() => false), cur: 0 } };
// цепочки форм из l.drills: [подпись, вид формы, форма]
const fillDrills = l => (l.drills || []).filter(d => d.t === 'fill').map(d => mkTable(d.title, '', shuf(d.rows.map(r => ({ pr: r[0], ru: r[1], f: r[2] }))).sort((a, b) => d.rows.findIndex(r => r[2] === a.f) - d.rows.findIndex(r => r[2] === b.f))));
// пары и группы из l.drills
function gameDrills(l) {
  return (l.drills || []).map(d => {
    if (d.t === 'pairs') { const used = new Set(), it = []; for (const p of shuf(d.items)) { if (it.length < 5 && !used.has(p[1])) { used.add(p[1]); it.push(p) } } return it.length >= 4 ? { t: 'pairs', title: d.title, left: it.map(p => p[0]), right: shuf(it.map(p => p[1])), map: Object.fromEntries(it), done: [], bad: [], sel: null, miss: null } : null }
    if (d.t === 'sort') { const it = shuf(d.items).slice(0, 8); return { t: 'sort', title: d.title, groups: d.groups, items: it, cur: 0, bad: it.map(() => false), miss: null } }
    return null;
  }).filter(Boolean);
}
const units = x => x.t === 'table' ? x.rows.length : x.t === 'pairs' ? x.left.length : x.t === 'sort' ? x.items.length : 1;
const covered = (lv, l) => { const ls = D.content[lv].lessons, prev = ls.filter(x => x.review && x.n < l.n).map(x => x.n).pop() || 0; return ls.filter(x => x.n > prev && x.n < l.n) };
function drawPairs(q) {
  const done = Q.ans != null;
  $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">${arw(q.title)}</div>
   <div class="pairs" dir="rtl"><div>${q.left.map((w, i) => `<button class="opt ${isAr(w) ? 'ar' : ''} ${q.done.includes(w) ? (q.bad.includes(w) ? 'wrong' : 'good') : q.sel === i ? 'sel' : ''} ${q.miss && q.miss[0] === i ? 'wrong' : ''}" data-pl="${i}" ${q.done.includes(w) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>
   <div>${q.right.map((w, i) => `<button class="opt ${isAr(w) ? 'ar' : ''} ${q.done.some(x => q.map[x] === w) ? 'good' : ''} ${q.miss && q.miss[1] === i ? 'wrong' : ''}" data-pr="${i}" ${q.done.some(x => q.map[x] === w) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div></div>
   <div class="fb">${done ? `<div class="fbbox ${q.bad.length ? 'w' : 'g'}">${q.bad.length ? 'Красным отмечены слова, где была ошибка.' : 'Все пары собраны без ошибок!'}</div>${nextBtn()}` : `<p class="mut small" style="text-align:center">Нажмите слово, затем его пару.</p>`}</div></div>`;
}
function pairTap(side, i) {
  const q = Q.list[Q.at]; if (Q.ans != null || q.t !== 'pairs') return; q.miss = null;
  if (side === 'l') { q.sel = i; return drawPairs(q) }
  if (q.sel == null) return; const w = q.left[q.sel];
  if (q.map[w] === q.right[i]) { q.done.push(w); q.sel = null; if (q.done.length === q.left.length) { q.left.forEach(x => { Q.first++; if (!q.bad.includes(x)) Q.ok++ }); Q.ans = true } }
  else { if (!q.bad.includes(w)) q.bad.push(w); q.miss = [q.sel, i] }
  drawPairs(q);
}
function drawSort(q) {
  const done = Q.ans != null, it = q.items[q.cur];
  $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">${arw(q.title)}${done ? '' : ` · ${q.cur + 1} из ${q.items.length}`}</div>
   ${done ? `<div class="sres">${q.items.map((x, i) => `<div class="${q.bad[i] ? 'bad' : 'good'}"><span class="${isAr(x[0]) ? 'ar' : 'small'}">${esc(x[0])}</span><span class="${isAr(q.groups[x[1]]) ? 'ar' : 'small'}">${esc(q.groups[x[1]])}</span></div>`).join('')}</div>` : `<div class="${isAr(it[0]) ? 'ar ' : ''}qbig" style="font-size:${isAr(it[0]) ? 'clamp(32px,8vw,48px)' : '22px;font-weight:700;line-height:1.35'}">${esc(it[0])}</div><div class="bank two" dir="${isAr(q.groups[0]) ? 'rtl' : 'ltr'}">${q.groups.map((g, i) => `<button class="opt ${isAr(g) ? 'ar' : ''} ${q.miss === i ? 'wrong' : ''}" data-sg="${i}">${esc(g)}</button>`).join('')}</div>`}
   <div class="fb">${done ? `<div class="fbbox ${q.bad.some(Boolean) ? 'w' : 'g'}">${q.bad.some(Boolean) ? 'Красным отмечены глаголы, где была ошибка.' : 'Всё разложено без ошибок!'}</div>${nextBtn()}` : ''}</div></div>`;
}
function sortTap(i) {
  const q = Q.list[Q.at]; if (Q.ans != null || q.t !== 'sort') return;
  if (q.items[q.cur][1] === i) { q.miss = null; q.cur++; if (q.cur >= q.items.length) { q.items.forEach((x, j) => { Q.first++; if (!q.bad[j]) Q.ok++ }); Q.ans = true } }
  else { q.bad[q.cur] = true; q.miss = i }
  drawSort(q);
}
const qtop = () => `<div class="qtop"><button class="x" data-act="close" aria-label="Закрыть">×</button><div class="prog"><i style="width:${Q.at / Q.list.length * 100}%"></i></div><span class="small mut">${Q.at + 1}/${Q.list.length}</span></div>`;
const nextBtn = (on = true) => `<button class="btn" style="width:100%" data-act="next" ${on ? '' : 'disabled'}>${Q.at + 1 < Q.list.length ? 'Дальше' : 'Завершить'}</button>`;
function drawCard(q) {
  $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">Термин урока${q.rep ? ' · ещё раз' : ''}</div>
   <div class="tcard"><div class="ar">${esc(q.ar)}</div>${q.open ? `<p>${arw(q.ru)}</p>` : ''}</div>
   <div class="fb">${q.open ? `<div class="row" style="gap:10px"><button class="btn alt" style="flex:1" data-card="again">Повторить ещё</button><button class="btn" style="flex:1" data-card="know">Знаю</button></div>` : `<button class="btn" style="width:100%" data-card="show">Показать перевод</button>`}</div></div>`;
}
function drawRoot(q) {
  const done = Q.ans != null, need = q.root.length, rootSet = [];
  if (done) { let i = 0; q.cl.forEach((x, j) => { if (i < need && nrm(x.c) === nrm(q.root[i])) { rootSet.push(j); i++ } }) }
  const fb = done ? `<div class="fbbox ${Q.ans ? 'g' : 'w'}">${Q.ans ? 'Верно!' : 'Корень:'} <span class="ar">${esc(q.root.join(' '))}</span>${q.explain ? `<div class="small" style="font-weight:400;margin-top:6px">${arw(q.explain)}</div>` : ''}</div>${nextBtn()}`
    : Q.quiet ? nextBtn(q.sel.length === need) : `<button class="btn" style="width:100%" data-act="check" ${q.sel.length === need ? '' : 'disabled'}>Проверить</button>`;
  $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">Нажмите ${need === 3 ? 'три корневые буквы' : 'корневые буквы (' + need + ')'}</div><div class="ar qbig">${esc(q.ar)}</div>
   <div class="lts" dir="rtl">${q.cl.map((x, j) => `<button class="lt ar ${q.sel.includes(j) ? 'sel' : ''} ${done && rootSet.includes(j) ? 'good' : ''} ${done && !Q.ans && q.sel.includes(j) && !rootSet.includes(j) ? 'wrong' : ''}" data-lt="${j}" ${done ? 'disabled' : ''}>${esc(x.c)}</button>`).join('')}</div><div class="fb">${fb}</div></div>`;
}
const rootOk = q => q.sel.slice().sort((a, b) => a - b).map(j => nrm(q.cl[j].c)).join('') === q.root.map(nrm).join('');
function drawTable(q) {
  const full = q.fill.every(x => x != null), done = Q.ans != null;
  $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">${q.col ? 'Заполните таблицу: ' : ''}${arw(q.title)}${q.col ? ' · ' + arw(q.col) : ''}</div>
   <table class="ftab"><tbody>${q.rows.map((r, i) => `<tr><td class="ar">${esc(r.pr)}</td><td class="mut small">${esc(r.ru)}</td><td><button class="cell ar ${!done && i === q.cur ? 'cur' : ''} ${done ? (q.fill[i] === r.f && !q.bad[i] ? 'good' : 'wrong') : q.fill[i] ? 'has' : ''}" data-cell="${i}" ${done || !Q.quiet ? 'disabled' : ''}>${q.fill[i] ? esc(done ? r.f : q.fill[i]) : '&nbsp;'}</button></td></tr>`).join('')}</tbody></table>
   ${done ? '' : `<div class="bank" dir="rtl">${q.bank.map((f, i) => `<button class="opt ar ${q.miss === i ? 'wrong' : ''}" data-bk="${i}">${esc(f)}</button>`).join('')}</div>`}
   <div class="fb">${done ? (Q.quiet ? '' : `<div class="fbbox ${q.bad.some(Boolean) ? 'w' : 'g'}">${q.bad.some(Boolean) ? 'Красным отмечены формы, где была ошибка.' : 'Таблица заполнена без ошибок!'}</div>`) + nextBtn() : Q.quiet ? nextBtn(full) : `<p class="mut small" style="text-align:center">Выберите форму для выделенной строки.</p>`}</div></div>`;
}
function bankTap(i) {
  const q = Q.list[Q.at]; if (Q.ans != null || q.t !== 'table') return; const f = q.bank[i];
  if (Q.quiet) { q.fill[q.cur] = f; const nx = q.fill.findIndex(x => x == null); if (nx >= 0) q.cur = nx; else q.cur = Math.min(q.cur + 1, q.rows.length - 1); return drawTable(q) }
  if (f === q.rows[q.cur].f) { q.fill[q.cur] = f; q.miss = null; q.cur++; if (q.cur >= q.rows.length) { tableScore(q); Q.ans = true } }
  else { q.bad[q.cur] = true; q.miss = i }
  drawTable(q);
}
function tableScore(q) { q.rows.forEach((r, i) => { const ok = q.fill[i] === r.f && !q.bad[i]; Q.first++; if (ok) Q.ok++; else if (Q.quiet) Q.rev.push({ prompt: q.col ? `${q.title} · ${q.col}` : `${q.title}${r.ru ? ' · ' + r.ru : ''}`, ar: r.pr, yours: q.fill[i], right: r.f }) }) }
// тест сарфа: ответ принимается без подсказки, разбор — в конце
function commitQuiet() {
  const q = Q.list[Q.at];
  if (q.t === 'table') return tableScore(q);
  const ok = q.t === 'root' ? rootOk(q) : Q.pick === q.answer;
  Q.first++; if (ok) Q.ok++; Q.log.push({ id: q.id, ok });
  if (!ok) Q.rev.push(q.t === 'root' ? { prompt: 'Корень слова', ar: q.ar, yours: q.sel.slice().sort((a, b) => a - b).map(j => q.cl[j].c).join(' '), right: q.root.join(' '), explain: q.explain } : { prompt: q.prompt, ar: q.ar, yours: q.options[Q.pick], right: q.options[q.answer], explain: q.explain });
}
const revHtml = rev => rev.length ? `<div class="rev"><h3>Разбор ошибок · ${rev.length}</h3>${rev.map(r => { const v = x => isAr(x || '') ? `<span class="ar">${esc(x)}</span>` : arw(x || '—'); return `<div class="rv"><div class="mut small" style="font-weight:700">${arw(r.prompt)}</div>${r.ar ? `<div class="ar" style="font-size:26px">${esc(r.ar)}</div>` : ''}<div class="bad">Ваш ответ: ${v(r.yours)}</div><div class="good">Верно: ${v(r.right)}</div>${r.explain ? `<div class="small mut" style="margin-top:4px">${arw(r.explain)}</div>` : ''}</div>` }).join('')}</div>` : '';

function drawQ() {
  const q = Q.list[Q.at];
  if (q.t === 'card') return drawCard(q);
  if (q.t === 'root') return drawRoot(q);
  if (q.t === 'table') return drawTable(q);
  if (q.t === 'pairs') return drawPairs(q);
  if (q.t === 'sort') return drawSort(q);
  if (Q.quiet) { $('ov').innerHTML = `<div class="qz">${qtop()}<div class="qask">${arw(q.prompt)}</div>${q.ar ? `<div class="ar qbig">${esc(q.ar)}</div>` : ''}<div class="opts">${q.order.map(i => `<button class="opt ${isAr(q.options[i]) ? 'ar' : ''} ${Q.pick === i ? 'sel' : ''}" data-o="${i}">${isAr(q.options[i]) ? esc(q.options[i]) : arw(q.options[i])}</button>`).join('')}</div><div class="fb">${nextBtn(Q.pick != null)}</div></div>`; return }
  const opts = q.order.map(i => `<button class="opt ${isAr(q.options[i]) ? 'ar' : ''}" data-o="${i}">${isAr(q.options[i]) ? esc(q.options[i]) : arw(q.options[i])}</button>`).join('');
  let fb = '';
  if (Q.ans != null) fb = `<div class="fbbox ${Q.ans ? 'g' : 'w'}">${Q.ans ? 'Верно!' : 'Правильный ответ:'}${Q.ans ? '' : `<div>${isAr(q.options[q.answer]) ? `<span class="ar">${esc(q.options[q.answer])}</span>` : arw(q.options[q.answer])}</div>`}${q.explain ? `<div class="small" style="font-weight:400;margin-top:6px">${arw(q.explain)}</div>` : ''}</div><button class="btn" style="width:100%" data-act="next">${Q.at + 1 < Q.list.length ? 'Дальше' : 'Завершить'}</button>`;
  $('ov').innerHTML = `<div class="qz"><div class="qtop"><button class="x" data-act="close" aria-label="Закрыть">×</button><div class="prog"><i style="width:${Q.at / Q.list.length * 100}%"></i></div><span class="small mut">${Q.at + 1}/${Q.list.length}</span>${Q.end ? '<b id="tm" class="small" style="margin-left:8px"></b>' : ''}</div>
   <div class="qask">${arw(q.prompt)}</div>${q.ar ? `<div class="ar qbig">${esc(q.ar)}</div>` : ''}<div class="opts">${opts}</div><div class="fb">${fb}</div></div>`;
  if (Q.ans != null) document.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.o === q.answer) b.classList.add('good'); else if (+b.dataset.o === Q.pick) b.classList.add('wrong') });
}
function answer(i) {
  const q = Q.list[Q.at]; if (q.t) return; if (Q.quiet) { Q.pick = i; return drawQ() }
  Q.pick = i; Q.ans = i === q.answer;
  if (!q.rep) { Q.first++; if (Q.ans) Q.ok++; Q.log.push({ id: q.id, ok: Q.ans }) }
  if (!Q.ans && (Q.kind === 'practice' || Q.kind === 'daily' || Q.kind === 'quick') && !q.rep) Q.list.push({ ...q, rep: true, order: shuf(q.order) });   // ошибку повторить в конце
  drawQ();
}
async function finishDaily() {
  const total = Q.first, k = Q.ok, sc = Math.round(k / total * 100), log = Q.log;
  $('ov').innerHTML = '<div class="qz"><div class="loading">Сохраняем результат…</div></div>'; let r = null;
  try { const tok = await Q.tok; if (!tok) throw new Error('Нет связи с сервером. Пройдите ещё раз'); r = await API.daily(tok, log); await refreshSrs(); D.dailyDone = await API.dailyDone(D.me.id); D.me = await API.me(D.me.id); D.board = await API.board(U.period) } catch (e) { fail(e) }
  $('ov').innerHTML = `<div class="qz"><div class="res"><div class="mut" style="font-weight:700">${r?.first ? 'Норма дня выполнена!' : 'Повторение завершено'}</div><div class="score">${sc}%</div><p>${k} из ${total} верно${r?.xp ? ` · <b>+${r.xp} очков</b>` : ''}</p><p class="mut">Ошибки вернутся завтра, верные ответы — через несколько дней.</p><button class="btn" data-act="close">Готово</button></div></div>`;
  Q = null;
}
async function finish() {
  if (Q.kind === 'daily') return finishDaily();
  if (Q.kind === 'quick') return finishQuick();
  if (Q.kind === 'task') return finishTask();
  const { kind, lv, n } = Q, total = Q.first, k = Q.ok, sc = Math.round(k / total * 100), pass = D.content[lv].pass_pct, log = Q.log, quiet = Q.quiet, rev = Q.rev, fin = !!D.content[lv].lessons.find(x => x.n === n)?.final;
  $('ov').innerHTML = '<div class="qz"><div class="loading">Сохраняем результат…</div></div>';
  let r = null;
  if (!isT()) try { const tok = await Q.tok; if (!tok) throw new Error('Нет связи с сервером. Пройдите ещё раз'); r = await API.submit(tok, kind, lv, n, total, k, pass, fin); await API.record(log).catch(() => {}); D.prog = await API.progress(D.me.id); D.me = await API.me(D.me.id); await refreshSrs(); D.board = await API.board(U.period) } catch (e) { fail(e) }
  const passed = kind === 'test' && sc >= pass, gate = kind === 'practice' && isSarf(lv) && !isT();
  $('ov').innerHTML = `<div class="qz"><div class="res"><div class="mut" style="font-weight:700">${kind === 'test' ? (passed ? 'Тест пройден!' : 'Пока не хватает до ' + pass + '%') : sc >= 90 ? 'Отличная работа!' : sc >= 60 ? 'Хороший результат' : 'Стоит повторить'}</div>
   <div class="score">${sc}%</div><p>${k} из ${total} верно${r?.xp ? ` · <b>+${r.xp} очков</b>` : ''}</p>${r?.first_pass ? '<p><span class="tag ok">Следующий урок открыт</span></p>' : ''}
   ${kind === 'test' && !passed ? '<p class="mut">Порешайте упражнения урока и попробуйте снова.</p>' : ''}${gate ? (sc >= PRACT ? (testOpen(lv, n) && !pr(lv, n)?.passed ? `<p><span class="tag ok">Тест открыт</span></p><button class="btn" data-act="totest" style="margin-bottom:10px">Перейти к тесту</button><br>` : '') : `<p class="mut">Чтобы открыть тест, нужно ${PRACT}% верных. Пройдите упражнения ещё раз.</p><button class="btn" data-act="again" style="margin-bottom:10px">Ещё раз</button><br>`) : ''}<button class="btn ${gate && (sc < PRACT || !pr(lv, n)?.passed) ? 'alt' : ''}" data-act="close">Готово</button></div>${quiet ? revHtml(rev) : ''}</div>`;
  Q = null;
}

/* ===== события ===== */
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  try {
    if (d.tab) { U.tab = d.tab; U.lesson = null; if (d.tab === 'lessons') { U.course = null; U.level = null } if (d.tab === 'rating' || d.tab === 'stats' || (d.tab === 'progress' && U.grp)) D.board = await API.board(U.period, isT() ? U.grp : null); render() }
    else if (d.th || d.thm || d.thf || d.thaf || d.thfs) { applyTheme(d.th || TH.t, d.thm || TH.m, d.thf || TH.f, d.thaf || TH.af, d.thfs || TH.fs); openTheme() }
    else if (d.thx != null) closeTheme();
    else if (b.id === 'thbtn' || d.gear) openTheme();
    else if (d.sec) { U.sec = d.sec; const v = visGroups(); if (v.length && !v.some(g => g.id === U.grp)) { U.grp = v[0].id; U.edit = null; await loadMembers(); D.tasks = await API.tasks(U.grp); D.materials = await API.materials(U.grp) } render() }
    else if (d.copy) { const txt = `Класс ‘Акиды: ${location.origin + location.pathname}\nКод группы: ${d.copy}`; try { await navigator.clipboard.writeText(txt); toast('Приглашение скопировано') } catch (x) { toast('Код группы: ' + d.copy) } }
    else if (d.auth) { U.auth = d.auth; U.authErr = ''; render() }
    else if (d.demogo && DEMO) { await API.seedDemo(d.demogo); await boot() }
    else if (d.google) await API.signInGoogle();
    else if (d.push) { try { if (d.push === 'on') { await pushOn(); toast('Уведомления включены — сейчас придёт пробное') } else { await pushOff(); toast('Уведомления выключены') } } catch (x) { toast(x.message || 'Не удалось изменить уведомления') } if (document.querySelector('.thov')) openTheme() }
    else if (d.open) { const [lv, n] = d.open.split(':').map(Number); await loadLevel(lv); U.course = LV(lv).c; U.level = lv; U.lesson = [lv, n]; render() }
    else if (d.course != null) { U.course = d.course || null; U.level = null; U.lesson = null; U.tab = 'lessons'; render() }
    else if (d.level != null) { U.level = +d.level || null; render() }
    else if (d.quiz) { if (d.locked) toast(`Сначала пройдите упражнения этого урока на ${PRACT}%`); else startQuiz(d.quiz) }
    else if (d.act === 'totest' || d.act === 'again') { $('ov').classList.remove('show'); render(); startQuiz(d.act === 'totest' ? 'test' : 'practice') }
    else if (d.daily) startDaily();
    else if (d.act === 'quick') startQuick();
    else if (d.act === 'goal') { U.goalEdit = !U.goalEdit; render() }
    else if (d.task) await startTask(d.task);
    else if (b.id === 'bell') await openInbox();
    else if (d.edit) { const [mode, id] = d.edit.split(':'); U.edit = U.edit?.id === id && U.edit.mode === mode ? null : { id, mode }; render() }
    else if (d.deltask) { if (b.dataset.sure) { await API.deleteTask(d.deltask); D.tasks = await API.tasks(U.grp); render() } else { b.dataset.sure = 1; b.textContent = 'Точно удалить?' } }
    else if (d.delmat) { if (b.dataset.sure) { await API.deleteMaterial(d.delmat); D.materials = await API.materials(U.grp); toast('Материал удалён'); render() } else { b.dataset.sure = 1; b.textContent = 'Точно удалить?' } }
    else if (d.delmsg) { if (b.dataset.sure) { await API.deleteMessage(d.delmsg); D.sent = await API.sent(); render() } else { b.dataset.sure = 1; b.textContent = 'Точно удалить?' } }
    else if (d.goal) { await API.setGoal(+d.goal); D.me = await API.me(D.me.id); await refreshSrs(); U.goalEdit = false; render() }
    else if (d.o != null && Q && Q.ans == null) answer(+d.o);
    else if (d.bk != null && Q) bankTap(+d.bk);
    else if (d.pl != null && Q) pairTap('l', +d.pl);
    else if (d.pr != null && Q) pairTap('r', +d.pr);
    else if (d.sg != null && Q) sortTap(+d.sg);
    else if (d.cell != null && Q && Q.quiet) { Q.list[Q.at].cur = +d.cell; drawQ() }
    else if (d.lt != null && Q && Q.ans == null) { const q = Q.list[Q.at], j = +d.lt, k = q.sel.indexOf(j); if (k >= 0) q.sel.splice(k, 1); else if (q.sel.length < q.root.length) q.sel.push(j); drawQ() }
    else if (d.act === 'check' && Q) { const q = Q.list[Q.at]; Q.ans = rootOk(q); Q.first += q.rep ? 0 : 1; if (!q.rep) { if (Q.ans) Q.ok++; Q.log.push({ id: q.id, ok: Q.ans }) } if (!Q.ans && !q.rep) Q.list.push({ ...q, rep: true, sel: [] }); drawQ() }
    else if (d.card && Q) { const q = Q.list[Q.at]; if (d.card === 'show') { q.open = true; drawQ() } else { if (d.card === 'again' && !q.rep) Q.list.push({ ...q, rep: true, open: false }); if (Q.at + 1 < Q.list.length) { Q.at++; Q.ans = null; Q.pick = null; drawQ() } else finish() } }
    else if (d.period) { U.period = d.period; D.board = await API.board(U.period, isT() ? U.grp : null); render() }
    else if (d.pbook) { U.pbook = d.pbook; U.plevel = LEVELS.find(L => L.c === U.pbook)?.n || 1; render() }
    else if (d.plevel) { U.plevel = +d.plevel; render() }
    else if (d.grp) { U.grp = d.grp; U.edit = null; await loadMembers(); D.tasks = await API.tasks(U.grp); D.materials = await API.materials(U.grp); if (U.tab === 'progress') D.board = await API.board(U.period, U.grp); render() }
    else if (d.rm) { if (b.dataset.sure) { await API.removeMember(U.grp, d.rm); await loadMembers(); render() } else { b.dataset.sure = 1; b.textContent = 'Точно убрать?' } }
    else if (d.act === 'back') { U.lesson = null; U.tab = 'lessons'; render() }
    else if (d.act === 'next') { if (Q.quiet && Q.ans == null) commitQuiet(); if (Q.at + 1 < Q.list.length) { Q.at++; Q.ans = null; Q.pick = null; drawQ() } else finish() }
    else if (d.act === 'close' && Q?.kind === 'task') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = '✓'; toast('Попытка одна. Нажмите ещё раз — результат будет засчитан как есть'); return } await finish() }
    else if (d.act === 'close') { if (Q && Q.at > 0 && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = '✓'; b.title = 'Нажмите ещё раз: результат не сохранится'; toast('Нажмите ещё раз, чтобы прервать — результат не сохранится'); return } Q = null; $('ov').classList.remove('show'); $('ov').innerHTML = ''; render() }
    else if (b.id === 'logout' || b.id === 'logout2') { try { const s = PUSH_OK && await pushSub(); if (s) await API.pushDrop(s.endpoint) } catch (x) { } await API.signOut(); Object.assign(D, { user: null, me: null, group: null, prog: [], srs: { due: [], dueN: 0, total: 0 }, plan: null, tasks: [], materials: [], inbox: [], sent: [], members: [], groups: [] }); U.grp = null; U.edit = null; U.tab = 'home'; U.auth = 'login'; U.lesson = null; U.course = null; U.level = null; render() }
  } catch (x) { fail(x) }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  try {
    if (f.id === 'f-auth') { const em = $('a-email').value.trim(), pw = $('a-pass').value; if (U.auth === 'reg') await API.signUp($('a-name').value.trim(), em, pw); else await API.signIn(em, pw); U.authErr = ''; await boot() }
    if (f.id === 'f-forgot') { const em = $('a-email').value.trim(); await API.resetPassword(em); U.auth = 'login'; U.authErr = 'Письмо отправлено на ' + em + '. Откройте ссылку из письма.'; render() }
    if (f.id === 'f-newpass') { await API.setPassword($('np').value); U.recover = false; U.authErr = ''; history.replaceState(null, '', location.pathname + location.search); toast('Пароль изменён'); await boot() }
    if (f.id === 'f-name') { const had = (D.me?.full_name || '').trim().length >= 2; await API.setName($('nm').value); closeTheme(); await boot(); if (had) toast('Имя сохранено') }
    if (f.id === 'f-join') { await API.join($('jc').value); toast('Вы в группе!'); await boot() }
    if (f.id === 'f-rename') { await API.setStudentName(U.edit.id, $('rn').value); U.edit = null; await loadMembers(); toast('Имя изменено'); render() }
    if (f.id === 'f-task') {
      const num = id => parseInt($(id)?.value, 10), kind = f.dataset.kind, ex = kind === 'exam';
      const les = [...new Set([...f.querySelectorAll('input[name=les]:checked')].flatMap(x => x.value.split(',')).filter(Boolean))], stu = [...f.querySelectorAll('input[name=stu]:checked')].map(x => x.value);
      if (!les.length) throw new Error(ex ? 'Отметьте хотя бы одну часть' : 'Отметьте хотя бы один урок');
      const first = les.map(x => x.split('.').map(Number)).filter((x, _, a) => x[0] === a[0][0]);
      const t = { kind, group_id: U.grp, teacher_id: D.me.id, title: $('tt').value.trim(), level: first[0][0], lesson_from: Math.min(...first.map(x => x[1])), lesson_to: Math.max(...first.map(x => x[1])), lessons: les, n: num('tn'), minutes: ex ? num('tm') : null,
        open_from: new Date($('ts').value).toISOString(), due: new Date($('td').value).toISOString(), pass_pct: ex ? (num('tp') || 0) : 0, min_part_pct: ex ? (num('tpm') || 0) : 0, show_results: ex ? $('tsr').checked : true, students: stu.length ? stu : null };
      if (!(t.n >= 5 && t.n <= 60)) throw new Error('Вопросов: от 5 до 60');
      if (ex && !(t.minutes >= 3 && t.minutes <= 180)) throw new Error('Минут: от 3 до 180');
      if (!(t.pass_pct >= 0 && t.pass_pct <= 100)) throw new Error('Проходной балл: от 0 до 100');
      if (!(t.min_part_pct >= 0 && t.min_part_pct <= 100)) throw new Error('Минимум в каждой части: от 0 до 100');
      if (t.open_from >= t.due) throw new Error('Закрытие должно быть позже открытия');
      await API.createTask(t); D.tasks = await API.tasks(U.grp); toast(ex ? 'Экзамен создан' : 'Задано'); render();
    }
    if (f.id === 'f-mat') {
      const lvVal = $('mat-l').value;
      await API.createMaterial({ group_id: U.grp, title: $('mat-t').value.trim(), kind: $('mat-k').value, level: lvVal ? +lvVal : null, url: $('mat-u').value.trim(), body: $('mat-b').value.trim() });
      D.materials = await API.materials(U.grp); toast('Материал добавлен'); render();
    }
    if (f.id === 'f-msg') { const [kind, target] = $('mk').value.split(':'); await API.sendMessage(kind, target, $('mt').value, $('mb').value); D.sent = await API.sent(); toast('Отправлено'); render() }
    if (f.id === 'f-grp') { const g = await API.createGroup($('gn').value.trim(), D.me.id, $('gg').value); D.groups.push(g); U.grp = g.id; if (U.sec !== 'all' && g.gender !== U.sec) U.sec = 'all'; await loadMembers(); D.tasks = await API.tasks(U.grp); D.materials = await API.materials(U.grp); toast('Группа создана'); render() }
  } catch (x) { U.authErr = ({ 'Invalid login credentials': 'Неверная почта или пароль', 'Email not confirmed': 'Почта не подтверждена. Откройте ссылку из письма, которое мы прислали при регистрации.', 'User already registered': 'Эта почта уже зарегистрирована. Войдите или восстановите пароль.', 'New password should be different from the old password.': 'Новый пароль должен отличаться от старого.' })[x.message] || (/rate limit|security purposes/i.test(x.message) ? 'Слишком много попыток. Подождите минуту и повторите.' : x.message); if (['f-auth', 'f-forgot', 'f-newpass'].includes(f.id)) render(); else fail(x) }
});
document.addEventListener('change', async e => {
  const el = e.target;
  try {
    if (el.dataset.all) { el.closest('details').querySelectorAll('input[name=les]').forEach(x => x.checked = el.checked); return }
    if (el.name === 'les') { const det = el.closest('details'), all = det?.querySelector('input[data-all]'); if (all) { const boxes = [...det.querySelectorAll('input[name=les]')]; all.checked = boxes.length > 0 && boxes.every(x => x.checked) } return }
    if (el.id === 'g-sel') { U.grp = el.value; U.edit = null; await loadMembers(); D.tasks = await API.tasks(U.grp); D.materials = await API.materials(U.grp); if (U.tab === 'progress') D.board = await API.board(U.period, U.grp); render() }
    else if (el.id === 'glv-sel') { const lv = +el.value; await API.setGroupLevel(U.grp, lv); const g = D.groups.find(x => x.id === U.grp); if (g) g.level = lv; toast('Текущая часть обновлена'); render() }
    else if (el.id === 'plv-sel') { U.plevel = +el.value; render() }
    else if (el.dataset.mv && el.value) { await API.moveStudent(el.dataset.mv, el.value); await loadMembers(); toast('Ученик переведён'); render() }
  } catch (x) { fail(x) }
});
document.addEventListener('click', e => { if (e.target.classList?.contains('thov')) closeTheme() });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTheme() });
API.onRecovery(() => { U.recover = true; render() });
boot();
// кнопка «Войти через Google» появляется, только если этот способ входа включён в Supabase
API.providers().then(x => { U.google = !!x.google; if (U.google && !D.user) render() });
