"use client";

import { useState, useEffect } from "react";

const steps = [
  "Выберите блюда",
  "Укажите адрес",
  "Получите обед горячим",
];

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    setIsOpen(now.getDay() !== 0 && hour >= 9 && hour < 18);
  }, []);

  return (
    <section id="home" className="bg-[#FBF8F1] px-4 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto text-[#1F2A23]">
        <p className="text-sm text-[#315C43] font-semibold mb-3">
          {isOpen
            ? "Кухня открыта, принимаем заказы на обед"
            : "Принимаем предзаказы на утро (с 09:00)"}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
          Горячие домашние блюда
        </h1>
        <p className="mt-4 max-w-xl text-base sm:text-lg text-[#1F2A23]/75">
          Свежие обеды, приготовленные с душой каждое утро.
          Доставляем горячими по вашему адресу.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#menu" className="bg-[#315C43] text-white font-semibold px-7 py-3 rounded-lg">
            Перейти к меню
          </a>
          <a href="#order" className="border border-[#315C43] text-[#315C43] font-semibold px-7 py-3 rounded-lg">
            Быстрый заказ
          </a>
        </div>

        <ol className="mt-12 grid sm:grid-cols-3 gap-3">
          {steps.map((step, i) => (
            <li key={step} className="bg-white border border-[#1F2A23]/10 rounded-lg p-5 font-medium">
              {i + 1}. {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}