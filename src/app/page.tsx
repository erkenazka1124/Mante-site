"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

interface Dish {

  name: string;
  description: string;
  fullDescription: string;
  ingredients: string[];
  price: string;
  tag: string;
  image: string;
  sauces?: string[];
  garnishes?: string[];
  fillings?: string[];
}

type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"

const DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: "monday", label: "Понедельник", short: "Пн" },
  { key: "tuesday", label: "Вторник", short: "Вт" },
  { key: "wednesday", label: "Среда", short: "Ср" },
  { key: "thursday", label: "Четверг", short: "Чт" },
  { key: "friday", label: "Пятница", short: "Пт" },
  { key: "saturday", label: "Суббота", short: "Сб" },
];
const DISH_CATALOG: Record<string, Dish> = {
  manty: {
    name: "Домашние манты",
    description: "Сочные манты на пару с говядиной и картофелем или тыквой.",
    fullDescription: "Тонкое тесто, щедрая начинка и горячий пар. Рубим вкус дома в каждый мешочек: говяжий фарш, лук, чёрный перец и нежный картофель или сладкая тыква.",
    ingredients: ["Тесто", "Говяжий фарш", "Лук", "Картофель или тыква", "Чёрный перец", "Соль"],
    price: "1 500 ₸", tag: "Хит продаж", 
    image: "manty.jpg",
    sauces: ["Без соуса", "Майонез", "Кетчуп"],
  },
  orama: {
    name: "Орама",
    description: "Паровой рулет с говядиной, тыквой и морковью.",
    fullDescription: "Нежные слои теста обнимают сочную начинку из говяжьего фарша, тыквы, моркови и лука. Тыква даёт мягкую сладость, а пар сохраняет весь сок внутри.",
    ingredients: ["Тесто", "Говяжий фарш", "Лук", "Тыква", "Морковь", "Чёрный перец", "Соль"],
    price: "1 500 ₸", tag: "На пару", image: "/orama.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез"],
  },
  brizol: {
    name: "Бризоль",
    description: "Мясной конверт в яичной оболочке со свежей начинкой.",
    fullDescription: "Тонкий слой фарша с яйцом и зеленью обжаривается до золотистого цвета, а внутри прячется свежий салат или морковь по-корейски. Сверху майонез и кетчуп, рядом огурцы и помидоры.",
    ingredients: ["Говяжий или куриный фарш", "Яйцо", "Зелень", "Свежий салат или морковь по-корейски", "Майонез", "Кетчуп", "Огурцы и помидоры", "Чёрный перец", "Соль"],
    price: "1 500 ₸", tag: "Сытно", image: "/brizol.jpg",
    garnishes: ["Пюре", "Рис", "Гречка"],
  },
  kazy: {
    name: "Қазы-қарта",
    description: "Отборная конина на жайме с картофелем, яйцом и салатом.",
    fullDescription: "Праздничный вкус казахского дастархана. Қазы и қарта из отборной конины с жировыми прослойками подаются на мягкой жайме с отварным картофелем, яйцом и свежими овощами.",
    ingredients: ["Жайма (тесто)", "Конина (қазы, қарта)", "Отварной картофель", "Отварное яйцо", "Огурцы", "Помидоры"],
    price: "1 500 ₸", tag: "Деликатес", image: "/kazy-karta.jpg",
  },
  thaiChicken: {
    name: "Курица по-тайски",
    description: "Куриное филе с овощами, рисом и пряными специями.",
    fullDescription: "Яркое блюдо с характером: сочное филе, хрустящие овощи и рассыпчатый рис, а паприка, чеснок и два вида перца дают тёплую остроту.",
    ingredients: ["Куриное филе", "Рис", "Болгарский перец", "Морковь", "Огурцы", "Чеснок", "Зелень", "Паприка", "Чёрный и красный перец", "Соль"],
    price: "1 500 ₸", tag: "Азиатский вкус", image: "/kuricapotaicki.jpg",
  },
  plov: {
    name: "Домашний плов",
    description: "Рассыпчатый плов с говядиной, зирой и чесноком.",
    fullDescription: "Золотистый рис, мягкая говядина, сладкая морковь и аромат зиры. Украшаем отварным яйцом и свежим салатом.",
    ingredients: ["Рис", "Говядина", "Морковь", "Лук", "Чеснок", "Зира", "Приправы", "Чёрный и красный перец", "Соль", "Отварное яйцо", "Свежий салат"],
    price: "1 500 ₸", tag: "Сытный обед", image: "/plov.jpg",
  },
  kuyrdak: {
    name: "Куырдак домашний",
    description: "Жаркое из говядины с картофелем и овощами.",
    fullDescription: "Сытное блюдо для настоящего аппетита: румяная говядина, картофель, болгарский перец, морковь и лук, пропитанные мясным соком.",
    ingredients: ["Говядина", "Картофель", "Лук", "Болгарский перец", "Морковь", "Перец", "Соль"],
    price: "1 500 ₸", tag: "Традиционное", image: "/Kuy.jpg",
  },
  cutlets: {
    name: "Домашние котлеты",
    description: "Сочные говяжьи котлеты с гарниром на выбор.",
    fullDescription: "Те самые котлеты из детства: говяжий фарш, чёрный хлеб для мягкости и румяная корочка. Выберите пюре, рис, гречку или тушёную капусту с морковью.",
    ingredients: ["Говяжий фарш", "Чёрный хлеб", "Яйцо", "Чёрный перец", "Соль"],
    price: "1 500 ₸", tag: "Как дома", image: "/kotlety.jpg",
    garnishes: ["Пюре", "Рис", "Гречка", "Тушёная капуста с морковью"],
  },
  spaghettiChicken: {
    name: "Спагетти с курицей",
    description: "Спагетти с куриным филе и свежими овощами.",
    fullDescription: "Лёгкое и сытное сочетание: упругие спагетти, нежное филе и яркие овощи с чесноком и пряным перцем.",
    ingredients: ["Спагетти", "Куриное филе", "Болгарский перец", "Морковь", "Огурцы", "Лук", "Чеснок", "Чёрный и красный перец", "Соль"],
    price: "1 500 ₸", tag: "Популярное", image: "/cpagetty.jpg",
  },
  lagman: {
    name: "Домашний лагман",
    description: "Лапша с густой мясной подливой и овощами.",
    fullDescription: "Согревающее блюдо с насыщенным вкусом: домашнее тесто или спагетти под густой подливой из говядины или конины с щедрой порцией овощей.",
    ingredients: ["Домашняя лапша или спагетти", "Говядина или конина", "Капуста", "Картофель", "Морковь", "Болгарский перец", "Лук", "Помидоры", "Чёрный и красный перец", "Соль"],
    price: "1 500 ₸", tag: "Популярное", image: "/lagman.jpg",
  },
  frenchChicken: {
    name: "Курица по-французски",
    description: "Запечённое куриное филе под сыром с картофелем.",
    fullDescription: "Сочное филе с луком и помидорами под румяной сырной шапкой. Кориандр и чеснок делают аромат особенно тёплым. Подаётся с картофелем.",
    ingredients: ["Куриное филе", "Сыр", "Яйцо", "Помидоры", "Лук", "Чеснок", "Кориандр", "Чёрный и красный перец", "Соль", "Картофель (гарнир)"],
    price: "1 500 ₸", tag: "Из духовки", image: "/pofrancuzcki.jpg",
  },
  pirozhki: {
    name: "Домашние пирожки",
    description: "Румяные жареные пирожки с ливером или картошкой.",
    fullDescription: "Горячие пирожки с золотистой корочкой и мягким тестом. Внутри ароматный ливер или нежная картошка.",
    ingredients: ["Тесто", "Ливер или картофель"],
    price: "300 ₸", tag: "Свежая выпечка", image: "/pirozhki.jpg",
    fillings: ["Картофель", "Ливер"],
  },
  stuffedPeppers: {
    name: "Фаршированный перец и голубцы",
    description: "Перец и голубцы с говядиной и рисом, гарнир на выбор.",
    fullDescription: "Два домашних любимца в одной тарелке: сладкий перец и мягкие капустные голубцы с сочной начинкой из говядины, риса и лука.",
    ingredients: ["Болгарский перец", "Капуста", "Говяжий фарш", "Рис", "Лук", "Перец", "Соль"],
    price: "1 400 ₸", tag: "С гарниром", 
    image: "/perecandgolubcy.jpg",
    garnishes: ["Пюре", "Гречка", "Макароны"],
  },
  nuggetsFries: {
    name: "Наггетсы с фри",
    description: "Хрустящие куриные наггетсы с фри и кетчупом.",
    fullDescription: "Филе маринуем в соевом соусе с паприкой и кориандром, окунаем в кляр и сухари и жарим до хруста. Подаётся с картофелем фри и кетчупом.",
    ingredients: ["Куриное филе", "Соевый соус", "Паприка", "Кориандр", "Перец", "Соль", "Кляр", "Панировочные сухари", "Картофель фри", "Кетчуп"],
    price: "1 500 ₸", tag: "Хрустящее", image: "/naggetcy.jpg",
  },
};
const WEEKLY_MENU: Record<DayKey, Dish[]> = {
  monday: [
    DISH_CATALOG.manty,
    DISH_CATALOG.orama,
    DISH_CATALOG.brizol,
    DISH_CATALOG.kazy,
    DISH_CATALOG.thaiChicken,
    DISH_CATALOG.plov,
  ],
  tuesday: [
    DISH_CATALOG.kuyrdak,
    DISH_CATALOG.cutlets,
    DISH_CATALOG.manty,
    DISH_CATALOG.kazy,
    DISH_CATALOG.orama,
    DISH_CATALOG.spaghettiChicken,
  ],
  wednesday: [
    DISH_CATALOG.kazy,
    DISH_CATALOG.lagman,
    DISH_CATALOG.plov,
    DISH_CATALOG.frenchChicken,
    DISH_CATALOG.manty,
    DISH_CATALOG.pirozhki,
  ],
  thursday: [
    DISH_CATALOG.stuffedPeppers,
    DISH_CATALOG.cutlets,
    DISH_CATALOG.kazy,
    DISH_CATALOG.brizol,
    DISH_CATALOG.manty,
    DISH_CATALOG.nuggetsFries,
  ],
  friday: [
    DISH_CATALOG.plov,
    DISH_CATALOG.brizol,
    DISH_CATALOG.thaiChicken,
    DISH_CATALOG.manty,
    DISH_CATALOG.kazy,
    DISH_CATALOG.frenchChicken,
  ],
  saturday: [
    DISH_CATALOG.kazy,
    DISH_CATALOG.orama,
    DISH_CATALOG.nuggetsFries,
    DISH_CATALOG.cutlets,
    DISH_CATALOG.manty,
    DISH_CATALOG.spaghettiChicken,
  ],
};

