"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

interface Dish {

  name: string;
  description: string;
  fullDescription: string;
  ingredients: string[];
  weight: string;
  price: string;
  tag: string;
  image: string;
  sauces?: string[];
  garnishes?: string[];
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
    description: "Сочные манты с говяжьим фаршом и луком на пару.",
    fullDescription:
      "Настоящие домашние манты, приготовленные вручную по традиционному рецепту. Тончайшее эластичное тесто удерживает внутри весь ароматный мясной сок. Для начинки мы используем только свежий говяжий фарш, сладкий репчатый лук и щепотку душистого черного перца. Готовим строго на пару перед отправкой.",
    ingredients: ["Мука высшего сорта", "Говяжий фарш", "Лук репчатый", "Черный перец", "Соль", "Специи"],
    weight: "5 шт. (450 г)",
    price: "1 500 ₸",
    tag: "Хит продаж",
    image: "/manty.jpg",
    sauces: ["Без соуса", "Майонез", "Кетчуп",],
  },
  orama: {
    name: "Орама ",
    description: "Нежный паровой рулет с мясной и овощной начинкой.",
    fullDescription:
      "Аппетитный домашний рулет из тонко раскатанного теста, приготовленный на пару. Внутри — сочная начинка из рубленого мяса, картофеля, моркови и сладкого лука со специями. Подается горячим, идеально сочетается со сметаной или томатным соусом.",
    ingredients: ["Тонкое тесто", "Говядина", "Картофель", "Лук репчатый", "Морковь", "Специи"],
    weight: "400 г",
    price: "1 500 ₸",
    tag: "На пару",
    image: "/orama.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез"],
  },
  brizol: {
    name: "Бризоль",
    description: "Нежный куриный фарш в аппетитной яичной оболочке. Золотистый снаружи, сочный внутри — идеальный выбор для сытного обеда!» .",
    fullDescription:
      "Нежный и сочный бризоль, приготовленный из свежего куриного фарша и яиц. Тонкий слой ароматного куриного мяса обжаривается в яичной смеси до красивой золотистой корочки, сохраняя внутри мягкость и сочность. Блюдо отличается нежной текстурой, приятным домашним вкусом и аппетитным ароматом.",
    ingredients: ["Яйцо куриное", "Говяжий фарш", "Лук", "Чеснок", "Зелень", "Специи"],
    weight: "2 шт. (350 г)",
    price: "1 500 ₸",
    tag: "Сытно",
    image: "/brizol.jpg",
  },
  kazy: {
    name: "Қазы-қарта",
    description: "Традиционный деликатес из отборной конины.",
    fullDescription:
      "Настоящий казахский деликатес, приготовленный по традиционной технологии. Нежное, ароматное мясо конины, томленое до идеальной мягкости. Подается нарезанным аккуратными ломтиками.",
    ingredients: ["Конина (қазы, қарта)", "Яйцо", "Огурец", "Помидор", "Картофель","Черный перец", "Соль", ],
    weight: "400 г",
    price: "1 500 ₸",
    tag: "Деликатес",
    image: "/kazy-karta.jpg",
  },
  thaiChicken: {
    name: "Курица по-тайски",
    description: "Нежное куриное филе с овощами в пикантном соусе.",
    fullDescription:
      "Сочные кусочки куриного филе, обжаренные на сильном огне с хрустящим болгарским перцем, луком и морковью в ароматном кисло-сладком тайском соусе с кунжутом.",
    ingredients: ["Куриное филе", "Болгарский перец", "Морковь", "Соевый соус", "Чеснок", "Кунжут"],
    weight: "380 г",
    price: "1 500 ₸",
    tag: "Азиатский вкус",
    image: "/kuricapotaicki.jpg",
    sauces: ["Без соуса", "Острый соус", "Майонез", "Кетчуп"],
  },
  plov: {
    name: "Домашний плов",
    description: "Рассыпчатый плов с нежной говядиной и сладкой морковью.",
    fullDescription:
      "Ароматный рассыпчатый плов, приготовленный в казане с крупными кусочками мягкой говядины, золотистой морковью, нутом, чесноком и настоящей зирой.",
    ingredients: ["Рис лазер", "Говядина", "Морковь", "Лук репчатый", "Зира", "Чеснок", "Растительное масло"],
    weight: "450 г",
    price: "1 500 ₸",
    tag: "Сытный обед",
    image: "/plov.jpg",
    sauces: ["Без соуса", "Салат Ачичук", "Кетчуп", "Майонез"],
  },
  kuyrdak: {
    name: "Куырдак домашний",
    description: "Жаркое из свежего мяса, субпродуктов и золотистого картофеля.",
    fullDescription:
      "Традиционное сытное жаркое из нежного мяса, печени, сердца и обжаренного до румяной корочки картофеля с луком и душистыми специями. Готовится перед самой подачей.",
    ingredients: ["Мясо", "Печень", "Сердце", "Картофель", "Лук репчатый", "Черный перец", "Соль"],
    weight: "420 г",
    price: "1 500 ₸",
    tag: "Традиционное",
    image: "/Kuy.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез"],
  },
  cutlets: {
    name: "Домашние котлеты",
    description: "Пышные сочные котлеты из говяжьего фарша с гарниром.",
    fullDescription:
      "Мягкие, сочные домашние котлеты из свежего говяжьего фарша с добавлением лука и специй, обжаренные до аппетитной корочки и доведенные до нежности на пару.",
    ingredients: ["Говяжий фарш", "Лук репчатый", "Яйцо", "Сухари панировочные", "Специи"],
    weight: "2 котлеты + гарнир (400 г)",
    price: "1 500 ₸",
    tag: "Как дома",
    image: "/kotlety.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез", "Сметана"],
  },
  spaghettiChicken: {
    name: "Спагетти с курицей",
    description: "Спагетти с нежным куриным филе в ароматном соусе.",
    fullDescription:
      "Классические спагетти аль денте с обжаренными кусочками сочного куриного филе, легким сливочно-чесночным соусом и ароматными травами.",
    ingredients: ["Спагетти", "Куриное филе", "Сливки", "Чеснок", "Сыр", "Специи"],
    weight: "400 г",
    price: "1 500 ₸",
    tag: "Популярное",
    image: "/cpagetty.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез", "Сырный соус"],
  },
  lagman: {
    name: "Домашний лагман",
    description: "Ароматный лагман с тянутой лапшой, мясом и овощами.",
    fullDescription:
      "Насыщенный домашний лагман с упругой лапшой, вытянутой вручную, и густой ароматной подливой из нежной говядины, болгарского перца, сельдерея и спелых томатов.",
    ingredients: ["Домашняя лапша", "Говядина", "Болгарский перец", "Пекинская капуста", "Томаты", "Чеснок"],
    weight: "450 г",
    price: "1 500 ₸",
    tag: "Популярное",
    image: "/lagman.jpg",
    sauces: ["Без соуса", "Острый лазджан", "Майонез"],
  },
  frenchChicken: {
    name: "Курица по-французски",
    description: "Запеченное куриное филе с картофелем под сырной шапкой.",
    fullDescription:
      "Сочное куриное филе, запеченное в духовке слоями с нежным картофелем, кольцами лука, спелыми томатами и румяной шапкой из расплавленного сыра.",
    ingredients: ["Куриное филе", "Картофель", "Сыр", "Томаты", "Лук", "Майонез", "Специи"],
    weight: "400 г",
    price: "1 500 ₸",
    tag: "Из духовки",
    image: "/pofrancuzcki.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез", "Чесночный соус"],
  },
  pirozhki: {
    name: "Домашние пирожки",
    description: "Румяная пышная выпечка с домашней начинкой.",
    fullDescription:
      "Мягкие, воздушные домашние пирожки из дрожжевого теста с золотистой корочкой и щедрой начинкой из нежного картофельного пюре с жареным луком и зеленью.",
    ingredients: ["Дрожжевое тесто", "Картофель", "Жареный лук", "Укроп", "Растительное масло"],
    weight: "4 шт. (360 г)",
    price: "300 ₸",
    tag: "Свежая выпечка",
    image: "pirozhki.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез", "Сметана"],
  },
 stuffedPeppers: {
    name: "Фаршированный перец и голубцы",
    description: "Сладкий перец и нежные голубцы с мясом и гарниром на выбор.",
    fullDescription:
      "Домашнее ассорти: сочный сладкий болгарский перец и нежные капустные голубцы с начинкой из говяжьего фарша, риса и овощей, тушенные в ароматной томатно-сметанной подливе. Подаются с гарниром на ваш выбор: пюре, гречка или рис.",
    ingredients: ["Болгарский перец", "Капуста", "Говяжий фарш", "Рис", "Морковь", "Лук", "Томатная подлива"],
    weight: "450 г",
    price: "1 400 ₸",
    tag: "С гарниром",
    image: "perecandgolubcy.jpg", 
    sauces: ["Без соуса", "Сметана", "Майонез", "Кетчуп"],
    garnishes: ["Пюре", "Гречка", "Рис"],
  },
  nuggetsFries: {
    name: "Наггетсы с фри",
    description: "Хрустящие куриные наггетсы с золотистым картофелем фри.",
    fullDescription:
      "Нежное куриное филе в хрустящей золотистой панировке вместе с порцией горячего, румяного картофеля фри. Идеально с кетчупом или сырным соусом.",
    ingredients: ["Куриное филе", "Панировка", "Картофель фри", "Соль", "Специи"],
    weight: "350 г",
    price: "1 500 ₸",
    tag: "Хрустящее",
    image: "/naggetcy.jpg",
    sauces: ["Без соуса", "Кетчуп", "Майонез", "Сырный соус"],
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

export default function Home() {
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const [modalQty, setModalQty] = useState(1);
const [cart, setCart] = useState<{ name: string; extra: string; price: number; qty: number }[]>([]);
const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const [selectedSauce, setSelectedSauce] = useState("Без соуса");
  const [selectedGarnish, setSelectedGarnish] = useState("");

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
  };

  const addToCart = (item: Dish) => {
  const extra = [item.garnishes ? selectedGarnish : "", item.sauces ? selectedSauce : ""].filter(Boolean).join(", ");
  const price = Number(item.price.replace(/\D/g, ""));
  setCart((prev) =>
    prev.some((i) => i.name === item.name && i.extra === extra)
      ? prev.map((i) => (i.name === item.name && i.extra === extra ? { ...i, qty: i.qty + modalQty } : i))
      : [...prev, { name: item.name, extra, price, qty: modalQty }]
  );
  setActiveDish(null);
};

  const handleSelectForOrder = (
    itemName: string,
    sauceName: string,
    garnishName = ""
  ) => {
    setDish(itemName);
    setOrderSauce(sauceName);
    setOrderGarnish(garnishName);
    setActiveDish(null);
    document.getElementById("order")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const makeOrder = () => {
    const garnishLine = orderGarnish ? `\nГарнир: ${orderGarnish}`: "";
    const message = `Здравствуйте! Хочу заказать (${currentDayLabel}):
Блюдо: ${dish}${garnishLine}
Соус: ${orderSauce}
Количество: ${quantity}
Адрес: ${address}
Телефон: ${phone}`;

    const whatsappNumber = "77073123580";

    window.open(
      `https://wa.me{whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };
return (
    <main className={styles.page}>
      {/* HEADER */}
      <header className={styles.header}>
        <a href="#home" className={styles.logo}>
          <span className={styles.logoIcon}>✳️</span>
          <span>
            MANTE
            <small>ДОМАШНЯЯ КУХНЯ</small>
          </span>
        </a>

        <nav className={styles.nav}>
          <a href="#home" className={styles.active}>Главная</a>
          <a href="#menu">Меню</a>
          <a href="#advantages">Преимущества</a>
          <a href="#order">Заказ</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <a href="#order" className={styles.headerButton}>
          Заказать <span>↗️</span>
        </a>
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
              Быстрый заказ ↗️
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
            <span className={styles.featureArrow}>↗️</span>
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

          <span className={styles.menuDecoration}>MANTE / 2026</span>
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
          <a href="#order">Выбрать блюдо ↗️</a>
        </div>
      </section>
      {/* ABOUT */}
      <section className={styles.about}>
        <div className={styles.aboutVisual}>
          <div className={styles.aboutImage}></div>
          <span className={styles.aboutStamp}>MADE WITH LOVE ✳️</span>
        </div>

        <div className={styles.aboutContent}>
          <span className={styles.sectionLabel}>НАША ФИЛОСОФИЯ</span>
          <h2>
            Не просто еда.
            <br />
            <span>А вкус дома.</span>
          </h2>
          <p>
            Мы верим, что хорошая еда начинается с качественных продуктов,
            внимания к деталям и искренней заботы.
          </p>
          <p>
            Именно поэтому мы готовим домашние блюда, которые дарят уют и
            напоминают о самых тёплых моментах.
          </p>
          <a href="#menu" className={styles.textLink}>
            Познакомиться с меню <span>→</span>
          </a>
        </div>
      </section>

      {/* ORDER */}
      <section className={styles.orderSection} id="order">
        <div className={styles.orderIntro}>
          <span className={styles.sectionLabel}>БЫСТРО И УДОБНО</span>
          <h2>
            Ваш заказ —
            <br />
            <span>всего в пару шагов.</span>
          </h2>
          <p>
            Выберите блюдо, укажите соус, оставьте контактные данные и
            отправьте заявку через WhatsApp.
          </p>

          <div className={styles.orderSteps}>
            <span>01 — Выбираете день и блюдо</span>
            <span>02 — Указываете соус и адрес</span>
            <span>03 — Отправляете заявку</span>
          </div>
        </div>

        <form
          className={styles.orderForm}
          onSubmit={(e) => {
            e.preventDefault();
            if (!address.trim() || !phone.trim()) return;
            makeOrder();
          }}
        >
          <h3>
            Оформить заказ <span>✳️</span>
          </h3>
          <p>День меню: {currentDayLabel}</p>

          <label htmlFor="dish">Выберите блюдо</label>
          <select
            id="dish"
            value={dish}
            onChange={(e) => setDish(e.target.value)}
          >
            {Object.values(DISH_CATALOG).map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} — {item.price}
              </option>
            ))}
          </select>

          <label htmlFor="sauce">Выберите соус</label>
          <select
            id="sauce"
            value={orderSauce}
            onChange={(e) => setOrderSauce(e.target.value)}
          >
            <option value="Без соуса">Без соуса</option>
            <option value="Кетчуп">Кетчуп</option>
            <option value="Майонез">Майонез</option>
            <option value="Чесночный соус">Чесночный соус</option>
            <option value="Сметана">Сметана</option>
            <option value="Сырный соус">Сырный соус</option>
          </select>

          <label htmlFor="quantity">Количество порций</label>
          <div className={styles.quantity}>
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>

          <label htmlFor="address">Адрес доставки</label>
          <input
            id="address"
            type="text"
            placeholder="Укажите ваш адрес"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label htmlFor="phone">Номер телефона</label>
          <input
            id="phone"
            type="tel"
            placeholder="+7 (_) _--"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <button type="submit" className={styles.submitButton}>
            Отправить заказ <span>↗️</span>
          </button>

          <small className={styles.formNote}>
            Нажимая кнопку, вы перейдёте в WhatsApp для отправки заявки.
          </small>
        </form>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer} id="contacts">
        <div className={styles.footerMain}>
          <a href="#home" className={styles.logo}>
            <span className={styles.logoIcon}>✳️</span>
            <span>
              MANTE
              <small>ДОМАШНЯЯ КУХНЯ</small>
            </span>
          </a>

          <p>Домашний вкус, который объединяет. Пн–Сб, Вс — выходной.</p>

          <a href="#order" className={styles.footerButton}>
            Сделать заказ ↗️
          </a>
        </div>

        <div className={styles.footerBottom}>
          <span>© 2026 MANTE. Все права защищены.</span>
          <span>Сделано с любовью ✳️</span>
          <a href="#home">НАВЕРХ ↑</a>
        </div>
      </footer>

   {activeDish && (
        <div
          onClick={() => setActiveDish(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 1000 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#090E13", color: "#cbd5e1", padding: "20px", borderRadius: "16px", width: "100%", maxWidth: "440px", maxHeight: "90vh", overflowY: "auto" }}
          >
            <button type="button" onClick={() => setActiveDish(null)} style={{ display: "block", marginLeft: "auto", marginBottom: "8px" }}>
              ✕
            </button>
            <img src={activeDish.image} alt={activeDish.name} style={{ width: "100%", borderRadius: "12px" }} />
            <h3>{activeDish.name}</h3>
            <p>{activeDish.fullDescription}</p>
            <p>Состав: {activeDish.ingredients.join(", ")}</p>
            <p>Вес: {activeDish.weight}</p>

            {activeDish.garnishes && (
              <div style={{ marginBottom: "18px" }}>
                <h4 style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", marginBottom: "8px" }}>
                  Выберите гарнир:
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {activeDish.garnishes.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSelectedGarnish(g)}
                      style={{
                        padding: "8px 14px",
                        borderRadius: "10px",
                        fontSize: "13px",
                        cursor: "pointer",
                        background: selectedGarnish === g ? "rgba(212, 225, 87, 0.2)" : "#16202a",
                        border: selectedGarnish === g ? "1px solid #d4e157" : "1px solid #283645",
                        color: selectedGarnish === g ? "#d4e157" : "#cbd5e1",
                        fontWeight: selectedGarnish === g ? 700 : 400,
                      }}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Выбор соуса (только для мантов и орамы) */}
            {activeDish.sauces && (
              <div style={{ marginBottom: "18px" }}>
                <h4 style={{ fontSize: "12px", textTransform: "uppercase", color: "#94a3b8", marginBottom: "8px" }}>
                  Выберите соус:
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {activeDish.sauces.map((sauce) => (
                    <button
                      key={sauce}
                      type="button"
                      onClick={() => setSelectedSauce(sauce)}
                      style={{
                        padding: "8px 14px",
                        borderRadius: "10px",
                        fontSize: "13px",
                        cursor: "pointer",
                        background: selectedSauce === sauce ? "rgba(212, 225, 87, 0.2)" : "#16202a",
                        border: selectedSauce === sauce ? "1px solid #d4e157" : "1px solid #283645",
                        color: selectedSauce === sauce ? "#d4e157" : "#cbd5e1",
                        fontWeight: selectedSauce === sauce ? 700 : 400,
                      }}
                    >
                      {sauce}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                handleSelectForOrder(activeDish.name, selectedSauce, selectedGarnish)
              }
              style={{
                width: "100%",
                padding: "14px",
                backgroundColor: "#d4e157",
                color: "#090E13",
                fontWeight: 700,
                border: "none",
                borderRadius: "12px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Заказать за {activeDish.price} ↗️
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
