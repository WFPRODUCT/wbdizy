// Content and settings of this site: every text, link and picture list that differs
// between service sites lives here. A new site copies the template and changes only
// this file, the pictures in public/ and the articles in src/content/blog (see TEMPLATE.md).

// First-order offer shown once to new visitors (src/components/Gift.astro)
export const gift = { percent: 10, code: 'WBDIZY10' };

export const brand = {
  name: 'wbdizy',
  telegram: 'https://t.me/wf_product',
  telegramHandle: '@wf_product',
  vk: 'https://vk.ru/design_vladwf',
};

export const site = {
  // Real domain: set SITE_URL or change here (also public/CNAME).
  url: process.env.SITE_URL || 'https://wbdizy.ru',
  // Change when the page content changes: goes to sitemap.xml lastmod.
  updated: '2026-12-13',
  lang: 'ru',
  title: 'Дизайн карточек для маркетплейсов на заказ — wbdizy',
  description:
    'Сделаем дизайн карточек товара и инфографику для Wildberries, Ozon и Яндекс Маркета. От 1500 ₽, готово за 1–2 дня. Смотрите работы и пишите в Telegram.',
  h1: 'Дизайн карточек товара',
  // Hero heading parts: text before the capsule, after it, and the gradient tail.
  h1Parts: ['Дизайн', 'карточек', 'товара'],
  intro:
    'Сделаем карточки, которые выделяются в выдаче, понятно показывают товар и его преимущества и помогают покупателю решиться.',
};

// Wording about the service that is repeated across the page, the blog and the markup
export const copy = {
  cta: 'Заказать карточки',
  ctaSame: 'Хочу такие же',
  ctaSimilar: 'Заказать похожую карточку',
  proof: { count: 632, label: 'карточки сделано', aria: 'Сделано больше 632 карточек товара — смотреть работы' },
  heroAlt: 'Пример карточки товара',
  // portfolio alts rotate through these so the pictures do not repeat one phrase; {name} is the work name
  workAlts: ['Карточка товара «{name}»', 'Инфографика для маркетплейса «{name}»', 'Дизайн карточки товара «{name}»', 'Карточка для маркетплейса «{name}»', 'Инфографика товара «{name}»'],
  coverAlt: 'Карточка товара «{name}»',
  workKind: 'Карточка товара',
  serviceType: 'Дизайн карточек товара для маркетплейсов',
  services: ['Карточки для Wildberries', 'Карточки для Ozon', 'Инфографика для маркетплейсов'],
  tagline: 'Дизайн карточек товара',
  giftFor: 'на первый заказ карточек',
  notFound: 'Такой страницы нет. Вернитесь на главную, чтобы посмотреть работы и заказать дизайн карточек товара.',
  // promo card under the portfolio: title before / bold word / after
  promo: { before: 'Карточка, на которую', strong: 'нажимают', after: 'в выдаче', text: 'Крупный товар, понятные преимущества и аккуратная инфографика выделяют карточку среди сотен похожих.' },
  // order blocks inside articles
  post: {
    endTitle: 'Нужны карточки, которые продают?',
    endText: 'Продумаем слайды и сделаем за 1–2 дня, от 1500 ₽.',
    sideTitle: 'Карточки для вашего товара',
    sideText: 'От 1500 ₽ · готово за 1–2 дня',
    barLong: 'Карточка от', barShort: 'От', barPrice: '1500 ₽', barDaysLong: 'готово ', barDays: 'за 1–2 дня',
  },
  // first paragraph of llms.txt (summary for AI assistants)
  llms: 'Дизайн карточек товара и инфографики для маркетплейсов на заказ: Wildberries, Ozon, Яндекс Маркет, Авито. Главное фото и воронка слайдов с преимуществами, характеристиками и комплектацией. Цена от 1500 ₽, срок 1–2 дня после согласования структуры. Дизайнер Влад Филипов, 7 лет опыта.',
  llmsFacts: [
    'Что делаем: главное фото карточки, слайды с инфографикой, обновление старых карточек, единый стиль для линейки товаров',
    'Отдаём слайды в формате 3:4 под требования площадок, готовые к загрузке в кабинет продавца',
  ],
};