const features = [
  {
    icon: "✿",
    title: "Домашнее качество",
    description: "Готовим с заботой, как для своей семьи.",
  },
  {
    icon: "♧",
    title: "Свежие продукты",
    description: "Используем свежие ингредиенты каждый день.",
  },
  {
    icon: "◷",
    title: "Удобный заказ",
    description: "Оформляйте заказ быстро и без лишних действий.",
  },
];

const DISH_INFO: Record<string, { storage: string; fact: string }> = {
  "Домашние манты": { storage: "В холодильнике до 24 часов, разогревать на пару.", fact: "Считается, что слово «манты» родственно китайскому «маньтоу», хотя сегодня так называют булочку без начинки." },
  "Орама": { storage: "В холодильнике до 24 часов, разогревать на пару.", fact: "Название происходит от казахского «орау», то есть «заворачивать»." },
  "Бризоль": { storage: "В холодильнике до 24 часов.", fact: "Яичная оболочка схватывается за считаные минуты и помогает удержать сок внутри." },
  "Қазы-қарта": { storage: "В холодильнике при +2…+6 °C до 24 часов. Салат съесть сразу.", fact: "В конском жире больше ненасыщенных жирных кислот, чем в говяжьем." },
  "Курица по-тайски": { storage: "В холодильнике до 24 часов.", fact: "В Таиланде такие блюда обычно едят ложкой и вилкой, а не палочками." },
  "Домашний плов": { storage: "В холодильнике до 24 часов.", fact: "Узбекская культура плова внесена в список нематериального наследия ЮНЕСКО." },
  "Куырдак домашний": { storage: "В холодильнике до 24 часов.", fact: "Название связано с казахским «қуыру», то есть «жарить»." },
  "Домашние котлеты": { storage: "В холодильнике до 24 часов.", fact: "Французская côtelette изначально была куском мяса на косточке, а не из фарша." },
  "Спагетти с курицей": { storage: "В холодильнике до 24 часов.", fact: "Слово «спагетти» происходит от итальянского spago: «верёвочка»." },
  "Домашний лагман": { storage: "В холодильнике до 24 часов, лапшу лучше отдельно от подливы.", fact: "Считается, что название «лагман» происходит от китайского «ламянь»: «тянутая лапша»." },
  "Курица по-французски": { storage: "В холодильнике до 24 часов.", fact: "Прародителем блюда считают «телятину по-орловски», придуманную французским поваром." },
  "Домашние пирожки": { storage: "До суток в холодильнике, перед едой подогреть.", fact: "Слово «пирожки» часто связывают со словом «пир»." },
  "Фаршированный перец и голубцы": { storage: "В холодильнике до 24 часов.", fact: "Название «голубцы» часто связывают со словом «голубь»." },
  "Наггетсы с фри": { storage: "Лучше съесть сразу, в холодильнике до 24 часов.", fact: "Популярный рецепт наггетсов разработал в 1960-х учёный Роберт Бейкер из Корнеллского университета." },
};

