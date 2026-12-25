"use client";

import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // 1. Регистрируем Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // 2. Проверяем, не открыт ли сайт уже как установленное приложение
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    if (isStandalone) return;

    // 3. Определяем iOS (iPhone / iPad)
    const userAgent = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(iosDevice);

    if (iosDevice) {
      setShowBanner(true);
    }

    // 4. Ловим событие установки для Android и ПК (Chrome / Edge)
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  if (!showBanner) return null;

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10000,
        background: "linear-gradient(90deg, #0f161e 0%, #16222c 100%)",
        borderBottom: "1px solid rgba(212, 225, 87, 0.35)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        color: "#ffffff",
        fontSize: "13px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          style={{
            background: "#d4e157",
            color: "#090E13",
            fontWeight: 800,
            padding: "4px 8px",
            borderRadius: "8px",
            fontSize: "12px",
          }}
        >
          MANTE
        </span>
        <div>
          <strong style={{ display: "block", fontSize: "13px" }}>
            Установите приложение MANTE
          </strong>
          <span style={{ color: "#94a3b8", fontSize: "12px" }}>
            {isIOS
              ? "Нажмите «Поделиться» (↑) внизу экрана → «На экран Домой»"
              : "Быстрый заказ домашней еды в один клик"}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {!isIOS && deferredPrompt && (
          <button
            type="button"
            onClick={handleInstallClick}
            style={{
              background: "#d4e157",
              color: "#090E13",
              border: "none",
              borderRadius: "8px",
              padding: "7px 14px",
              fontWeight: 700,
              fontSize: "12px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Скачать
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowBanner(false)}
          aria-label="Закрыть уведомление"
          style={{
            background: "transparent",
            border: "none",
            color: "#94a3b8",
            fontSize: "16px",
            cursor: "pointer",
            padding: "4px",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}