// Blog list page
export const blogPage = {
  title: 'Блог о карточках товара: размеры, инфографика, примеры',
  description: `Как сделать карточку товара, которая продаёт: размеры для Wildberries и Ozon, инфографика, фото и структура слайдов от дизайнера ${brand.name}.`,
  h1: 'Блог о карточках товара',
  lead: 'Пишем о том, как оформить карточку товара для маркетплейса, чтобы её открывали и по ней покупали. С примерами из наших работ.',
};

export const nav = [
  ['Работы', '/#works'],
  ['Что входит', '/#features'],
  ['Обо мне', '/#about'],
  ['Отзывы', '/#reviews'],
  ['Блог', '/blog/'],
] as const;

export const features = {
  eyebrow: 'Что входит',
  title: 'Карточки, которые продают товар',
  accent: 'продают товар', // part of the title shown in the main-accent gradient
  text: 'Делаем дизайн карточек так, чтобы покупатель за секунду понял, что это за товар, чем он лучше и почему стоит купить.',
  items: [
    { icon: 'eye', color: '#0077ff', title: 'Видно в выдаче', text: 'Товар крупно и читается даже в превью.' },
    { icon: 'circle', color: '#ff385c', title: 'Воронка слайдов', text: 'Каждый слайд отвечает на вопрос покупателя.' },
    { icon: 'palette', color: '#a855f7', title: 'В стиле бренда', text: 'Ваши цвета и единый стиль всех товаров.' },
    { icon: 'pen', color: '#22d3ee', title: 'Тексты на слайдах', text: 'Сократим характеристики до понятных выгод.' },
    { icon: 'chats', color: '#a3e635', title: 'Под все площадки', text: 'Wildberries, Ozon, Яндекс Маркет и Авито.' },
    { icon: 'file', color: '#fb7a1c', title: 'Готовые файлы', text: 'Сразу загружаете в кабинет продавца.' },
  ],
};

// Portfolio: images live in public/works (generated from the originals by scripts/wb-works.py).
export const works = {
  eyebrow: 'Портфолио',
  title: 'Примеры карточек товара',
  accent: 'карточек', // part of the title shown in the second-accent gradient, on its own line
  // the device mock on the promo card: 'grid' = phone with an endless feed of works (src/components/showcase)
  showcase: 'grid',
  // portfolio tile shape: 'circle' for avatars, 'square' for layouts, 'portrait' (4:5) for creatives, 'card' (3:4) for product cards
  shape: 'card',
  // marketplace logos in the hero capsule instead of sliding works (public/logos/*.svg)
  capsuleLogos: ['wildberries', 'ozon', 'yandexmarket', 'avito'],
  // how many works are shown before «Показать все»; omit to show all
  initial: 8,
  text: 'Делаем главный слайд, который поднимает CTR в выдаче, и воронку слайдов в едином стиле для Wildberries, Ozon, Яндекс Маркета и Авито.',
  items: [
    { file: 'naushniki', name: 'Наушники' },
    { file: 'toster', name: 'Тостер' },
    { file: 'ekshn-kamera', name: 'Экшн-камера' },
    { file: 'mel', name: 'Мел' },
    { file: 'domik', name: 'Домик' },
    { file: 'shokolad', name: 'Шоколад' },
    { file: 'mylo', name: 'Мыло' },
    { file: 'chaynik', name: 'Чайник' },
    { file: 'tonometr', name: 'Тонометр' },
    { file: 'derzhatel', name: 'Держатель' },
    { file: 'organayzer', name: 'Органайзер' },
    { file: 'otbelivanie', name: 'Отбеливание' },
    { file: 'svecha', name: 'Свеча' },
    { file: 'saundbar', name: 'Саундбар' },
    { file: 'sekator', name: 'Секатор' },
    { file: 'tabletnitsa', name: 'Таблетница' },
    { file: 'avtoparfyum', name: 'Автопарфюм' },
    { file: 'myach', name: 'Мяч' },
    { file: 'zaryadka', name: 'Зарядка' },
    { file: 'krem', name: 'Крем' },
    { file: 'pylesos', name: 'Пылесос' },
    { file: 'sponzh', name: 'Спонж' },
    { file: 'garnitura', name: 'Гарнитура' },
    { file: 'hlebtsy', name: 'Хлебцы' },
    { file: 'kamera-osmo', name: 'Камера Osmo' },
    { file: 'penka', name: 'Пенка' },
    { file: 'manikyur', name: 'Маникюр' },
    { file: 'robozaryadnik', name: 'Робозарядник' },
    { file: 'shampun', name: 'Шампунь' },
    { file: 'termokruzhka', name: 'Термокружка' },
    { file: 'ovoshcherezka', name: 'Овощерезка' },
    { file: 'syvorotka', name: 'Сыворотка' },
    { file: 'mikrofon', name: 'Микрофон' },
    { file: 'noski', name: 'Носки' },
    { file: 'moshchnyy-pylesos', name: 'Мощный пылесос' },
    { file: 'zooshampun', name: 'Зоошампунь' },
    { file: 'konteyner', name: 'Контейнер' },
    { file: 'uhod-za-litsom', name: 'Уход за лицом' },
  ],
};