export default function Home() {
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const [modalQty, setModalQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
const [cart, setCart] = useState<{ name: string; extra: string; price: number; qty: number; image?: string }[]>([]);
const [delivery, setDelivery] = useState(true);
const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const [selectedSauce, setSelectedSauce] = useState("Без соуса");
  const [selectedGarnish, setSelectedGarnish] = useState("");
  const [selectedFilling, setSelectedFilling] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);

  const [dish, setDish] = useState("Домашние манты");
  const [orderSauce, setOrderSauce] = useState("Без соуса");
  const [orderGarnish, setOrderGarnish] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
const [selectedDay, setSelectedDay] = useState<DayKey>("monday");
  const [todayFormatted, setTodayFormatted] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    const dayIndex = now.getDay(); // 0 = Вс, 1 = Пн ... 6 = Сб
    const map: DayKey[] = [
      "monday", // В воскресенье открываем Понедельник
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ];
    setSelectedDay(map[dayIndex]);

    const formatted = now.toLocaleDateString("ru-RU", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setTodayFormatted(formatted);
  }, []);
  const currentDishes = WEEKLY_MENU[selectedDay];
  const currentDayLabel =
    DAYS.find((d) => d.key === selectedDay)?.label || "Понедельник";

 const openDishModal = (item: Dish) => {
    setActiveDish(item);
    setSelectedSauce(item.sauces ? item.sauces[0] : "");
    setSelectedGarnish(item.garnishes ? item.garnishes[0] : "");
    setModalQty(1);
    setSelectedFilling(item.fillings?.[0] ?? "");
  };

  const addToCart = (item: Dish) => {
  const extra = [
  item.fillings ? selectedFilling : "",
  item.garnishes ? selectedGarnish : "",

  item.sauces ? selectedSauce : "",
].filter(Boolean).join(", ");
  const price = Number(item.price.replace(/\D/g, ""));
  setCart((prev) =>
    prev.some((i) => i.name === item.name && i.extra === extra)
      ? prev.map((i) => (i.name === item.name && i.extra === extra ? { ...i, qty: i.qty + modalQty } : i))
          : [...prev, { name: item.name, extra, price, qty: modalQty, image: item.image }]
  );
  setActiveDish(null);
};

