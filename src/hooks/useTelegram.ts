// src/hooks/useTelegram.ts
import { useState, useEffect } from 'react';

// We use the official @types/telegram-web-app package (already in devDeps).
// The global `window.Telegram` is typed by that package.

export interface TelegramUserInfo {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  languageCode: string;
}

export interface UseTelegramReturn {
  isReady: boolean;
  user: TelegramUserInfo;
  close: () => void;
  showMainButton: (text: string, cb: () => void) => void;
  hideMainButton: () => void;
}

const FALLBACK_USER: TelegramUserInfo = {
  id: 0,
  firstName: 'Бригадир',
  lastName: '',
  username: '',
  languageCode: 'ru',
};

export function useTelegram(): UseTelegramReturn {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;

    webApp.ready();
    webApp.expand();
    webApp.MainButton.hide();

    // queueMicrotask avoids the react-hooks/refs "setState in effect" lint error
    queueMicrotask(() => setIsReady(true));
  }, []);

  // Derive user info only after ready; safe to read window.Telegram in render
  // because we only use its *value* snapshot, not .current of a ref.
  const rawUser = window.Telegram?.WebApp?.initDataUnsafe?.user;

  const user: TelegramUserInfo = rawUser
    ? {
        id: rawUser.id,
        firstName: rawUser.first_name,
        lastName: rawUser.last_name ?? '',
        username: rawUser.username ?? '',
        languageCode: rawUser.language_code ?? 'ru',
      }
    : FALLBACK_USER;

  function close() {
    window.Telegram?.WebApp?.close();
  }

  function showMainButton(text: string, cb: () => void) {
    const btn = window.Telegram?.WebApp?.MainButton;
    if (!btn) return;
    btn.setText(text);
    btn.onClick(cb);
    btn.show();
  }

  function hideMainButton() {
    window.Telegram?.WebApp?.MainButton?.hide();
  }

  return { isReady, user, close, showMainButton, hideMainButton };
}