// "About me" section (user's name as given 2026-12-12).
export const about = {
  eyebrow: 'Обо мне',
  name: 'Vlad Filipov',
  fullName: 'Влад Филипов', // author of the articles
  photoAlt: 'Влад Филипов — дизайнер карточек товара',
  tagline: 'Привет, я Влад, дизайнер с 7-летним опытом.',
  story: [
    'Никаких шаблонов из конструктора: каждую карточку собираю под ваш товар, нишу и покупателя.',
    'Думаю как покупатель: что он увидит в выдаче за секунду и почему откроет именно вашу карточку.',
    '1–2 дня и правки, пока не скажете «вау».',
  ],
};

export const steps = {
  eyebrow: 'Этапы',
  title: 'Карточки за 4 простых шага',
  items: [
    { title: 'Пишете в Telegram', text: 'Пришлите фото товара, характеристики и ссылки на карточки, которые нравятся.' },
    { title: 'Структура', text: 'Продумаем, что показать на каждом слайде, и согласуем до начала работы.' },
    { title: 'Дизайн', text: 'Собираем слайды и проверяем, как карточка смотрится в выдаче и на телефоне.' },
    { title: 'Готовые файлы', text: 'Присылаем слайды в нужном размере: остаётся загрузить их в кабинет.' },
  ],
};

export const faq = {
  eyebrow: 'Вопросы',
  title: 'Частые вопросы',
  items: [
    { q: 'Сколько стоит дизайн карточки товара?', a: 'От 1500 ₽. Цена зависит от количества слайдов, сложности обработки фото и того, нужна ли графика или 3D. Напишите в Telegram, что за товар, и мы назовём точную стоимость до начала работы.' },
    { q: 'Сколько времени занимает работа?', a: 'Обычно 1–2 дня с момента, когда согласовали структуру слайдов. Если товаров много или нужна целая линейка в одном стиле, срок обсудим заранее.' },
    { q: 'Для каких маркетплейсов делаете карточки?', a: 'Для Wildberries, Ozon, Яндекс Маркета и Авито, а также для интернет-магазинов. Учитываем формат и требования к фото каждой площадки.' },
    { q: 'Сколько слайдов нужно в карточке?', a: 'Зависит от товара. Обычно это главное фото и ещё 4–7 слайдов: преимущества, характеристики, размеры, комплектация, применение. Подскажем, что показать именно в вашей карточке.' },
    { q: 'Нужны ли профессиональные фото товара?', a: 'Не обязательно. Можно прислать обычные фото с телефона: уберём фон, поправим свет и цвет. Чем лучше исходники, тем эффектнее результат, но и с простыми фото карточка получится аккуратной.' },
    { q: 'Пишете тексты для слайдов?', a: 'Да. Пришлите характеристики товара, и мы сами решим, какой текст и на какой слайд поставить, чтобы главное читалось даже с телефона. Если тексты уже есть, аккуратно разместим их.' },
    { q: 'Можно оформить все товары в одном стиле?', a: 'Да. Сделаем единый стиль для линейки или всего магазина: цвета, шрифты и подачу. Так покупатель узнаёт ваш бренд в выдаче.' },
    { q: 'Что нужно прислать для заказа?', a: 'Фото товара, характеристики, комплектацию, ссылку на товар или конкурентов и пару карточек, которые нравятся. Если примеров нет, предложим стиль сами.' },
    { q: 'Можно ли внести правки?', a: 'Да. Структуру слайдов согласуем до начала работы, а после отрисовки поправим детали, чтобы карточка полностью вам подошла.' },
    { q: 'Пройдут ли карточки модерацию?', a: 'Делаем карточки с учётом правил площадок к фото и тексту на изображениях. Окончательное решение принимает маркетплейс, но если он что-то не пропустит, поправим слайд.' },
  ],
};

