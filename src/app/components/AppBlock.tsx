"use client";

import { useEffect, useState } from "react";
import s from "./AppBlock.module.css";

type InstallEvent = Event & { prompt: () => Promise<void> };

const STEPS = {
  android: ["Откройте сайт в Chrome", "Нажмите меню ⋮", "Выберите «Добавить на главный экран»"],
  iphone: ["Откройте сайт в Safari", "Нажмите «Поделиться»", "Выберите «На экран Домой»"],
};

export default function AppBlock() {
  const [show, setShow] = useState(false);
  const [os, setOs] = useState<"android" | "iphone">("android");
  const [url, setUrl] = useState("");
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);

  useEffect(() => {
    // Внутри установленного «приложения» блок не показываем
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (installed) return;

    setShow(true);
    setUrl(window.location.origin);
    if (/iPhone|iPad/.test(navigator.userAgent)) setOs("iphone");

    const save = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallEvent);
    };
    const hide = () => setShow(false);
    window.addEventListener("beforeinstallprompt", save);
    window.addEventListener("appinstalled", hide);
    return () => {
      window.removeEventListener("beforeinstallprompt", save);
      window.removeEventListener("appinstalled", hide);
    };
  }, []);

  if (!show) return null;

  return (
    <section className={s.block}>
      <div className={s.phone}>
        <img src="/screenshot.png" alt="Меню MANTÈ на телефоне" />
      </div>

      <div className={s.content}>
        <img className={s.icon} src="/logo.png" alt="" />
        <h2>
          MANTÈ <span>всегда под рукой</span>
        </h2>
        <p className={s.lead}>Ваш обед в одно касание.</p>

        <div className={s.tabs}>
          <button type="button" className={os === "android" ? s.on : ""} onClick={() => setOs("android")}>
            Android
          </button>
          <button type="button" className={os === "iphone" ? s.on : ""} onClick={() => setOs("iphone")}>
            iPhone
          </button>
        </div>

        <ol className={s.steps}>
          {STEPS[os].map((step, n) => (
            <li key={step}>
              <b>{n + 1}</b>
              {step}
            </li>
          ))}
        </ol>

        {os === "android" && installEvent && (
          <button
            type="button"
            className={s.install}
            onClick={async () => {
              await installEvent.prompt();
              setInstallEvent(null);
            }}
          >
            Установить
          </button>
        )}
      </div>

      <div className={s.qr}>
        <img src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}`} alt="QR-код сайта" />
        <small>Наведите камеру телефона</small>
      </div>
    </section>
  );
}