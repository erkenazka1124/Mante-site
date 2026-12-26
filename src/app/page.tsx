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
    setModalQty(1);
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

const changeQty = (index: number, delta: number) =>
  setCart((prev) =>
    prev.map((i, n) => (n === index ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
  );


 const makeOrder = () => {
  const lines = cart.map((i) => `• ${i.name}${i.extra ? ` (${i.extra})` : ""} × ${i.qty} = ${i.price * i.qty} ₸`).join("\n");
  const message = `Здравствуйте! Хочу заказать (${currentDayLabel}):\n${lines}\nИтого: ${total} ₸\nАдрес: ${address}\nТелефон: ${phone}`;
  window.open(`https://wa.me/77073123580?text=${encodeURIComponent(message)}`, "_blank");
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
                <img className={styles.photoBack} src={item.image} alt="" />
<img className={styles.photoFront} src={item.image} alt={item.name} />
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
           if (!cart.length || !address.trim() || !phone.trim()) return;
            makeOrder();
          }}
        >
          <h3>
            Оформить заказ <span>✳️</span>
          </h3>
          <p>День меню: {currentDayLabel}</p>
{cart.length === 0 && <p>Корзина пуста. Выберите блюдо в меню.</p>}
{cart.map((i, n) => (
  <div key={i.name + i.extra}>
    <p>{i.name} {i.extra && `(${i.extra})`}: {i.price * i.qty} ₸</p>
    <div className={styles.quantity}>
      <button type="button" onClick={() => changeQty(n, -1)}>−</button>
      <span>{i.qty}</span>
      <button type="button" onClick={() => changeQty(n, 1)}>+</button>
    </div>
  </div>
))}
<h3>Итого: {total} ₸</h3>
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
  <div className={styles.modalOverlay} onClick={() => setActiveDish(null)}>
    <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
      <button type="button" className={styles.closeBtn} onClick={() => setActiveDish(null)} aria-label="Закрыть">✕</button>

      <div className={styles.sheetPhoto}>
        <img className={styles.photoBack} src={activeDish.image} alt="" />
        <img className={styles.photoFront} src={activeDish.image} alt={activeDish.name} />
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
    </main>
  );
}
