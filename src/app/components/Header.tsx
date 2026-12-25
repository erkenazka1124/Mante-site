"use client";

import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";

interface HeaderProps {
  cartCount?: number;
  onOpenCart?: () => void;
}

const navItems = [
  { label: "Главная", href: "#home" },
  { label: "Меню", href: "#menu" },
  { label: "О нас", href: "#about" },
  { label: "Доставка", href: "#delivery" },
  { label: "Заказать", href: "#order" },
];

export default function Header({ cartCount = 0, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF8F1]/90 backdrop-blur-xl border-b border-[#C6A66B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Логотип и название */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#315C43] flex items-center justify-center">
            <svg
              className="w-5 h-5 text-[#FBF8F1]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h16a1 1 0 0 1 1 1v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2a1 1 0 0 1 1-1Z" />
              <path d="M2 12h20" />
              <path d="M8 7c0-1.5 1-2 1-3.5" />
              <path d="M12 7c0-1.5 1-2 1-3.5" />
              <path d="M16 7c0-1.5 1-2 1-3.5" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-heading)] font-extrabold text-xl tracking-wider text-[#315C43]">
              MANTÉ<span className="text-[#C6A66B]">.</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#1F2A23]/60 font-semibold">
              Home Kitchen
            </span>
          </div>
        </a>

        {/* Навигация справа */}
        <div className="hidden md:flex items-center gap-2">
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#1F2A23]/80 transition-colors hover:bg-[#D5B88F]/30 hover:text-[#315C43]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={onOpenCart}
            className="ml-4 flex items-center gap-2.5 bg-[#315C43] hover:bg-[#274A36] text-[#FBF8F1] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Корзина</span>
            {cartCount > 0 && (
              <span className="bg-[#C6A66B] text-[#1F2A23] text-xs font-extrabold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Мобильные кнопки */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenCart}
            aria-label="Корзина"
            className="relative p-2.5 rounded-xl bg-[#315C43] text-[#FBF8F1]"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C6A66B] text-[#1F2A23] text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Открыть меню"
            className="p-2.5 rounded-xl border border-[#C6A66B] text-[#315C43]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FBF8F1] border-b border-[#C6A66B]/40 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-lg text-base font-medium text-[#1F2A23] hover:bg-[#D5B88F]/30 hover:text-[#315C43]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}