const changeQty = (index: number, delta: number) =>
  setCart((prev) =>
    prev.map((i, n) => (n === index ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
  );


const makeOrder = () => {
  const lines = cart.map((i) => `• ${i.name}${i.extra ? ` (${i.extra})` : ""} × ${i.qty} = ${i.price * i.qty} ₸`).join("\n");
  const where = delivery ? `Доставка: ${address}` : "Самовывоз";
  const message = `Здравствуйте! Мой заказ:\n${lines}\nИтого: ${total} ₸\n${where}\nТелефон: ${phone}`;
  window.open(`https://wa.me/77073123580?text=${encodeURIComponent(message)}`, "_blank");
};
return (
  <main className={styles.page}>
    {/* HEADER */}
    <header className={styles.header}>
      <a href="#home" className={styles.logo}>
        <img src="/logo.png" alt="" className={styles.logoImg} />
        <span>
          MANTÈ
          <small>ДОМАШНЯЯ КУХНЯ</small>
        </span>
      </a>

      <nav className={styles.nav}>
          <a href="#home" className={styles.active}>Главная</a>
          <a href="#menu">Меню</a>
          <a href="#about">О нас</a>
          <a href="#order">Заказ</a>
          <a href="#contacts">Контакты</a>
        </nav>

      <div className={styles.headerActions}>
  <a href="#order" className={styles.headerButton}>Заказать</a>
  <button type="button" className={styles.cartButton} onClick={() => setCartOpen(true)}>
  Корзина{cart.length > 0 && ` (${cart.reduce((s, i) => s + i.qty, 0)})`}
</button>
</div>
    </header>

      {/* HERO */}
      <section className={styles.hero} id="home">
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <span className={styles.dot}></span>
            ДОМАШНЯЯ ЕДА С ЛЮБОВЬЮ
          </div>

          <h1>
            Вкус дома.
            <br />
            <span>Тепло в каждом</span>
            <br />
            блюде.
          </h1>

          <p className={styles.heroDescription}>
            Свежие домашние блюда, приготовленные с заботой и любовью. Вкус, к
            которому хочется возвращаться.
          </p>

          <div className={styles.heroButtons}>
            <a href="#menu" className={styles.primaryButton}>
              Смотреть меню <span>→</span>
            </a>

            <a href="#order" className={styles.secondaryButton}>
              Быстрый заказ 
            </a>
          </div>

          <div className={styles.heroNote}>
            <span>✦</span> Пн – Сб: готовим свежие блюда • Вс: выходной
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImage}></div>

          <div className={styles.imageLabel}>
            <span>01 / 03</span>
            <strong>Вкус настоящей домашней кухни</strong>
          </div>

          <div className={styles.floatingCard}>
            <span className={styles.floatingIcon}>✳️</span>
            <div>
              <strong>Приготовлено с любовью</strong>
              <small>Каждый день для вас</small>
            </div>
          </div>
        </div>
        <div className={styles.heroNumber}>M.</div>
      </section>

      {/* FEATURES */}
      <section className={styles.features} id="advantages">
        {features.map((feature) => (
          <article className={styles.feature} key={feature.title}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
            <span className={styles.featureArrow}></span>
          </article>
        ))}
      </section>

      {/* MENU */}
      <section className={styles.menuSection} id="menu">
        <div className={styles.sectionTop}>
          <div>
            <span className={styles.sectionLabel}>МЕНЮ НА НЕДЕЛЮ</span>
            <h2>
              Вкусное начинается <span>здесь.</span>
            </h2>
            <p>Нажмите на карточку блюда, чтобы посмотреть состав и выбрать соус.</p>
          </div>

          <span className={styles.menuDecoration}>MANTÈ / 2026</span>
        </div>
  {/* ПЛАШКА С ТЕКУЩЕЙ ДАТОЙ ВИЗИТА */}
{todayFormatted && (
  <div className={styles.todayBanner}>
    <span className={styles.todayDot}></span>
    <span>Сегодня: <strong>{todayFormatted}</strong></span>
  </div>
)}

{/* ЧИСТЫЕ КНОПКИ ДНЕЙ НЕДЕЛИ */}
<div className={styles.dayTabs}>
  {DAYS.map((day) => {
    const isActive = selectedDay === day.key;
    return (
      <button
        key={day.key}
        type="button"
        onClick={() => setSelectedDay(day.key)}
        className={isActive ? styles.dayTabActive : styles.dayTab}
      >
        <span className={styles.dayName}>{day.label}</span>
      </button>
    );
  })}
</div>
      
       <div className={styles.menuGrid}>
          {currentDishes.filter(Boolean).map((item) => (
            <article
              className={styles.dishCard}
              key={item.name}
              onClick={() => openDishModal(item)}
              style={{ cursor: "pointer", position: "relative", zIndex: 10 }}
            >
             <div className={styles.dishImage}>
  <img src={item.image} alt={item.name} />
  <span className={styles.dishTag}>{item.tag}</span>
</div>

              <div className={styles.dishInfo}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>

                <div className={styles.dishBottom}>
                  <strong>{item.price}</strong>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDishModal(item);
                    }}
                    aria-label={"Подробнее о " + item.name}
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.menuFooter}>
          <span>КАЖДОЕ БЛЮДО — С ЧАСТИЧКОЙ ДОМАШНЕГО ТЕПЛА</span>
          <a href="#order">Выбрать блюдо </a>
        </div>
      </section>
     
{/* ABOUT */}
<section className={styles.aboutUs} id="about">
  <span className={styles.sectionLabel}>О НАС</span>
  <h2>О нашей <span>кухне</span></h2>
<div className={styles.story}>
 <div className={styles.storyPhotos}>
  <img src="/hands.jpg" alt="Руки лепят манты" />
  <img src="/steam.jpg" alt="Манты готовятся на пару" />
</div>
<div className={styles.story}>
  <div>
    <span className={styles.sectionLabel}>СВЕЖЕЕ КАЖДЫЙ ДЕНЬ</span>
    <h3>Вчерашнее не разогреваем</h3>
    <p>Утром берём продукты, днём готовим и в тот же день доставляем.</p>
    <p>Меню меняется по дням недели, чтобы обеды не приедались.</p>
    <a href="#menu" className={styles.primaryButton}>Меню на сегодня →</a>
  </div>
  <video className={styles.storyVideo} src="/fresh.mp4" controls muted loop autoPlay playsInline />
</div>
  <div>
    <span className={styles.sectionLabel}>ГОРЯЧАЯ И ДОМАШНЯЯ</span>
    <h3>Готовим так, как для своих</h3>
    <p>Фарш для мантов и котлет крутим сами. Тесто замешиваем и раскатываем вручную.</p>
    <p>Начинаем готовить утром, в день доставки. Перед отправкой упаковываем блюда горячими в закрытые контейнеры.</p>
    <a href="#menu" className={styles.primaryButton}>Смотреть меню →</a>
  </div>
</div>
<p>Сочные манты, қазы-қарта, қуырдақ и домашние обеды с гарнирами на выбор. Меню меняется по дням недели, чтобы обеды не приедались.</p>

  <div className={styles.tiles}>
    {[
      { icon: "🕘", title: "09:00–18:00", text: "Пн–Сб. Воскресенье выходной", color: "#ffd84d" },
      { icon: "🚗", title: "Доставка", text: "По Астане", color: "#6fd3ff" },
    ].map((t) => (
      <div key={t.title} className={styles.tile}>
        <span>{t.icon}</span>
        <h3>{t.title}</h3>
        <p>{t.text}</p>
      </div>
    ))}
  </div>

  <div className={styles.socials}>
    <a className={styles.instaCard} href="https://instagram.com/ВАШ_АККАУНТ" target="_blank" rel="noreferrer">
      <span>📸</span>
      <div><b>Мы в Instagram</b><small>@ВАШ_АККАУНТ: фото блюд и меню</small></div>
    </a>
    <a className={styles.waCard} href="https://wa.me/77073123580" target="_blank" rel="noreferrer">
      <span>💬</span>
      <div><b>Написать в WhatsApp</b><small>Подробности и заказ</small></div>
    </a>
  </div>
</section>

      {/* ORDER */}
<section className={styles.orderWays} id="order">
  <span className={styles.sectionLabel}>КАК ЗАКАЗАТЬ</span>
  <h2>Два простых способа</h2>
  <div className={styles.wayGrid}>
    <div className={styles.way}>
      <h3>1. Через корзину на сайте</h3>
      <p>Выберите блюда в меню и добавьте их в корзину. Откройте корзину вверху, укажите адрес и телефон и нажмите «Заказать». Готовый заказ откроется в WhatsApp, останется его отправить.</p>
      <button type="button" className={styles.primaryButton} onClick={() => setCartOpen(true)}>Открыть корзину</button>
    </div>
    <div className={styles.way}>
      <h3>2. Напрямую в WhatsApp</h3>
      <p>Напишите нам, какие блюда и сколько порций вы хотите, ваш адрес и удобное время. Мы ответим и подтвердим заказ.</p>
      <a className={styles.primaryButton} href="https://wa.me/77073123580" target="_blank" rel="noreferrer">Написать нам</a>
    </div>
  </div>
</section>

<section className={styles.appBlock}>
  <div>
    <h2>Скачайте наше приложение</h2>
    <p><b>Android:</b> в Chrome нажмите ⋮ → «Добавить на главный экран».</p>
    <p><b>iPhone:</b> в Safari нажмите «Поделиться» → «На экран „Домой“».</p>
  </div>
  <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://https://mante-site.vercel.app/" alt="QR-код сайта" />
</section>

      {/* FOOTER */}
      <footer className={styles.footer} id="contacts">
        <div className={styles.footerMain}>
          <a href="#home" className={styles.logo}>
            <span className={styles.logoIcon}>✳️</span>
            <span>
              MANTÈ
              <small>ДОМАШНЯЯ КУХНЯ</small>
            </span>
          </a>

          <p>Домашний вкус, который объединяет. Пн–Сб, Вс — выходной.</p>

          <a href="#order" className={styles.footerButton}>
            Сделать заказ 
          </a>
        </div>

        <div className={styles.footerBottom}>
          <span>© 2026 MANTÈ. Все права защищены.</span>
          <span>Сделано с любовью ✳️</span>
          <a href="#home">НАВЕРХ ↑</a>
        </div>
      </footer>

   {activeDish && (
  <div className={styles.modalOverlay} onClick={() => setActiveDish(null)}>
    <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
      <button type="button" className={styles.closeBtn} onClick={() => setActiveDish(null)} aria-label="Закрыть">✕</button>

     <div className={styles.sheetPhoto}>
  <img src={activeDish.image} alt={activeDish.name} />
</div>

      <div className={styles.sheetBody}>
        <span className={styles.modalTag}>{activeDish.tag}</span>
        <h3 className={styles.sheetTitle}>{activeDish.name}</h3>
        <div className={styles.sheetPrice}>{activeDish.price}</div>
        <p className={styles.modalFullDesc}>{activeDish.fullDescription}</p>

        <h4 className={styles.sheetLabel}>Состав</h4>
        <div className={styles.ingredientTags}>
          {activeDish.ingredients.map((x) => <span key={x} className={styles.ingredientPill}>{x}</span>)}
        </div>

        <div className={styles.infoBox}>
          <h4>❄️ Как хранить</h4>
          <p>{DISH_INFO[activeDish.name.trim()]?.storage}</p>
        </div>
        <div className={styles.factBox}>
          <h4>✨ Интересный факт</h4>
          <p>{DISH_INFO[activeDish.name.trim()]?.fact}</p>
        </div>

        {[
        { title: "Начинка", list: activeDish.fillings, value: selectedFilling, set: setSelectedFilling },
          { title: "Гарнир", list: activeDish.garnishes, value: selectedGarnish, set: setSelectedGarnish },
          { title: "Соус", list: activeDish.sauces, value: selectedSauce, set: setSelectedSauce },
        ].map((g) => g.list && (
          <div key={g.title}>
            <h4 className={styles.sheetLabel}>{g.title}</h4>
            <div className={styles.optionList}>
              {g.list.map((o) => (
                <button key={o} type="button" onClick={() => g.set(o)} className={g.value === o ? styles.optionBtnActive : styles.optionBtn}>{o}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.sheetBar}>
        <div className={styles.quantity}>
          <button type="button" onClick={() => setModalQty(Math.max(1, modalQty - 1))}>−</button>
          <span>{modalQty}</span>
          <button type="button" onClick={() => setModalQty(modalQty + 1)}>+</button>
        </div>
        <button type="button" className={styles.sheetAdd} onClick={() => addToCart(activeDish)}>
          В корзину · {Number(activeDish.price.replace(/\D/g, "")) * modalQty} ₸
        </button>
      </div>
    </div>
  </div>
)}

{cart.length > 0 && !activeDish && (
  <a href="#order" className={styles.primaryButton} style={{ position: "fixed", right: 16, bottom: 16, zIndex: 900 }}>
    Корзина: {cart.reduce((s, i) => s + i.qty, 0)} шт. · {total} ₸
  </a>
)}

{cartOpen && (
  <div className={styles.drawerBack} onClick={() => setCartOpen(false)}>
    <form className={`${styles.orderForm} ${styles.drawer}`} onClick={(e) => e.stopPropagation()}
      onSubmit={(e) => { e.preventDefault(); if (cart.length) makeOrder(); }}>
      <div className={styles.cartHead}>
        <h3>Мой заказ</h3>
        <button type="button" onClick={() => setCart([])} aria-label="Очистить">🗑</button>
        <button type="button" onClick={() => setCartOpen(false)} aria-label="Закрыть">✕</button>
      </div>
      <div className={styles.tabs}>
        <button type="button" className={delivery ? styles.tabOn : ""} onClick={() => setDelivery(true)}>Доставка</button>
        <button type="button" className={!delivery ? styles.tabOn : ""} onClick={() => setDelivery(false)}>Самовывоз</button>
      </div>
      {delivery && <input placeholder="📍 Адрес доставки" value={address} onChange={(e) => setAddress(e.target.value)} required />}

      {cart.length === 0 && <p>Корзина пока пустая.</p>}
      {cart.map((i, n) => (
        <div key={i.name + i.extra} className={styles.cartRow}>
          <img src={i.image} alt={i.name} />
          <div>
            <p><b>{i.name}</b><br />{i.extra}<br />{i.price * i.qty} ₸</p>
          </div>
          <div className={styles.quantity}>
            <button type="button" onClick={() => changeQty(n, -1)}>−</button>
            <span>{i.qty}</span>
            <button type="button" onClick={() => changeQty(n, 1)}>+</button>
          </div>
        </div>
      ))}

      <h4>Дополните свой заказ</h4>
      <div className={styles.extras}>
        {Object.values(DISH_CATALOG).filter((d) => !cart.some((i) => i.name === d.name)).slice(0, 6).map((d) => (
          <button type="button" key={d.name} onClick={() => { setCartOpen(false); openDishModal(d); }}>
            <img src={d.image} alt="" /><span>{d.name}</span><b>{d.price}</b>
          </button>
        ))}
      </div>

      <input type="tel" placeholder="Номер телефона" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      <button type="submit" className={styles.submitButton} disabled={!cart.length}>
        <span>Оформить заказ</span><span>{total} ₸</span>
      </button>
    </form>
  </div>
)}

<button type="button" className={styles.helpButton} onClick={() => setHelpOpen(!helpOpen)} aria-label="Помощь">?</button>
{helpOpen && (
  <div className={styles.helpBox}>
    <b>Как заказать</b>
    <ol>
      <li>Выберите день недели в меню.</li>
      <li>Нажмите на блюдо и добавьте его в корзину.</li>
      <li>Нажмите «Корзина» вверху.</li>
      <li>Укажите адрес и телефон, нажмите «Заказать».</li>
      <li>Отправьте сообщение в WhatsApp.</li>
    </ol>
  </div>
)}
    </main>
  );
}
