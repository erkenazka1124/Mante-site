"use client";

import { useState } from "react";

const STEPS = [
  ["📅 Выберите день", "Откройте меню и нажмите на день недели."],
  ["🍽 Выберите блюдо", "Нажмите на карточку: там фото, состав и цена. Выберите добавки и количество."],
  ["🛒 Проверьте корзину", "Нажмите «Корзина» вверху, затем «Оформить заказ»."],
  ["📝 Заполните данные", "Имя и телефон. Для дома: адрес, подъезд, этаж, квартира. Для работы: только адрес."],
  ["💬 Отправьте заказ", "Откроется WhatsApp с готовым сообщением, нажмите «Отправить»."],
  ["🚗 Доставка", "От 3000 ₸ бесплатно. Если заказ меньше, сумму доставки сообщим в WhatsApp."],
];

export default function HelpButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-label="Помощь"
        style={{ position: "fixed", right: 20, bottom: 20, width: 52, height: 52, borderRadius: "50%", border: 0, background: "#b6f15b", color: "#151712", fontSize: 26, fontWeight: 800, cursor: "pointer", zIndex: 900 }}>
        {open ? "✕" : "?"}
      </button>
      {open && (
        <div style={{ position: "fixed", right: 20, bottom: 84, width: "min(360px, 90vw)", maxHeight: "70vh", overflowY: "auto", background: "#191b18", color: "#f4f4ef", border: "1px solid #b6f15b55", borderRadius: 20, padding: 22, zIndex: 900, boxShadow: "0 20px 60px #000a" }}>
          <h3 style={{ margin: "0 0 14px" }}>Как заказать</h3>
          {STEPS.map(([title, text]) => (
            <div key={title} style={{ marginBottom: 14 }}>
              <b>{title}</b>
              <p style={{ margin: "4px 0 0", color: "#a6a89f", fontSize: 14, lineHeight: 1.6 }}>{text}</p>
            </div>
          ))}
          <a href="https://wa.me/77073123580" target="_blank" rel="noreferrer" style={{ color: "#b6f15b" }}>Остались вопросы? Напишите нам →</a>
        </div>
      )}
    </>
  );
}