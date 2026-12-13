(function (global) {
  'use strict';

  var SUON = (global.SUON = global.SUON || {});

  SUON.PRODUCTS = [
    {
      id: 'gas',
      price: 450,
      volume: { ru: '0.75л', en: '0.75L', ua: '0.75л' },
      image: './assets/img/product-gas.webp',
      badgeKey: 'badge_exclusive',
      title: {
        ru: 'SUON Газированная Люкс',
        en: 'SUON Sparkling Luxe',
        ua: 'SUON Газована Люкс'
      },
      subtitle: {
        ru: 'Натурально газированная вода с благородным вкусом и изысканной текстурой',
        en: 'Naturally sparkling water with a noble taste and refined texture',
        ua: 'Природно газована вода з благородним смаком та вишуканою текстурою'
      },
      description: {
        ru: 'Натурально газированная вода с благородным вкусом и изысканной текстурой. Процесс газации происходит естественным путём в подземных источниках, создавая неповторимый вкусовой профиль и мягкое искристое послевкусие.',
        en: 'Naturally sparkling water with a noble taste and refined texture. Natural underground carbonation creates delicate micro-bubbles, a crisp mineral profile, and a remarkably balanced finish.',
        ua: 'Природно газована вода з благородним смаком та вишуканою текстурою. Процес газації відбувається природним шляхом у підземних джерелах, створюючи неповторний смаковий профіль і м’який іскристий післясмак.'
      },
      mineralization: {
        ru: 'Элитная минерализация: 500–650 мг/л',
        en: 'Elite mineralization: 500–650 mg/L',
        ua: 'Елітна мінералізація: 500–650 мг/л'
      },
      features: {
        ru: [
          'Естественная газация',
          'Изысканный вкус',
          'Премиум качество',
          'Коллекционная бутылка',
          'Ручная доводка партии',
          'Эксклюзивная этикетка'
        ],
        en: [
          'Natural carbonation',
          'Refined taste',
          'Premium quality',
          'Collector glass bottle',
          'Small-batch finishing',
          'Exclusive label'
        ],
        ua: [
          'Природна газація',
          'Вишуканий смак',
          'Преміум якість',
          'Колекційна пляшка',
          'Ручне доведення партії',
          'Ексклюзивна етикетка'
        ]
      }
    },
    {
      id: 'nogas',
      price: 400,
      volume: { ru: '0.75л', en: '0.75L', ua: '0.75л' },
      image: './assets/img/product-nogas.webp',
      badgeKey: null,
      title: {
        ru: 'SUON Негазированная Классика',
        en: 'SUON Still Classic',
        ua: 'SUON Негазована Класика'
      },
      subtitle: {
        ru: 'Чистейшая артезианская вода без газа для ежедневного баланса',
        en: 'Pure still artesian water for daily hydration and balance',
        ua: 'Найчистіша артезіанська вода без газу для щоденного балансу'
      },
      description: {
        ru: 'Чистейшая негазированная артезианская вода со сбалансированным составом природных электролитов. Мягко утоляет жажду, поддерживает высокий тонус организма и идеально подходит как для спорта, так и для ежедневного рациона.',
        en: 'Pure still artesian water with a balanced profile of natural electrolytes. Effortlessly hydrates on a cellular level, supports sustained daily energy, and pairs smoothly with fine dining or active training.',
        ua: 'Найчистіша негазована артезіанська вода зі збалансованим складом природних електролітів. М’яко втамовує спрагу, підтримує високий тонус організму та ідеально підходить як для спорту, так і для щоденного раціону.'
      },
      mineralization: {
        ru: 'Сбалансированная минерализация: 250–400 мг/л',
        en: 'Balanced mineralization: 250–400 mg/L',
        ua: 'Збалансована мінералізація: 250–400 мг/л'
      },
      features: {
        ru: [
          'Идеально для спорта',
          'Мягкий шелковистый вкус',
          'Оптимальный pH 7.2',
          'Глубинный артезианский источник',
          'Нулевое содержание хлора',
          'Возвратная стеклянная тара'
        ],
        en: [
          'Ideal for sports & recovery',
          'Silky smooth taste',
          'Optimal pH 7.2 balance',
          'Deep artesian source',
          'Zero chlorine or additives',
          'Returnable glass bottle'
        ],
        ua: [
          'Ідеально для спорту',
          'М’який шовковистий смак',
          'Оптимальний pH 7.2',
          'Глибинне артезіанське джерело',
          'Нульовий вміст хлору',
          'Зворотна скляна тара'
        ]
      }
    },
    {
      id: 'collection',
      price: 850,
      volume: { ru: '1л', en: '1L', ua: '1л' },
      image: './assets/img/product-home-gas.webp',
      badgeKey: null,
      title: {
        ru: 'SUON Коллекционная',
        en: 'SUON Collector Edition',
        ua: 'SUON Колекційна'
      },
      subtitle: {
        ru: 'Лимитированная серия с уникальным составом природных минералов',
        en: 'Limited edition release with a rare mineral composition',
        ua: 'Лімітована серія з унікальним складом природних мінералів'
      },
      description: {
        ru: 'Лимитированный выпуск премиальной воды в увеличенном формате 1 литр. Добывается из обособленного высокогорного горизонта, проходит естественную фильтрацию через древние породы и поставляется в индивидуальной подарочной упаковке.',
        en: 'A limited-release 1-liter presentation bottled from an isolated high-altitude aquifer. Naturally filtered through ancient mineral strata and delivered in an individual presentation case for special occasions.',
        ua: 'Лімітований випуск преміальної води у збільшеному форматі 1 літр. Видобувається з відокремленого високогірного горизонту, проходить природну фільтрацію крізь давні породи та постачається в індивідуальній подарунковій упаковці.'
      },
      mineralization: {
        ru: 'Коллекционная минерализация: 600–800 мг/л',
        en: 'Collector mineralization: 600–800 mg/L',
        ua: 'Колекційна мінералізація: 600–800 мг/л'
      },
      features: {
        ru: [
          'Лимитированная серия',
          'Уникальный минеральный состав',
          'Подарочная упаковка',
          'Увеличенный объём 1 л',
          'Индивидуальный номер партии',
          'Высокогорный горизонт 2500 м'
        ],
        en: [
          'Limited numbered edition',
          'Unique mineral composition',
          'Signature gift packaging',
          'Generous 1L bottle format',
          'Traceable batch certificate',
          '2,500 m alpine aquifer'
        ],
        ua: [
          'Лімітована серія',
          'Унікальний мінеральний склад',
          'Подарункова упаковка',
          'Збільшений об’єм 1 л',
          'Індивідуальний номер партії',
          'Високогірний горизонт 2500 м'
        ]
      }
    },
    {
      id: 'elite',
      price: 650,
      volume: { ru: '0.75л', en: '0.75L', ua: '0.75л' },
      image: './assets/img/product-home-nogas.webp',
      badgeKey: null,
      title: {
        ru: 'SUON Функциональная Элит',
        en: 'SUON Functional Elite',
        ua: 'SUON Функціональна Еліт'
      },
      subtitle: {
        ru: 'Обогащенная редкими минералами для когнитивной ясности и тонуса',
        en: 'Enriched with rare minerals for cognitive clarity and vitality',
        ua: 'Збагачена рідкісними мінералами для когнітивної ясності та тонусу'
      },
      description: {
        ru: 'Функциональная линейка, созданная совместно со специалистами по нутрициологии. Природный комплекс магния, кремния и микроэлементов высокой биодоступности помогает сохранять концентрацию и продуктивность в течение всего дня.',
        en: 'A functional formula developed with hydration researchers. Naturally bioavailable magnesium, silica, and trace electrolytes support sharp mental focus, memory performance, and steady energy throughout demanding days.',
        ua: 'Функціональна лінійка, створена спільно зі спеціалістами з нутриціології. Природний комплекс магнію, кремнію та мікроелементів високої біодоступності допомагає зберігати концентрацію та продуктивність протягом усього дня.'
      },
      mineralization: {
        ru: 'Эксклюзивная формула: 400–700 мг/л',
        en: 'Exclusive formula: 400–700 mg/L',
        ua: 'Ексклюзивна формула: 400–700 мг/л'
      },
      features: {
        ru: [
          'Когнитивное усиление',
          'Нейротропные минералы',
          'Научно выверенная формула',
          'Высокая биодоступность',
          'Контроль в лаборатории ISO',
          'Поддержка при высоких нагрузках'
        ],
        en: [
          'Cognitive focus support',
          'Neuro-active trace minerals',
          'Science-backed mineral ratio',
          'High cellular bioavailability',
          'ISO-certified lab control',
          'Built for high-output days'
        ],
        ua: [
          'Когнітивне підсилення',
          'Нейротропні мінерали',
          'Науково вивірена формула',
          'Висока біодоступність',
          'Контроль у лабораторії ISO',
          'Підтримка при високих навантаженнях'
        ]
      }
    },
    {
      id: 'artesian',
      price: 350,
      volume: { ru: '0.75л', en: '0.75L', ua: '0.75л' },
      image: './assets/img/product-nogas.webp',
      badgeKey: null,
      title: {
        ru: 'SUON Артезианская Премиум',
        en: 'SUON Artesian Premium',
        ua: 'SUON Артезіанська Преміум'
      },
      subtitle: {
        ru: 'Кристально чистая артезианская вода из глубинных источников Карелии',
        en: 'Crystal-pure artesian water from deep Karelian aquifers',
        ua: 'Кришталево чиста артезіанська вода з глибинних джерел Карелії'
      },
      description: {
        ru: 'Добывается из защищённых глубинных пластов в экологически чистом регионе Карелии. Обладает лёгкой природной минерализацией, свежестью северного источника и безупречной микробиологической чистотой без искусственной обработки.',
        en: 'Drawn from protected deep-rock strata in pristine Karelia. Naturally light mineralization delivers crisp northern freshness and pure microbiological integrity with zero artificial chemical treatment.',
        ua: 'Видобувається із захищених глибинних пластів в екологічно чистому регіоні Карелії. Має легку природну мінералізацію, свіжість північного джерела та бездоганну мікробіологічну чистоту без штучної обробки.'
      },
      mineralization: {
        ru: 'Премиум минерализация: 300–450 мг/л',
        en: 'Premium mineralization: 300–450 mg/L',
        ua: 'Преміум мінералізація: 300–450 мг/л'
      },
      features: {
        ru: [
          'Природная минерализация',
          'Кристальная чистота',
          'Ограниченная серия розлива',
          'Многовековая природная фильтрация',
          'Низкое содержание натрия',
          'Экологически чистая упаковка'
        ],
        en: [
          'Natural mineral balance',
          'Crystal-clear purity',
          'Small-batch bottling',
          'Centuries-long rock filtration',
          'Low sodium profile',
          'Eco-conscious glass bottle'
        ],
        ua: [
          'Природна мінералізація',
          'Кришталева чистота',
          'Обмежена серія розливу',
          'Багатовікова природна фільтрація',
          'Низький вміст натрію',
          'Екологічно чиста упаковка'
        ]
      }
    }
  ];

  SUON.I18N = {
    ru: {
      title_home: 'SUON — Премиальная функциональная вода',
      title_catalog: 'SUON — Эксклюзивный каталог',
      title_about: 'SUON — О бренде',

      nav_home: 'ГЛАВНАЯ',
      nav_about: 'О БРЕНДЕ',
      nav_products: 'ПРОДУКЦИЯ',
      nav_catalog: 'КАТАЛОГ',
      nav_benefits: 'ПРЕИМУЩЕСТВА',
      nav_contacts: 'КОНТАКТЫ',

      hero_sr_h1: 'SUON — премиальная функциональная артезианская вода',
      hero_sparkling: 'ГАЗИРОВАННАЯ',
      hero_still: 'НЕГАЗИРОВАННАЯ',
      hero_scroll: 'Прокрутить вниз',

      about_tag: 'ПРЕМИУМ КАЧЕСТВО',
      about_title: 'ЧИСТОТА, КОТОРАЯ ВДОХНОВЛЯЕТ',
      about_text: 'SUON — это не просто вода. Это источник истинного увлажнения, богатый естественными минералами, который помогает поддержать баланс и наполнить тело необходимыми элементами.',
      about_cta: 'СМОТРЕТЬ ПРОДУКЦИЮ',
      about_cta_brand: 'О БРЕНДЕ',

      benefits_tag: 'ПРЕИМУЩЕСТВА',
      benefits_title: 'СИЛА ПРИРОДЫ',
      benefits_subtitle: 'Наша вода — это гармония чистоты и функциональности, созданная природой и усовершенствованная наукой',
      benefit_1_title: 'УЛУЧШЕНИЕ ПАМЯТИ',
      benefit_1_desc: 'Сбалансированный комплекс природных микроэлементов и магния поддерживает когнитивные функции и ясность концентрации.',
      benefit_2_title: 'ЗДОРОВЬЕ ОРГАНИЗМА',
      benefit_2_desc: 'Естественные электролиты быстро восстанавливают водно-солевой баланс на клеточном уровне при любых нагрузках.',
      benefit_3_title: 'НАТУРАЛЬНАЯ ЧИСТОТА',
      benefit_3_desc: 'Вода проходит вековую фильтрацию сквозь горные породы, сохраняя первозданный вкус без хлора и химической обработки.',
      benefit_4_title: 'КАЧЕСТВО ПРЕМИУМ',
      benefit_4_desc: 'Каждая партия проходит многоступенчатый лабораторный контроль по международным стандартам ISO 9001 и HACCP.',

      origin_tag: 'ПРОИСХОЖДЕНИЕ',
      origin_title: 'РОЖДЁННАЯ В ГОРАХ',
      origin_text: 'Глубоко в недрах нетронутых горных хребтов, на высоте 2500 метров, берёт своё начало уникальный источник воды SUON.<br><br>Путешествуя сквозь слои древних минералов на протяжении десятилетий, вода приобретает свой неповторимый состав и кристальную чистоту.<br><br>Каждая капля SUON — это результат тысячелетнего естественного процесса фильтрации природой.',
      origin_cta: 'УЗНАТЬ ИСТОРИЮ',

      stats_tag: 'СТАТИСТИКА',
      stats_title: 'SUON В ЦИФРАХ',
      stats_subtitle: 'ФАКТЫ, КОТОРЫЕ ГОВОРЯТ О НАШЕМ КАЧЕСТВЕ',
      stat_1_val: '2,500М',
      stat_1_lbl: 'ВЫСОТА ИСТОЧНИКА',
      stat_2_lbl: 'ЧИСТОТА ВОДЫ',
      stat_3_lbl: 'СТРАН ПОСТАВОК',
      stat_4_lbl: 'ДОВОЛЬНЫХ КЛИЕНТОВ',

      products_tag: 'ПРОДУКЦИЯ',
      products_title: 'ПРОДУКЦИЯ SUON',
      products_subtitle: 'Выберите воду, которая подходит именно вам. Каждая линейка разработана для различных потребностей и образа жизни.',
      products_sparkling: 'ГАЗИРОВАННАЯ',
      products_still: 'НЕГАЗИРОВАННАЯ',
      products_details: 'ПОДРОБНЕЕ',
      products_order: 'ЗАКАЗАТЬ',

      science_tag: 'НАУКА И ТЕХНОЛОГИИ',
      science_title: 'ЧИСТОТА, ПОДТВЕРЖДЁННАЯ НАУКОЙ',
      science_text: 'Каждая партия SUON проходит строжайший многоступенчатый контроль качества в сертифицированных лабораториях.<br><br>Мы применяем бережные технологии розлива и сохранения минерализации, удерживая природную структуру и полезные свойства воды.',
      science_block_1_title: 'ISO 9001',
      science_block_1_desc: 'СЕРТИФИКАТ КАЧЕСТВА',
      science_block_2_title: 'HACCP',
      science_block_2_desc: 'БЕЗОПАСНОСТЬ ПИЩЕВЫХ ПРОДУКТОВ',
      science_block_3_title: '99.9% ЧИСТОТА',
      science_block_3_desc: 'ЛАБОРАТОРНО ПОДТВЕРЖДЕНО',
      science_cta: 'ПОДРОБНЕЕ О КАЧЕСТВЕ',
      stats_big: '99.9% ЧИСТОТА',
      stats_big_sub: 'ЛАБОРАТОРНО ПОДТВЕРЖДЕНО',
      blue_1_lbl: 'БАКТЕРИЙ',
      blue_2_lbl: 'МГ/Л МИНЕРАЛОВ',
      blue_3_lbl: 'PH УРОВЕНЬ',
      blue_4_lbl: 'ХЛОРА',

      ecology_tag: 'ЭКОЛОГИЧНОСТЬ',
      ecology_title: 'ЗАБОТА О ПЛАНЕТЕ',
      ecology_subtitle: 'МЫ НЕ ТОЛЬКО СОЗДАЁМ ЧИСТУЮ ВОДУ, НО И ЗАБОТИМСЯ ОБ ЭКОЛОГИИ ДЛЯ БУДУЩИХ ПОКОЛЕНИЙ',
      ecology_1_title: 'ВОЗВРАТНАЯ УПАКОВКА',
      ecology_1_desc: 'Стеклянные бутылки можно вернуть для повторного использования, сокращая количество отходов на 95%.',
      ecology_2_title: 'ЗАЩИТА ИСТОЧНИКА',
      ecology_2_desc: 'Мы инвестируем в охрану водосборных площадей и поддерживаем экосистему вокруг наших источников.',
      ecology_3_title: 'УГЛЕРОДНАЯ НЕЙТРАЛЬНОСТЬ',
      ecology_3_desc: 'Наше производство работает на возобновляемой энергии, компенсируя 100% углеродного следа.',

      reviews_tag: 'ОТЗЫВЫ',
      reviews_title: 'ЧТО ГОВОРЯТ НАШИ КЛИЕНТЫ',
      reviews_subtitle: 'ИСТОРИИ ТЕХ, КТО УЖЕ ВЫБРАЛ SUON',
      review_1_text: 'SUON изменила мой взгляд на питьевую воду. После тренировок восстановление проходит заметно легче, а вкус остаётся удивительно мягким.',
      review_1_name: 'АННА ПЕТРОВА',
      review_1_role: 'ФИТНЕС-ТРЕНЕР',
      review_2_text: 'Как спортсмен, я очень требователен к составу и минерализации воды. SUON превосходит все ожидания по лёгкости усвоения и стабильности качества.',
      review_2_name: 'АНДРЕЙ МЕЛЬНИКОВ',
      review_2_role: 'СПОРТСМЕН',
      review_3_text: 'Семья пьёт только SUON уже больше года. Заметили стабильный уровень энергии в течение дня и отказались от любых сладких напитков.',
      review_3_name: 'МИХАИЛ СОКОЛОВ',
      review_3_role: 'ПРОФЕССИОНАЛЬНЫЙ АТЛЕТ',
      review_4_text: 'Берём негазированную классику для всей семьи и детей. Нравится стеклянная бутылка, нейтральный pH 7.2 и абсолютная уверенность в чистоте.',
      review_4_name: 'ЕЛЕНА КУЗНЕЦОВА',
      review_4_role: 'МАМА ДВОИХ ДЕТЕЙ',

      try_tag: 'Попробуйте',
      try_title: 'Попробуйте SUON сегодня',
      try_text: 'Откройте для себя воду, которая не только утоляет жажду, но и помогает раскрыть ваш потенциал',
      try_cta: 'СМОТРЕТЬ ПРОДУКЦИЮ',
      try_contact_cta: 'СВЯЗАТЬСЯ С НАМИ',

      about_hero_alt: 'О бренде SUON',
      about_page_h1: 'ФИЛОСОФИЯ И ИСТОРИЯ SUON',
      about_phil_badge: 'Философия SUON',
      about_phil_title_1: 'Искусство быть в балансе',
      about_phil_sub: 'Природное совершенство в каждом глотке',
      about_phil_p1: 'SUON — это больше, чем просто вода. Это воплощение абсолютной чистоты и первозданной энергии природы, созданное для тех, кто не идёт на компромиссы в вопросах качества жизни. Наша история началась с поиска идеального источника — места, где природа веками создавала воду с безупречной структурой. Каждая капля SUON рождается в экологически чистых условиях, проходя долгий путь естественной фильтрации через глубокие слои горных пород.',
      about_phil_p2: 'Главная ценность SUON — это её уникальный, идеально сбалансированный минеральный состав. Мы не вмешиваемся в природные процессы, а лишь бережно сохраняем то, что было создано самой землёй. Наша вода обогащена естественными электролитами и минералами, которые мягко восстанавливают внутреннюю гармонию и наполняют тело жизненными силами.<br><br>Мы верим, что исключительное содержание требует безупречной формы. Лаконичный дизайн стеклянных бутылок SUON отражает наше стремление к совершенству и уважение к окружающей среде.',
      about_phil_cta: 'СМОТРЕТЬ ПРОДУКЦИЮ',
      about_phil_cta_contacts: 'КОНТАКТЫ',

      cat_bc_home: 'ГЛАВНАЯ',
      cat_bc_catalog: 'КАТАЛОГ',
      cat_title: 'ЭКСКЛЮЗИВНЫЙ КАТАЛОГ',
      cat_subtitle: 'Откройте для себя коллекцию премиальной воды SUON.<br>Каждая бутылка — произведение искусства с уникальными свойствами.',
      cat_search_ph: 'ПОИСК ПО КАТАЛОГУ...',
      cat_sort_default: 'ПО ПОПУЛЯРНОСТИ',
      cat_sort_asc: 'ПО ВОЗРАСТАНИЮ ЦЕНЫ',
      cat_sort_desc: 'ПО УБЫВАНИЮ ЦЕНЫ',
      cat_sort_name: 'ПО НАЗВАНИЮ',
      cat_empty: 'По вашему запросу товары не найдены. Попробуйте изменить параметры поиска.',
      cat_btn_details: 'ПОДРОБНЕЕ',
      cat_btn_cart: 'В КОРЗИНУ',
      cat_added: 'ДОБАВЛЕНО',
      cat_mineral_label: 'Минерализация',
      cat_promo_title: 'Эксклюзивные предложения',
      cat_promo_text: 'Станьте частью закрытого клуба SUON и получите доступ к лимитированным коллекциям и персональным предложениям.',
      cat_promo_btn: 'Стать участником клуба',
      badge_exclusive: 'ЭКСКЛЮЗИВ',

      pm_badge_avail: 'В НАЛИЧИИ',
      pm_volume: 'Объём',
      pm_qty_label: 'КОЛИЧЕСТВО:',
      pm_features_title: 'Ключевые свойства',
      pm_add_to_cart: 'В КОРЗИНУ',
      pm_currency: '₽',

      club_title: 'Закрытый клуб SUON',
      club_subtitle: 'Участие в клубе открывает дополнительные привилегии, недоступные для остальных:',
      club_bullet_1: 'эксклюзивные предложения',
      club_bullet_2: 'лимитированные коллекции',
      club_name_label: 'Имя',
      club_name_ph: 'Имя',
      club_email_label: 'Email',
      club_email_ph: 'Email',
      club_phone_label: 'Телефон',
      club_phone_ph: 'Телефон',
      club_comment_ph: 'Ваш комментарий...',
      club_submit: 'Стать участником клуба',
      club_err_required: 'Пожалуйста, заполните имя (от 2 символов) и корректный номер телефона.',
      club_err_email: 'Пожалуйста, введите корректный адрес электронной почты.',
      club_success_title: 'БЛАГОДАРИМ ЗА УЧАСТИЕ В НАШЕМ КЛУБЕ!',
      club_success_text: 'Ваша заявка принята. Персональный менеджер свяжется с вами в ближайшее время.',

      cart_title: 'Корзина покупок',
      cart_count_label: 'Товаров в корзине:',
      cart_empty: 'Корзина пока пуста',
      cart_total: 'ИТОГО:',
      cart_checkout: 'ОФОРМИТЬ ЗАКАЗ',
      cart_delete_alt: 'Удалить',
      toast_added: 'Добавлено в корзину',
      toast_open_cart: 'Корзина',

      co_title: 'Оформление заказа',
      co_subtitle: 'Проверьте состав заказа и укажите данные для доставки',
      co_name: 'Имя и фамилия',
      co_name_ph: 'Александр Иванов',
      co_phone: 'Телефон',
      co_phone_ph: '+7 (999) 123-45-67',
      co_email: 'Email',
      co_email_ph: 'name@example.com',
      co_address: 'Адрес доставки',
      co_address_ph: 'Город, улица, дом, квартира',
      co_submit: 'ПОДТВЕРДИТЬ ЗАКАЗ',
      co_err_empty: 'Добавьте хотя бы один товар в корзину перед оформлением заказа.',
      co_err_fields: 'Заполните корректно имя, телефон (10–15 цифр), email и адрес доставки.',
      co_success_title: 'Заказ успешно оформлен!',
      co_success_text: 'Мы получили вашу заявку и уже готовим партию SUON к отправке. Подробности отправлены на ваш email.',
      co_order_num: 'Номер заказа:',
      co_close: 'ЗАКРЫТЬ',

      footer_desc: 'Премиальная функциональная вода из артезианских источников. Чистота, которая вдохновляет на активную жизнь.',
      footer_nav_title: 'Компания',
      footer_support_title: 'Поддержка',
      footer_contacts_title: 'Контакты',
      footer_delivery: 'Доставка и оплата',
      footer_returns: 'Возврат тары',
      footer_faq: 'Частые вопросы',
      footer_club: 'Закрытый клуб',
      footer_address: 'г. Москва, ул. Примерная, д. 123',
      footer_copy: '© 2026 SUON Water Company. Все права защищены.',
      footer_privacy: 'Политика конфиденциальности',
      footer_terms: 'Условия использования'
    },

    en: {
      title_home: 'SUON — Premium Functional Artesian Water',
      title_catalog: 'SUON — Exclusive Catalog',
      title_about: 'SUON — About the Brand',

      nav_home: 'HOME',
      nav_about: 'ABOUT',
      nav_products: 'PRODUCTS',
      nav_catalog: 'CATALOG',
      nav_benefits: 'BENEFITS',
      nav_contacts: 'CONTACTS',

      hero_sr_h1: 'SUON — premium functional artesian water',
      hero_sparkling: 'SPARKLING',
      hero_still: 'STILL',
      hero_scroll: 'Scroll down',

      about_tag: 'PREMIUM QUALITY',
      about_title: 'PURITY THAT INSPIRES',
      about_text: 'SUON is more than just water. It is a source of true cellular hydration rich in natural minerals that restores inner balance and vitality.',
      about_cta: 'VIEW PRODUCTS',
      about_cta_brand: 'ABOUT BRAND',

      benefits_tag: 'BENEFITS',
      benefits_title: 'POWER OF NATURE',
      benefits_subtitle: 'Our water is a harmony of purity and function, shaped by nature and verified by modern science',
      benefit_1_title: 'MEMORY & FOCUS',
      benefit_1_desc: 'A balanced profile of natural trace elements and bioavailable magnesium supports cognitive clarity and sustained concentration.',
      benefit_2_title: 'BODY WELLNESS',
      benefit_2_desc: 'Naturally occurring electrolytes restore fluid balance at the cellular level after training, travel, and busy days.',
      benefit_3_title: 'NATURAL PURITY',
      benefit_3_desc: 'Centuries of slow filtration through ancient mountain rock yield crisp, clean taste with zero chlorine or additives.',
      benefit_4_title: 'PREMIUM QUALITY',
      benefit_4_desc: 'Every single batch passes multi-stage laboratory testing under strict ISO 9001 and HACCP food safety standards.',

      origin_tag: 'ORIGIN',
      origin_title: 'BORN IN THE MOUNTAINS',
      origin_text: 'Deep beneath untouched mountain ridges at an altitude of 2,500 meters, the pristine SUON spring begins its journey.<br><br>Travelling through layers of ancient mineral strata for decades, the water gains its signature composition and crystalline clarity.<br><br>Every drop of SUON is the result of millennia of slow, uninterrupted natural filtration.',
      origin_cta: 'DISCOVER THE STORY',

      stats_tag: 'STATISTICS',
      stats_title: 'SUON IN NUMBERS',
      stats_subtitle: 'FACTS THAT SPEAK FOR OUR QUALITY',
      stat_1_val: '2,500M',
      stat_1_lbl: 'SOURCE ALTITUDE',
      stat_2_lbl: 'WATER PURITY',
      stat_3_lbl: 'COUNTRIES SUPPLIED',
      stat_4_lbl: 'SATISFIED CLIENTS',

      products_tag: 'PRODUCTS',
      products_title: 'SUON COLLECTION',
      products_subtitle: 'Choose the water tailored to you. Each line is crafted for distinct moments, tastes, and active lifestyles.',
      products_sparkling: 'SPARKLING',
      products_still: 'STILL',
      products_details: 'DETAILS',
      products_order: 'ORDER NOW',

      science_tag: 'SCIENCE & TECH',
      science_title: 'PURITY VERIFIED BY SCIENCE',
      science_text: 'Every SUON bottling run undergoes rigorous multi-stage testing in certified laboratories.<br><br>We apply gentle preservation and bottling methods that protect the natural mineral structure and beneficial properties of the spring.',
      science_block_1_title: 'ISO 9001',
      science_block_1_desc: 'QUALITY CERTIFICATION',
      science_block_2_title: 'HACCP',
      science_block_2_desc: 'FOOD SAFETY STANDARD',
      science_block_3_title: '99.9% PURITY',
      science_block_3_desc: 'LAB VERIFIED',
      science_cta: 'MORE ABOUT QUALITY',
      stats_big: '99.9% PURITY',
      stats_big_sub: 'LABORATORY VERIFIED',
      blue_1_lbl: 'BACTERIA',
      blue_2_lbl: 'MG/L MINERALS',
      blue_3_lbl: 'PH LEVEL',
      blue_4_lbl: 'CHLORINE',

      ecology_tag: 'SUSTAINABILITY',
      ecology_title: 'CARING FOR THE PLANET',
      ecology_subtitle: 'WE NOT ONLY BOTTLE PURE WATER, WE PROTECT ECOSYSTEMS FOR FUTURE GENERATIONS',
      ecology_1_title: 'RETURNABLE GLASS',
      ecology_1_desc: 'Our glass bottles are designed for closed-loop collection and reuse, reducing packaging waste by 95%.',
      ecology_2_title: 'SPRING PROTECTION',
      ecology_2_desc: 'We invest directly in watershed conservation and preserve the natural ecosystem surrounding every source.',
      ecology_3_title: 'CARBON NEUTRALITY',
      ecology_3_desc: 'Our bottling facilities run on renewable energy, offsetting 100% of our operational carbon footprint.',

      reviews_tag: 'REVIEWS',
      reviews_title: 'WHAT OUR CLIENTS SAY',
      reviews_subtitle: 'STORIES FROM THOSE WHO ALREADY CHOOSE SUON',
      review_1_text: 'SUON completely changed how I think about hydration. Post-workout recovery feels noticeably smoother and the taste stays remarkably crisp.',
      review_1_name: 'ANNA PETROVA',
      review_1_role: 'FITNESS COACH',
      review_2_text: 'As an athlete, I pay close attention to mineral balance. SUON exceeds every expectation in smoothness, purity, and consistent quality.',
      review_2_name: 'ANDREY MELNIKOV',
      review_2_role: 'TRACK ATHLETE',
      review_3_text: 'Our family has been drinking SUON exclusively for over a year. Steady energy throughout the day and zero desire for sugary drinks.',
      review_3_name: 'MIKHAIL SOKOLOV',
      review_3_role: 'PRO ATHLETE',
      review_4_text: 'We keep Still Classic stocked at home for the whole family. Love the glass bottle, balanced pH 7.2, and complete peace of mind on purity.',
      review_4_name: 'ELENA KUZNETSOVA',
      review_4_role: 'MOTHER OF TWO',

      try_tag: 'Experience',
      try_title: 'Try SUON today',
      try_text: 'Discover water that does more than quench thirst — it helps unlock your daily potential',
      try_cta: 'EXPLORE CATALOG',
      try_contact_cta: 'CONTACT US',

      about_hero_alt: 'About SUON Brand',
      about_page_h1: 'SUON PHILOSOPHY & HERITAGE',
      about_phil_badge: 'SUON Philosophy',
      about_phil_title_1: 'The art of living in balance',
      about_phil_sub: 'Natural perfection in every sip',
      about_phil_p1: 'SUON is more than water. It is the embodiment of absolute purity and unspoiled natural energy, created for those who refuse to compromise on quality of life. Our journey began with a search for the ideal spring — a place where nature spent centuries crafting water of impeccable structure. Every drop of SUON originates in pristine alpine conditions, filtered slowly through deep layers of ancient rock.',
      about_phil_p2: 'The core value of SUON lies in its naturally balanced mineral composition. Rather than altering nature, we carefully preserve what the earth created. Rich in natural electrolytes and trace minerals, SUON restores internal harmony and cellular hydration.<br><br>We believe extraordinary content deserves timeless form. Our minimalist glass bottle reflects our dedication to craftsmanship and respect for the environment.',
      about_phil_cta: 'VIEW PRODUCTS',
      about_phil_cta_contacts: 'CONTACTS',

      cat_bc_home: 'HOME',
      cat_bc_catalog: 'CATALOG',
      cat_title: 'EXCLUSIVE CATALOG',
      cat_subtitle: 'Discover the SUON premium water collection.<br>Each bottle is crafted with a distinct mineral signature.',
      cat_search_ph: 'SEARCH CATALOG...',
      cat_sort_default: 'BY POPULARITY',
      cat_sort_asc: 'PRICE: LOW TO HIGH',
      cat_sort_desc: 'PRICE: HIGH TO LOW',
      cat_sort_name: 'BY NAME',
      cat_empty: 'No products match your search. Try adjusting your query.',
      cat_btn_details: 'DETAILS',
      cat_btn_cart: 'ADD TO CART',
      cat_added: 'ADDED',
      cat_mineral_label: 'Mineralization',
      cat_promo_title: 'Exclusive Privileges',
      cat_promo_text: 'Join the private SUON Club for early access to limited editions and bespoke member offers.',
      cat_promo_btn: 'Join the Club',
      badge_exclusive: 'EXCLUSIVE',

      pm_badge_avail: 'IN STOCK',
      pm_volume: 'Volume',
      pm_qty_label: 'QUANTITY:',
      pm_features_title: 'Key Highlights',
      pm_add_to_cart: 'ADD TO CART',
      pm_currency: '₽',

      club_title: 'Private SUON Club',
      club_subtitle: 'Club membership unlocks exclusive privileges unavailable elsewhere:',
      club_bullet_1: 'exclusive seasonal offers',
      club_bullet_2: 'limited collector editions',
      club_name_label: 'Name',
      club_name_ph: 'Your name',
      club_email_label: 'Email',
      club_email_ph: 'Email address',
      club_phone_label: 'Phone',
      club_phone_ph: 'Phone number',
      club_comment_ph: 'Your comment...',
      club_submit: 'Join the Club',
      club_err_required: 'Please enter your name (at least 2 characters) and a valid phone number.',
      club_err_email: 'Please enter a valid email address.',
      club_success_title: 'THANK YOU FOR JOINING THE SUON CLUB!',
      club_success_text: 'Your application has been received. A personal concierge will contact you shortly.',

      cart_title: 'Shopping Cart',
      cart_count_label: 'Items in cart:',
      cart_empty: 'Your cart is empty',
      cart_total: 'TOTAL:',
      cart_checkout: 'CHECKOUT',
      cart_delete_alt: 'Remove',
      toast_added: 'Added to cart',
      toast_open_cart: 'Open cart',

      co_title: 'Checkout',
      co_subtitle: 'Review your order and enter your delivery details',
      co_name: 'Full name',
      co_name_ph: 'Alex Mercer',
      co_phone: 'Phone',
      co_phone_ph: '+7 (999) 123-45-67',
      co_email: 'Email',
      co_email_ph: 'name@example.com',
      co_address: 'Delivery address',
      co_address_ph: 'City, street, building, apartment',
      co_submit: 'PLACE ORDER',
      co_err_empty: 'Please add at least one item to your cart before checking out.',
      co_err_fields: 'Please provide a valid name, phone (10–15 digits), email, and delivery address.',
      co_success_title: 'Order confirmed!',
      co_success_text: 'We have received your order and are preparing your SUON bottles for dispatch. Confirmation has been sent to your email.',
      co_order_num: 'Order ID:',
      co_close: 'CLOSE',

      footer_desc: 'Premium functional water from deep artesian springs. Purity that inspires an active life.',
      footer_nav_title: 'Company',
      footer_support_title: 'Support',
      footer_contacts_title: 'Contacts',
      footer_delivery: 'Delivery & Payment',
      footer_returns: 'Bottle Returns',
      footer_faq: 'FAQ',
      footer_club: 'Private Club',
      footer_address: '123 Primernaya St, Moscow',
      footer_copy: '© 2026 SUON Water Company. All rights reserved.',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Use'
    },

    ua: {
      title_home: 'SUON — Преміальна функціональна вода',
      title_catalog: 'SUON — Ексклюзивний каталог',
      title_about: 'SUON — Про бренд',

      nav_home: 'ГОЛОВНА',
      nav_about: 'ПРО БРЕНД',
      nav_products: 'ПРОДУКЦІЯ',
      nav_catalog: 'КАТАЛОГ',
      nav_benefits: 'ПЕРЕВАГИ',
      nav_contacts: 'КОНТАКТИ',

      hero_sr_h1: 'SUON — преміальна функціональна артезіанська вода',
      hero_sparkling: 'ГАЗОВАНА',
      hero_still: 'НЕГАЗОВАНА',
      hero_scroll: 'Прокрутити вниз',

      about_tag: 'ПРЕМІУМ ЯКІСТЬ',
      about_title: 'ЧИСТОТА, ЩО НАДИХАЄ',
      about_text: 'SUON — це не просто вода. Це джерело істинного зволоження, багате природними мінералами, що допомагає підтримувати баланс та наповнювати тіло необхідними елементами.',
      about_cta: 'ДИВИТИСЯ ПРОДУКЦІЮ',
      about_cta_brand: 'ПРО БРЕНД',

      benefits_tag: 'ПЕРЕВАГИ',
      benefits_title: 'СИЛА ПРИРОДИ',
      benefits_subtitle: 'Наша вода — це гармонія чистоти та функціональності, створена природою й удосконалена наукою',
      benefit_1_title: 'ПОКРАЩЕННЯ ПАМ’ЯТІ',
      benefit_1_desc: 'Збалансований комплекс природних мікроелементів і магнію підтримує когнітивні функції та ясність концентрації.',
      benefit_2_title: 'ЗДОРОВ’Я ОРГАНІЗМУ',
      benefit_2_desc: 'Природні електроліти швидко відновлюють водно-сольовий баланс на клітинному рівні за будь-яких навантажень.',
      benefit_3_title: 'ПРИРОДНА ЧИСТОТА',
      benefit_3_desc: 'Вода проходить вікову фільтрацію крізь гірські породи, зберігаючи первозданний смак без хлору та хімічної обробки.',
      benefit_4_title: 'ПРЕМІУМ ЯКІСТЬ',
      benefit_4_desc: 'Кожна партія проходить багатоступеневий лабораторний контроль за міжнародними стандартами ISO 9001 та HACCP.',

      origin_tag: 'ПОХОДЖЕННЯ',
      origin_title: 'НАРОДЖЕНА В ГОРАХ',
      origin_text: 'Глибоко в надрах недоторканих гірських хребтів, на висоті 2500 метрів, бере свій початок унікальне джерело води SUON.<br><br>Подорожуючи крізь шари давніх мінералів протягом десятиліть, вода набуває свого неповторного складу та кришталевої чистоти.<br><br>Кожна крапля SUON — це результат тисячолітнього природного процесу фільтрації.',
      origin_cta: 'ДІЗНАТИСЯ ІСТОРІЮ',

      stats_tag: 'СТАТИСТИКА',
      stats_title: 'SUON У ЦИФРАХ',
      stats_subtitle: 'ФАКТИ, ЩО ГОВОРЯТЬ ПРО НАШУ ЯКІСТЬ',
      stat_1_val: '2,500М',
      stat_1_lbl: 'ВИСОТА ДЖЕРЕЛА',
      stat_2_lbl: 'ЧИСТОТА ВОДИ',
      stat_3_lbl: 'КРАЇН ПОСТАЧАННЯ',
      stat_4_lbl: 'ЗАДОВОЛЕНИХ КЛІЄНТІВ',

      products_tag: 'ПРОДУКЦІЯ',
      products_title: 'ПРОДУКЦІЯ SUON',
      products_subtitle: 'Оберіть воду, що підходить саме вам. Кожна лінійка створена для різних потреб і ритму життя.',
      products_sparkling: 'ГАЗОВАНА',
      products_still: 'НЕГАЗОВАНА',
      products_details: 'ДЕТАЛЬНІШЕ',
      products_order: 'ЗАМОВИТИ',

      science_tag: 'НАУКА І ТЕХНОЛОГІЇ',
      science_title: 'ЧИСТОТА, ПІДТВЕРДЖЕНА НАУКОЮ',
      science_text: 'Кожна партія SUON проходить суворий багатоступеневий контроль якості в сертифікованих лабораторіях.<br><br>Ми застосовуємо дбайливі технології розливу та збереження мінералізації, утримуючи природну структуру й корисні властивості води.',
      science_block_1_title: 'ISO 9001',
      science_block_1_desc: 'СЕРТИФІКАТ ЯКОСТІ',
      science_block_2_title: 'HACCP',
      science_block_2_desc: 'БЕЗПЕКА ХАРЧОВИХ ПРОДУКТІВ',
      science_block_3_title: '99.9% ЧИСТОТА',
      science_block_3_desc: 'ЛАБОРАТОРНО ПІДТВЕРДЖЕНО',
      science_cta: 'ДЕТАЛЬНІШЕ ПРО ЯКІСТЬ',
      stats_big: '99.9% ЧИСТОТА',
      stats_big_sub: 'ЛАБОРАТОРНО ПІДТВЕРДЖЕНО',
      blue_1_lbl: 'БАКТЕРІЙ',
      blue_2_lbl: 'МГ/Л МІНЕРАЛІВ',
      blue_3_lbl: 'PH РІВЕНЬ',
      blue_4_lbl: 'ХЛОРУ',

      ecology_tag: 'ЕКОЛОГІЧНІСТЬ',
      ecology_title: 'ТУРБОТА ПРО ПЛАНЕТУ',
      ecology_subtitle: 'МИ НЕ ЛИШЕ СТВОРЮЄМО ЧИСТУ ВОДУ, А Й ДБАЄМО ПРО ЕКОЛОГІЮ ДЛЯ МАЙБУТНІХ ПОКОЛІНЬ',
      ecology_1_title: 'ЗВОРОТНА УПАКОВКА',
      ecology_1_desc: 'Скляні пляшки можна повернути для повторного використання, скорочуючи обсяг відходів на 95%.',
      ecology_2_title: 'ЗАХИСТ ДЖЕРЕЛА',
      ecology_2_desc: 'Ми інвестуємо в охорону водозбірних площ та підтримуємо екосистему навколо наших джерел.',
      ecology_3_title: 'ВУГЛЕЦЕВА НЕЙТРАЛЬНІСТЬ',
      ecology_3_desc: 'Наше виробництво працює на відновлюваній енергії, компенсуючи 100% вуглецевого сліду.',

      reviews_tag: 'ВІДГУКИ',
      reviews_title: 'ЩО КАЖУТЬ НАШІ КЛІЄНТИ',
      reviews_subtitle: 'ІСТОРІЇ ТИХ, ХТО ВЖЕ ОБРАВ SUON',
      review_1_text: 'SUON змінила моє ставлення до питної води. Після тренувань відновлення проходить помітно легше, а смак залишається напрочуд м’яким.',
      review_1_name: 'АННА ПЕТРОВА',
      review_1_role: 'ФІТНЕС-ТРЕНЕР',
      review_2_text: 'Як спортсмен, я дуже вимогливий до складу та мінералізації води. SUON перевершує всі очікування за легкістю засвоєння і стабільністю якості.',
      review_2_name: 'АНДРІЙ МЕЛЬНИКОВ',
      review_2_role: 'СПОРТСМЕН',
      review_3_text: 'Родина п’є лише SUON вже понад рік. Помітили стабільний рівень енергії протягом дня й повністю відмовилися від солодких напоїв.',
      review_3_name: 'МИХАЙЛО СОКОЛОВ',
      review_3_role: 'ПРОФЕСІЙНИЙ АТЛЕТ',
      review_4_text: 'Беремо негазовану класику для всієї родини та дітей. Подобається скляна пляшка, нейтральний pH 7.2 та абсолютна впевненість у чистоті.',
      review_4_name: 'ОЛЕНА КУЗНЕЦОВА',
      review_4_role: 'МАМА ДВОХ ДІТЕЙ',

      try_tag: 'Спробуйте',
      try_title: 'Спробуйте SUON сьогодні',
      try_text: 'Відкрийте для себе воду, яка не лише втамовує спрагу, а й допомагає розкрити ваш потенціал',
      try_cta: 'ДИВИТИСЯ ПРОДУКЦІЮ',
      try_contact_cta: 'ЗВ’ЯЗАТИСЯ З НАМИ',

      about_hero_alt: 'Про бренд SUON',
      about_page_h1: 'ФІЛОСОФІЯ ТА ІСТОРІЯ SUON',
      about_phil_badge: 'Філософія SUON',
      about_phil_title_1: 'Мистецтво бути в балансі',
      about_phil_sub: 'Природна досконалість у кожному ковтку',
      about_phil_p1: 'SUON — це більше, ніж просто вода. Це втілення абсолютної чистоти та первозданної енергії природи, створене для тих, хто не йде на компроміси в питаннях якості життя. Наша історія почалася з пошуку ідеального джерела — місця, де природа століттями створювала воду з бездоганною структурою. Кожна крапля SUON народжується в екологічно чистих умовах, проходячи довгий шлях природної фільтрації крізь глибокі шари гірських порід.',
      about_phil_p2: 'Головна цінність SUON — це її унікальний, ідеально збалансований мінеральний склад. Ми не втручаємося в природні процеси, а лише дбайливо зберігаємо те, що було створено самою землею. Наша вода збагачена природними електролітами та мінералами, які м’яко відновлюють внутрішню гармонію і наповнюють тіло життєвими силами.<br><br>Ми віримо, що винятковий зміст потребує бездоганної форми. Лаконічний дизайн скляних пляшок SUON відображає наше прагнення до досконалості та повагу до довкілля.',
      about_phil_cta: 'ДИВИТИСЯ ПРОДУКЦІЮ',
      about_phil_cta_contacts: 'КОНТАКТИ',

      cat_bc_home: 'ГОЛОВНА',
      cat_bc_catalog: 'КАТАЛОГ',
      cat_title: 'ЕКСКЛЮЗИВНИЙ КАТАЛОГ',
      cat_subtitle: 'Відкрийте для себе колекцію преміальної води SUON.<br>Кожна пляшка — витвір мистецтва з унікальними властивостями.',
      cat_search_ph: 'ПОШУК ПО КАТАЛОГУ...',
      cat_sort_default: 'ЗА ПОПУЛЯРНІСТЮ',
      cat_sort_asc: 'ЗА ЗРОСТАННЯМ ЦІНИ',
      cat_sort_desc: 'ЗА ЗМЕНШЕННЯМ ЦІНИ',
      cat_sort_name: 'ЗА НАЗВОЮ',
      cat_empty: 'За вашим запитом товари не знайдені. Спробуйте змінити параметри пошуку.',
      cat_btn_details: 'ДЕТАЛЬНІШЕ',
      cat_btn_cart: 'У КОШИК',
      cat_added: 'ДОДАНО',
      cat_mineral_label: 'Мінералізація',
      cat_promo_title: 'Ексклюзивні пропозиції',
      cat_promo_text: 'Станьте частиною закритого клубу SUON та отримайте доступ до лімітованих колекцій і персональних пропозицій.',
      cat_promo_btn: 'Стати учасником клубу',
      badge_exclusive: 'ЕКСКЛЮЗИВ',

      pm_badge_avail: 'У НАЯВНОСТІ',
      pm_volume: 'Об’єм',
      pm_qty_label: 'КІЛЬКІСТЬ:',
      pm_features_title: 'Ключові властивості',
      pm_add_to_cart: 'У КОШИК',
      pm_currency: '₽',

      club_title: 'Закритий клуб SUON',
      club_subtitle: 'Участь у клубі відкриває додаткові привілеї, недоступні для інших:',
      club_bullet_1: 'ексклюзивні пропозиції',
      club_bullet_2: 'лімітовані колекції',
      club_name_label: 'Ім’я',
      club_name_ph: 'Ім’я',
      club_email_label: 'Email',
      club_email_ph: 'Email',
      club_phone_label: 'Телефон',
      club_phone_ph: 'Телефон',
      club_comment_ph: 'Ваш коментар...',
      club_submit: 'Стати учасником клубу',
      club_err_required: 'Будь ласка, заповніть ім’я (від 2 символів) та коректний номер телефону.',
      club_err_email: 'Будь ласка, введіть коректну адресу електронної пошти.',
      club_success_title: 'ДЯКУЄМО ЗА УЧАСТЬ У НАШОМУ КЛУБІ!',
      club_success_text: 'Вашу заявку прийнято. Персональний менеджер зв’яжеться з вами найближчим часом.',

      cart_title: 'Кошик покупок',
      cart_count_label: 'Товарів у кошику:',
      cart_empty: 'Кошик поки порожній',
      cart_total: 'РАЗОМ:',
      cart_checkout: 'ОФОРМИТИ ЗАМОВЛЕННЯ',
      cart_delete_alt: 'Видалити',
      toast_added: 'Додано в кошик',
      toast_open_cart: 'Кошик',

      co_title: 'Оформлення замовлення',
      co_subtitle: 'Перевірте склад замовлення та вкажіть дані для доставки',
      co_name: 'Ім’я та прізвище',
      co_name_ph: 'Олександр Іванов',
      co_phone: 'Телефон',
      co_phone_ph: '+38 (099) 123-45-67',
      co_email: 'Email',
      co_email_ph: 'name@example.com',
      co_address: 'Адреса доставки',
      co_address_ph: 'Місто, вулиця, будинок, квартира',
      co_submit: 'ПІДТВЕРДИТИ ЗАМОВЛЕННЯ',
      co_err_empty: 'Додайте хоча б один товар до кошика перед оформленням замовлення.',
      co_err_fields: 'Заповніть коректно ім’я, телефон (10–15 цифр), email та адресу доставки.',
      co_success_title: 'Замовлення успішно оформлено!',
      co_success_text: 'Ми отримали вашу заявку й уже готуємо партію SUON до відправки. Деталі надіслані на ваш email.',
      co_order_num: 'Номер замовлення:',
      co_close: 'ЗАКРИТИ',

      footer_desc: 'Преміальна функціональна вода з артезіанських джерел. Чистота, що надихає на активне життя.',
      footer_nav_title: 'Компанія',
      footer_support_title: 'Підтримка',
      footer_contacts_title: 'Контакти',
      footer_delivery: 'Доставка та оплата',
      footer_returns: 'Повернення тари',
      footer_faq: 'Часті запитання',
      footer_club: 'Закритий клуб',
      footer_address: 'м. Москва, вул. Примірна, буд. 123',
      footer_copy: '© 2026 SUON Water Company. Всі права захищено.',
      footer_privacy: 'Політика конфіденційності',
      footer_terms: 'Умови використання'
    }
  };

  SUON.INFO_PAGES = {
    delivery: {
      ru: {
        title: 'Доставка и оплата',
        html:
          '<p>Мы доставляем воду SUON в фирменной стеклянной таре с контролем температуры хранения на каждом этапе маршрута.</p>' +
          '<p><strong>Курьерская доставка:</strong> по Москве и области — в день заказа или на следующий день в удобный 2-часовой интервал. Доставка по регионам осуществляется транспортными партнёрами в защищённых кейсах.</p>' +
          '<p><strong>Способы оплаты:</strong> банковские карты онлайн, СБП, безналичный расчёт для корпоративных клиентов и ресторанов, а также оплата при получении.</p>'
      },
      en: {
        title: 'Delivery & Payment',
        html:
          '<p>SUON is delivered in signature glass bottles under temperature-controlled logistics at every stage of transit.</p>' +
          '<p><strong>Courier Delivery:</strong> same-day or next-day delivery within a convenient 2-hour window. Regional shipments arrive in reinforced protective cases.</p>' +
          '<p><strong>Payment Options:</strong> online card payments, corporate invoicing for HoReCa & offices, and payment upon delivery.</p>'
      },
      ua: {
        title: 'Доставка та оплата',
        html:
          '<p>Ми доставляємо воду SUON у фірмовій скляній тарі з контролем температури зберігання на кожному етапі маршруту.</p>' +
          '<p><strong>Кур’єрська доставка:</strong> у день замовлення або наступного дня у зручний 2-годинний інтервал. Регіональна доставка здійснюється у захищених кейсах.</p>' +
          '<p><strong>Способи оплати:</strong> банківські картки онлайн, безготівковий розрахунок для корпоративних клієнтів і ресторанів, а також оплата при отриманні.</p>'
      }
    },
    returns: {
      ru: {
        title: 'Возврат стеклянной тары',
        html:
          '<p>Программа замкнутого цикла SUON позволяет возвращать пустые стеклянные бутылки для бережной стерилизации и повторного использования, снижая объём отходов на 95%.</p>' +
          '<p><strong>Как вернуть:</strong> передайте пустые бутылки курьеру при следующей доставке или оформите заявку через личного менеджера — мы начислим бонусные баллы на следующий заказ.</p>'
      },
      en: {
        title: 'Bottle Return Program',
        html:
          '<p>Our closed-loop return program collects empty glass bottles for certified sterilization and reuse, cutting packaging waste by 95%.</p>' +
          '<p><strong>How it works:</strong> simply hand empty bottles back to our courier during your next delivery and receive loyalty credits toward future orders.</p>'
      },
      ua: {
        title: 'Повернення скляної тари',
        html:
          '<p>Програма замкненого циклу SUON дозволяє повертати порожні скляні пляшки для дбайливої стерилізації та повторного використання, скорочуючи відходи на 95%.</p>' +
          '<p><strong>Як повернути:</strong> передайте порожні пляшки кур’єру під час наступної доставки — ми нарахуємо бонуси на наступне замовлення.</p>'
      }
    },
    faq: {
      ru: {
        title: 'Частые вопросы',
        html:
          '<p><strong>Откуда добывается вода SUON?</strong><br>Основной источник расположен в защищённом высокогорном горизонте на высоте 2500 метров, а линейка Артезианская Премиум — из глубинных пластов Карелии.</p>' +
          '<p><strong>Чем функциональная линейка отличается от классической?</strong><br>Функциональная Элит обладает повышенной природной концентрацией магния и кремния с высокой биодоступностью для поддержки концентрации и выносливости.</p>' +
          '<p><strong>Как хранить бутылки?</strong><br>Рекомендуем хранить в прохладном месте при температуре от +2 до +20 °C вдали от прямых солнечных лучей.</p>'
      },
      en: {
        title: 'Frequently Asked Questions',
        html:
          '<p><strong>Where is SUON sourced?</strong><br>Our primary spring lies inside a protected 2,500 m alpine aquifer, while Artesian Premium is bottled from deep Karelian strata.</p>' +
          '<p><strong>How does Functional Elite differ from Still Classic?</strong><br>Functional Elite contains naturally higher bioavailable magnesium and silica tailored to support mental clarity and daily endurance.</p>' +
          '<p><strong>How should bottles be stored?</strong><br>Store in a cool place between +2 °C and +20 °C away from direct sunlight.</p>'
      },
      ua: {
        title: 'Часті запитання',
        html:
          '<p><strong>Звідки видобувається вода SUON?</strong><br>Основне джерело розташоване в захищеному високогірному горизонті на висоті 2500 метрів, а лінійка Артезіанська Преміум — із глибинних пластів Карелії.</p>' +
          '<p><strong>Чим функціональна лінійка відрізняється від класичної?</strong><br>Функціональна Еліт має підвищену природну концентрацію магнію та кремнію з високою біодоступністю для підтримки концентрації та витривалості.</p>' +
          '<p><strong>Як зберігати пляшки?</strong><br>Рекомендуємо зберігати в прохолодному місці за температури від +2 до +20 °C подалі від прямих сонячних променів.</p>'
      }
    },
    privacy: {
      ru: {
        title: 'Политика конфиденциальности',
        html:
          '<p>SUON Water Company уважает конфиденциальность ваших персональных данных. Имя, телефон, электронная почта и адрес доставки используются исключительно для обработки заказов, доставки и связи по заявкам закрытого клуба.</p>' +
          '<p>Мы не передаём контактные данные третьим лицам в рекламных целях и обеспечиваем защиту информации в соответствии с применимым законодательством.</p>'
      },
      en: {
        title: 'Privacy Policy',
        html:
          '<p>SUON Water Company respects your privacy. Your name, phone number, email address, and delivery details are used solely to fulfill orders, coordinate delivery, and respond to Private Club inquiries.</p>' +
          '<p>We never sell or share personal contact data with third-party advertisers.</p>'
      },
      ua: {
        title: 'Політика конфіденційності',
        html:
          '<p>SUON Water Company поважає конфіденційність ваших персональних даних. Ім’я, телефон, електронна пошта та адреса доставки використовуються виключно для обробки замовлень, доставки та зв’язку за заявками закритого клубу.</p>' +
          '<p>Ми не передаємо контактні дані третім особам у рекламних цілях.</p>'
      }
    },
    terms: {
      ru: {
        title: 'Условия использования',
        html:
          '<p>Оформляя заказ на сайте SUON, вы подтверждаете достоверность указанных контактных данных для связи и доставки.</p>' +
          '<p>Все материалы, товарные знаки, дизайн бутылок и описания продукции принадлежат SUON Water Company. Цены и наличие лимитированных серий актуальны на момент оформления заказа.</p>'
      },
      en: {
        title: 'Terms of Use',
        html:
          '<p>By placing an order on the SUON website, you confirm that your submitted contact and delivery details are accurate.</p>' +
          '<p>All trademarks, bottle designs, and product descriptions belong to SUON Water Company. Pricing and limited-edition availability apply at checkout.</p>'
      },
      ua: {
        title: 'Умови використання',
        html:
          '<p>Оформлюючи замовлення на сайті SUON, ви підтверджуєте достовірність вказаних контактних даних для зв’язку та доставки.</p>' +
          '<p>Усі матеріали, торгові марки, дизайн пляшок та описи продукції належать SUON Water Company. Ціни та наявність лімітованих серій актуальні на момент оформлення замовлення.</p>'
      }
    }
  };
})(window);