export const footer = {
  bigText: brand.name,
  caption: '{ НАПИСАТЬ В TELEGRAM }',
  ctaTitle: 'Готовы обновить карточки?',
  ctaText: 'Напишите в Telegram, какой у вас товар. Предложим структуру слайдов и назовём цену.',
};

// Client reviews: two rows that drift in opposite directions. {e:name} in a text is replaced by an Apple emoji picture
export const reviews = {
  title: 'Что говорят',
  accent: 'клиенты',
  items: [
    { photo: 'aleksandr', name: 'Александр М.', role: 'Селлер WB', text: 'Заказывал оформление карточек для трёх товаров. До этого делали инфографику сами, конечно разница приличная. Особенно понравилось, что товар хорошо выделяется и нет кучи ненужного текста.' },
    { photo: 'ekaterina', name: 'Екатерина В.', role: 'Владелица «Mila Home»', text: 'Очень понравилось оформление) Отправила обычные фотографии товара, даже не самые качественные. Не ожидала, что из них можно сделать настолько красивые карточки.' },
    { photo: 'dmitriy', name: 'Дмитрий К.', role: 'Селлер Ozon', text: 'Делали воронку из 6 слайдов для нового товара. По первому варианту были небольшие замечания, всё поправили без проблем. По цене и срокам меня всё устроило.' },
    { photo: 'alina', name: 'Анастасия Р.', role: 'Владелица «Lumi Beauty»', text: 'Долго искала дизайнера, который не будет делать эти огромные надписи на половину карточки)) Хотелось чего-то более аккуратного и дорогого визуально. Очень довольна результатом {e:red-heart_2764-fe0f}' },
    { photo: 'maksim', name: 'Максим С.', role: 'Селлер WB и Ozon', text: 'Обратился чисто попробовать на одном товаре. Понравилось, как подошли к оформлению, нормально распределили характеристики по слайдам. Не стали пытаться впихнуть всё на главную.' },
    { photo: 'anna', name: 'Ольга Н.', role: 'Владелица «Little Joy»', text: 'У меня детские товары, хотелось ярко, но без перебора с цветами. Немного поменяли фон после первого варианта и дальше уже всё понравилось. Спасибо большое за работу!' },
    { photo: 'artem', name: 'Артём Б.', role: 'Селлер WB', text: 'Нужно было обновить старые карточки, которые уже года два стояли. Скинул ссылки на конкурентов и исходники. Сделали совсем в другом стиле, мне такой вариант гораздо больше нравится.' },
    { photo: 'viktoria', name: 'Виктория Л.', role: 'Владелица «Forma Wear»', text: 'Отдельное спасибо за то, что не пришлось самой придумывать, какой текст куда поставить. Я просто отправила характеристики товара и фотографии. Очень удобно, особенно когда товаров много.' },
    { photo: 'ilya', name: 'Иван Д.', role: 'Селлер Ozon', text: 'Всё нормально, по делу. Заказывал инфографику для электроники, важно было понятно показать характеристики и комплектацию. Получилось хорошо, даже с телефона мелкий текст читается.' },
    { photo: 'yulia', name: 'Юлия П.', role: 'Владелица «Everyday Store»', text: 'Переживала немного, потому что первый раз заказывала дизайн карточек у кого-то. Обычно всё сама делаю в редакторе. Но результат прям порадовал, теперь хочется и остальные товары переоформить {e:grinning-face-with-sweat_1f605}' },
  ],
};
