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
      <style>{`
  .helpFab { position: fixed; right: 20px; bottom: 20px; z-index: 900; display: flex; align-items: center; gap: 10px; padding: 7px 18px 7px 7px; border-radius: 50px; border: 1px solid #b6f15b66; background: #191b18; color: #f4f4ef; font-weight: 700; cursor: pointer; box-shadow: 0 10px 30px #0008; transition: transform .25s; }
  .helpFab:hover { transform: translateY(-4px); }
  .helpFab b { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, #d9ff8f, #8fd13c); color: #151712; font-size: 24px; animation: helpPulse 2.2s infinite; }
  @keyframes helpPulse { 0% { box-shadow: 0 0 0 0 #b6f15b88; } 70%, 100% { box-shadow: 0 0 0 14px #b6f15b00; } }
`}</style>
<button type="button" className="helpFab" onClick={() => setOpen(!open)} aria-label="Помощь">
  <b>{open ? "✕" : "?"}</b>
  {open ? "Закрыть" : "Помощь"}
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