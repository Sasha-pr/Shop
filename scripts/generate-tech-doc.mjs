import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, '..', 'Техническое_описание_SHOP.CO.docx');

const page = { margin: { top: 720, bottom: 720, left: 850, right: 850 } };

const p = (text, extra = {}) =>
  new Paragraph({
    spacing: { after: 160, line: 276 },
    ...extra,
    children: [new TextRun({ text, font: 'Times New Roman', size: 24 })],
  });

const b = (text, extra = {}) =>
  new Paragraph({
    spacing: { after: 160, line: 276 },
    ...extra,
    children: [new TextRun({ text, font: 'Times New Roman', size: 24, bold: true })],
  });

const h1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
    children: [new TextRun({ text, font: 'Times New Roman', size: 32, bold: true })],
  });

const h2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 140 },
    children: [new TextRun({ text, font: 'Times New Roman', size: 28, bold: true })],
  });

const h3 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
    children: [new TextRun({ text, font: 'Times New Roman', size: 26, bold: true })],
  });

const li = (text) =>
  new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 80, line: 276 },
    children: [new TextRun({ text, font: 'Times New Roman', size: 24 })],
  });

const code = (text) =>
  new Paragraph({
    spacing: { after: 80 },
    children: [new TextRun({ text, font: 'Consolas', size: 20 })],
  });

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 'Times New Roman', size: 24 } },
    },
  },
  sections: [
    {
      properties: { page },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [
            new TextRun({
              text: 'ТЕХНИЧЕСКОЕ ОПИСАНИЕ ПРОЕКТА',
              bold: true,
              font: 'Times New Roman',
              size: 36,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: 'Интернет-магазин одежды SHOP.CO',
              bold: true,
              font: 'Times New Roman',
              size: 28,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [
            new TextRun({
              text: 'Документ разделён на две части: Frontend и Backend',
              italics: true,
              font: 'Times New Roman',
              size: 24,
            }),
          ],
        }),

        h1('1. Общие сведения'),
        p(
          'SHOP.CO — адаптивный клиентский интернет-магазин одежды, реализованный по макетам Figma. Это учебный frontend-прототип: пользователь может просматривать каталог, фильтровать товары, открывать карточку, складывать позиции в корзину, применять промокод и оформлять демо-заказ. Интерфейс выполнен на русском и английском языках.',
        ),
        p(
          'Отдельного серверного приложения (Node.js, PHP, база данных, платёжный шлюз) в репозитории нет. Вся предметная логика — каталог, корзина, валидация, промокод, оформление заказа — выполняется в браузере. Поэтому в настоящем документе Frontend описывает UI, маршруты и компоненты, а Backend — модели данных, правила бизнеса и то, как этот слой устроен сейчас и каким он должен стать при выносе на сервер.',
        ),

        h2('1.1. Назначение'),
        li('Демонстрация полного пользовательского сценария интернет-магазина по макету.'),
        li('Каталог с фильтрами, поиском, сортировкой и пагинацией.'),
        li('Карточка товара с галереей, выбором цвета, размера и количества.'),
        li('Корзина с пересчётом сумм, доставкой и промокодом SHOP20 (−20 %).'),
        li('Оформление заказа и демо-аккаунт с проверкой полей.'),

        h2('1.2. Стек'),
        li('React 19 (функциональные компоненты, хуки).'),
        li('Vite 8 — сборка и dev-сервер.'),
        li('JavaScript (JSX), без TypeScript.'),
        li('CSS: собственный файл App.css + Tailwind CSS 4 (подключён через Vite-плагин).'),
        li('Шрифты: DM Sans, Archivo Black (Google Fonts).'),
        li('Маршрутизация: собственный хук useRoute на hash URL (без react-router).'),

        h2('1.3. Запуск'),
        code('cd shopco-work'),
        code('npm install'),
        code('npm run dev'),
        p(
          'Приложение открывается по адресу http://localhost:5173/. Команду npm run dev нужно выполнять из папки shopco-work, где лежит package.json. Скрипты: npm run build (продакшен-сборка), npm run preview, npm run lint.',
        ),

        h2('1.4. Структура каталогов'),
        code('shopco-work/'),
        code('  public/images/     локальные фото товаров, hero и стилей'),
        code('  src/App.jsx        корневой контейнер: маршрут, фильтры, корзина'),
        code('  src/pages/         Home, Category, Product, Cart, Checkout, Account'),
        code('  src/components/    шапка, футер, карточка товара, отзыв, иконки'),
        code('  src/data/          каталог товаров и отзывы'),
        code('  src/hooks/         useRoute, useCart, useForm'),
        code('  src/utils/         фильтрация каталога, валидаторы'),
        code('  src/i18n/          словари EN/RU, провайдер языка'),

        h1('ЧАСТЬ I. FRONTEND'),
        p(
          'Frontend отвечает за визуальное соответствие макетам, адаптивную вёрстку, навигацию, формы и отображение состояния (корзина, фильтры, язык).',
        ),

        h2('2. Архитектура интерфейса'),
        p(
          'Точка входа — src/main.jsx: React монтируется в #root и оборачивается в I18nProvider. App.jsx держит глобальное состояние фильтров и поиска, читает маршрут, подключает корзину и выбирает страницу. Постоянная оболочка: Announcement (чёрная плашка 20 %), Header, контент страницы, Footer с блоком рассылки.',
        ),

        h3('2.1. Маршрутизация'),
        p(
          'Используется hash-маршрутизация. Это позволяет открывать прямые ссылки и пользоваться кнопками «Назад/Вперёд» без серверного fallback для SPA.',
        ),
        li('#/ — главная'),
        li('#/category — каталог'),
        li('#/product/:id — карточка товара'),
        li('#/cart — корзина'),
        li('#/checkout — оформление заказа'),
        li('#/account — вход / регистрация (демо)'),
        p(
          'Неизвестный путь показывает экран «Страница не найдена». Переход на якоря (новинки, бренды) выполняется через navigate("/", "id-блока") с плавной прокруткой.',
        ),

        h3('2.2. Страницы'),
        b('Главная (HomePage)'),
        p(
          'Hero-блок с заголовком, статистикой (200+ брендов, 2000+ товаров, 30 000+ клиентов) и фото пары. Полоса брендов Versace, Zara, Gucci, Prada, Calvin Klein. Секции New Arrivals и Top Selling (по 4 товара) с кнопкой View All. Блок Browse by dress style: Casual, Formal, Party, Gym — клик открывает каталог с фильтром по стилю. Карусель отзывов Our Happy Customers. Внизу — newsletter и футер.',
        ),
        b('Каталог (CategoryPage)'),
        p(
          'Хлебные крошки Home › Shop › название раздела. Слева панель фильтров (на мобильном — выдвижной drawer): категории T-shirts, Shorts, Shirts, Hoodie, Jeans; двойной ползунок цены $50–$300; 10 цветов; размеры от XX-Small до 4X-Large; стили одежды; кнопка Apply Filter. Справа сетка 3 колонки (2 на мобильном), сортировка Most Popular / цена, пагинация по 9 товаров (вид 1 2 3 … 8 9 10). Поиск из шапки сразу открывает каталог.',
        ),
        b('Карточка товара (ProductPage)'),
        p(
          'Галерея (превью + большое фото), название, рейтинг, цена со скидкой, описание, выбор цвета и размера (Small–X-Large), счётчик количества (1–10), Add to Cart. Вкладки Product Details, Rating & Reviews, FAQs. Отзывы: сетка 2×3, сортировка Latest/Oldest, кнопка фильтра, Write a Review, Load More, меню «⋯» на карточке. Блок You Might Also Like без кнопки View All.',
        ),
        b('Корзина (CartPage)'),
        p(
          'Список позиций: фото, название, размер, цвет, цена, количество, удаление. Справа Order Summary: Subtotal, Discount (−20 %) красным, Delivery Fee $15, Total, поле промокода, Go to Checkout.',
        ),
        b('Checkout и Account'),
        p(
          'Checkout: имя, email, улица, город, индекс, сумма заказа. После успешной отправки корзина очищается. Account: переключение Sign In / Sign Up, пароль не короче 6 символов. Это демонстрационные формы без реальной аутентификации.',
        ),

        h3('2.3. Компоненты'),
        li('Header — логотип SHOP.CO, меню Shop (выпадающий список стилей и категорий), On Sale, New Arrivals, Brands, поиск, RU/EN, корзина со счётчиком, аккаунт. На узком экране — гамбургер и иконка поиска.'),
        li('Footer — соцсети (Twitter, Facebook, Instagram, GitHub), колонки Company / Help / FAQ / Resources, копирайт, значки оплаты.'),
        li('ProductCard — изображение, имя, звёзды, цена, бейдж скидки.'),
        li('Stars — градиентная заливка по рейтингу (например 4.5 из 5).'),
        li('SafeImage — при ошибке загрузки серый placeholder.'),
        li('FormField — поле с aria-invalid и переводимым текстом ошибки.'),
        li('ReviewCard — звёзды, имя, галочка verified, текст, дата, кнопка «⋯».'),

        h2('3. Вёрстка и адаптив'),
        p(
          'Максимальная ширина контента 1240 px. Заголовки — Archivo Black, текст — DM Sans. Цвета: чёрный #000, фон карточек #F0EEED, акцент скидки #FF3333, звёзды #FFC633. Медиазапросы: ~900 px (планшет), 650 px (телефон). На мобильном: колонка hero, сетка товаров 2×2, фильтры в overlay, галерея товара — большое фото сверху и миниатюры в ряд, корзина и summary столбиком, newsletter на всю ширину.'),
        p(
          'Основные пользовательские действия доступны с клавиатуры: focus-visible, aria-label у иконок, aria-pressed у цветов, хлебные крошки как навигация.',
        ),

        h2('4. Интернационализация (UI)'),
        p(
          'I18nProvider хранит язык, синхронизирует document.documentElement.lang, title вкладки и localStorage (ключ shopco-lang). По умолчанию берётся язык браузера (ru / en). Словари src/i18n/en.js и ru.js. Функция t(key, vars) подставляет {from}, {n} и т.д. Для корзины используется Intl.PluralRules (1 товар / 2 товара / 5 товаров). Даты отзывов форматируются через toLocaleDateString.',
        ),

        h2('5. Состояние на стороне UI'),
        li('Фильтры каталога живут в App, чтобы их могли менять шапка, плитки стилей и футер до открытия страницы каталога.'),
        li('Поиск — контролируемый input в Header.'),
        li('Локальный UI страниц: открытый drawer фильтров, вкладка PDP, индекс фото, количество, цвет, размер, страница пагинации.'),
        li('Корзина не дублируется в App как отдельный массив: страница получает объект из useCart.'),

        h1('ЧАСТЬ II. BACKEND'),
        p(
          'В текущей поставке backend — это не HTTP-сервис, а слой предметной логики внутри клиента: модели товаров, правила фильтрации, корзина, промокоды, валидация и «персистентность» в localStorage. Ниже описано, как этот слой работает сейчас и какой контракт нужен настоящему серверу.',
        ),

        h2('6. Модель данных (каталог)'),
        p(
          'Источник истины — src/data/products.js. Товар содержит: id, name, price, oldPrice (опционально), discount, rating, image, images[] (галерея), category, color, colors[], style, gender, sizes[], pdpSizes[], related[]. Категории: T-shirts, Shorts, Shirts, Hoodie, Jeans. Стили: Casual, Formal, Party, Gym. Цвета заданы словарём colorHex. Для витрины Casual каталог дополняется клонами с nameKey, чтобы пагинация соответствовала макету (около 90 позиций стиля Casual, по 9 на страницу, 10 страниц).',
        ),
        p(
          'Отзывы: src/data/reviews.js хранит только id, rating, date. Тексты и имена авторов лежат в i18n (ключи review.* и who.*). Пользовательский отзыв с формы помечается custom: true и показывается как введён.',
        ),
        p(
          'Поиск товара: findProduct(id). Названия для UI: productTitle(t, product) с учётом nameKey у клонов.'),

        h2('7. Бизнес-правила каталога'),
        p('Модуль src/utils/catalog.js:'),
        li('DEFAULT_FILTERS: category, style, color, size, minPrice 50, maxPrice 300, sort popular, onSale false.'),
        li('PAGE_SIZE = 9.'),
        li('Фильтр: совпадение категории, стиля, цвета (основной или из colors), размера, признака распродажи (наличие oldPrice), попадание цены в диапазон, подстрока поиска по английскому имени и переводу.'),
        li('Сортировка: popular — по рейтингу, иначе по цене возрастание/убывание.'),
        li('pageNumbers строит ряд 1 2 3 … 8 9 10.'),

        h2('8. Корзина и расчёты'),
        p(
          'Хук useCart (src/hooks/useCart.js) — это фактический «сервис заказа» на клиенте.',
        ),
        li('Идентификатор строки: productId + size + color. Один артикул в двух размерах — две строки.'),
        li('Количество от 1 до MAX_QTY = 10, при повторном add количества складываются с ограничением.'),
        li('Хранение: localStorage, ключ shopco-cart. При загрузке отбрасываются строки с неизвестным productId.'),
        li('Цена всегда берётся из актуального объекта товара (в storage лежат только id, qty, size, color), чтобы суммы не устаревали.'),
        li('Доставка DELIVERY_FEE = 15, если корзина не пуста, иначе 0.'),
        li('Промокод SHOP20: скидка 20 % от subtotal, округление Math.round. Пустой код и неверный код дают ключи ошибок для перевода.'),
        li('Итого: max(0, subtotal − discount + delivery).'),
        p(
          'Операции: add, changeQty, remove, clear, applyPromo. После успешного checkout вызывается clear().',
        ),

        h2('9. Валидация (серверные правила на клиенте)'),
        p(
          'src/utils/validators.js: при успехе функция возвращает пустую строку, иначе ключ ошибки (err.required, err.email и др.). Язык сообщения выбирает i18n, а не валидатор. Хук useForm считает ошибки на каждом рендере, показывает их после blur или submit, умеет вернуть имя первого невалидного поля для фокуса.',
        ),
        li('Имя: не пусто, ≥ 2 символов, буквы Unicode, пробел, дефис, апостроф.'),
        li('Email: не пусто, шаблон local@domain.'),
        li('Улица: ≥ 5 символов.'),
        li('Город: ≥ 2 символов, только буквы.'),
        li('Индекс: 5 или 6 цифр.'),
        li('Пароль аккаунта: ≥ 6 символов.'),
        li('Отзыв: 10–500 символов, оценка 1–5.'),
        li('Промокод: не пустая строка, затем сравнение с SHOP20 без учёта регистра.'),
        p('Формы используют noValidate, чтобы браузер не показывал английские native-сообщения.'),

        h2('10. «Персистентность» и сессия'),
        li('Корзина — localStorage shopco-cart.'),
        li('Язык — localStorage shopco-lang.'),
        li('Закрытие promo-баннера, черновики отзывов, выбранный цвет/размер на PDP — только React state, после перезагрузки сбрасываются.'),
        li('Вход в аккаунт не создаёт сессию и не выдаёт токен: это имитация UI.'),

        h2('11. Что отсутствует на настоящем backend и целевой API'),
        p(
          'Для промышленной версии логику из разделов 6–10 нужно вынести на сервер. Рекомендуемый контракт REST (или аналог):',
        ),
        li('GET /api/products — список с query: category, style, color, size, minPrice, maxPrice, onSale, sort, q, page, pageSize.'),
        li('GET /api/products/:id — карточка, галерея, related, отзывы.'),
        li('POST /api/reviews — создание отзыва (после авторизации).'),
        li('GET/PUT /api/cart — корзина пользователя на сервере.'),
        li('POST /api/promo/validate — проверка промокода, расчёт скидки на сервере (клиенту нельзя доверять).'),
        li('POST /api/orders — создание заказа, расчёт delivery/tax, очистка корзины.'),
        li('POST /api/auth/login, /register — JWT или cookie-сессия.'),
        li('POST /api/newsletter — подписка.'),
        p(
          'Сервер должен: хранить товары и заказы в БД, авторизовывать пользователей, считать цены и скидки только у себя, принимать оплату (Stripe и т.п.), отдавать изображения со своего CDN. Клиент тогда станет «тонким»: UI + запросы fetch, без массива products в бандле и без секрета промокода в исходниках.',
        ),

        h2('12. Безопасность и ограничения прототипа'),
        li('Промокод и цены видны в исходном коде — это недопустимо для продакшена.'),
        li('Нет CSRF, нет защиты от повторной отправки заказа, нет антиспама на отзывы и рассылку.'),
        li('localStorage доступен любому скрипту на той же origin.'),
        li('Оплата не подключена: кнопка Place Order только валидирует форму и очищает корзину.'),
        li('Изображения — файлы из public/images (часть ассортимента). Для худи и части позиций по-прежнему могут использоваться внешние URL.'),

        h1('13. Выводы'),
        p(
          'Frontend реализует полный визуальный контур магазина SHOP.CO: адаптивные страницы, фильтры, PDP, корзина, i18n, доступность базовых контролов. Backend в проекте представлен клиентским слоем данных и правил (каталог, корзина, валидация, localStorage). Для перехода к полноценному магазину этот слой следует заменить HTTP API, базой данных и серверным пересчётом заказа, сохранив текущий React-интерфейс как клиент.',
        ),
        new Paragraph({
          spacing: { before: 400 },
          children: [
            new TextRun({
              text: 'Документ подготовлен по состоянию исходного кода в каталоге shopco-work.',
              italics: true,
              font: 'Times New Roman',
              size: 22,
            }),
          ],
        }),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
writeFileSync(out, buffer);
console.log('Wrote', out);
