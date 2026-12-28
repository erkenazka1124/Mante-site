"use client";

import { useState } from "react";
import s from "./OrderForm.module.css";

type Item = { name: string; extra: string; price: number; qty: number };
type Props = { cart: Item[]; total: number; changeQty: (index: number, delta: number) => void };

export default function OrderForm({ cart, total, changeQty }: Props) {
  const [place, setPlace] = useState<"home" | "work">("home");
  const [f, setF] = useState({ name: "", phone: "", address: "", entrance: "", floor: "", flat: "" });
  const free = total >= 3000;

  const field = (key: keyof typeof f, label: string, required = true, type = "text") => (
    <input type={type} placeholder={label} required={required} value={f[key]}
      onChange={(e) => setF({ ...f, [key]: e.target.value })} />
  );

  const send = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!cart.length) return;
    const lines = cart.map((i) => `• ${i.name}${i.extra ? ` (${i.extra})` : ""} × ${i.qty} = ${i.price * i.qty} ₸`);
    const where = place === "work"
      ? [`Работа: ${f.address}`]
      : [`Дом: ${f.address}`, `Подъезд: ${f.entrance || "-"}, этаж: ${f.floor || "-"}, кв: ${f.flat || "-"}`];
    const message = [
      "Здравствуйте! Мой заказ:", ...lines,
      `Сумма блюд: ${total} ₸`,
      free ? "Доставка: бесплатная" : "Доставка: платная, прошу сообщить сумму",
      `Имя: ${f.name}`, `Телефон: ${f.phone}`, ...where,
    ].join("\n");
    window.open(`https://wa.me/77073123580?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className={s.wrap} id="checkout">
        <div className={s.head}>
  <small>ОФОРМЛЕНИЕ ЗАКАЗА</small>
  <h2>Почти <span>готово</span> 🍽</h2>
</div>
      <div className={s.box}>
        <h3>Ваша корзина</h3>
        {!cart.length && <p>Пока пусто. <a href="#menu">Выберите блюдо →</a></p>}
        {cart.map((i, n) => (
          <div key={i.name + i.extra} className={s.row}>
            <span><b>{i.name}</b> {i.extra && `(${i.extra})`}<br />{i.price * i.qty} ₸</span>
            <button type="button" onClick={() => changeQty(n, -1)}>−</button>
            {i.qty}
            <button type="button" onClick={() => changeQty(n, 1)}>+</button>
          </div>
        ))}
      </div>



      <form className={s.box} onSubmit={send}>
        <h3>Данные для доставки</h3>
        {field("name", "Ваше имя")}
        {field("phone", "Номер телефона", true, "tel")}
        <div className={s.tabs}>
          <button type="button" className={place === "home" ? s.on : ""} onClick={() => setPlace("home")}>🏠 Дом</button>
          <button type="button" className={place === "work" ? s.on : ""} onClick={() => setPlace("work")}>💼 Работа</button>
        </div>
        {field("address", "Адрес: улица, дом")}
        {place === "home" && (
          <div className={s.three}>
            {field("entrance", "Подъезд", false)}
            {field("floor", "Этаж", false)}
            {field("flat", "Кв.", false)}
          </div>
        )}

        <div className={s.total}><span>Итого за блюда</span><b>{total} ₸</b></div>
        {cart.length > 0 && (
          <p>{free ? "🚗 Доставка бесплатная" : "🚗 Доставка платная (заказ меньше 3000 ₸). Сумму согласуем с вами в WhatsApp."}</p>
        )}
        <button type="submit" className={s.send} disabled={!cart.length}>Отправить в WhatsApp</button>
      </form>
    </section>
  );
}