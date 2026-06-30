/**
 * Telegram Web App API types
 * https://core.telegram.org/bots/webapps
 */

interface TelegramWebAppUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  added_to_attachment_menu?: boolean;
  allows_write_to_pm?: boolean;
  photo_url?: string;
}

interface TelegramWebAppInitData {
  user?: TelegramWebAppUser;
  receiver?: TelegramWebAppUser;
  chat?: {
    id: number;
    type: string;
    title?: string;
    username?: string;
    photo_url?: string;
  };
  auth_date: number;
  hash: string;
  can_send_after?: number;
  can_send_without_phone_number?: boolean;
  chat_instance?: string;
  chat_type?: string;
  start_param?: string;
}

interface TelegramMainButton {
  text: string;
  color: string;
  textColor: string;
  isVisible: boolean;
  isActive: boolean;
  isProgressVisible: boolean;
  setText(text: string): TelegramMainButton;
  onClick(callback: () => void): TelegramMainButton;
  offClick(callback: () => void): TelegramMainButton;
  show(): TelegramMainButton;
  hide(): TelegramMainButton;
  enable(): TelegramMainButton;
  disable(): TelegramMainButton;
  showProgress(leaveActive?: boolean): TelegramMainButton;
  hideProgress(): TelegramMainButton;
  setParams(params: {
    text?: string;
    color?: string;
    text_color?: string;
    is_active?: boolean;
    is_visible?: boolean;
  }): TelegramMainButton;
}

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: TelegramWebAppInitData;
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: Record<string, string>;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  isClosingConfirmationEnabled: boolean;
  BackButton: {
    isVisible: boolean;
    onClick(callback: () => void): void;
    offClick(callback: () => void): void;
    show(): void;
    hide(): void;
  };
  MainButton: TelegramMainButton;
  SecondaryButton: TelegramMainButton;
  SettingsButton: {
    isVisible: boolean;
    onClick(callback: () => void): void;
    offClick(callback: () => void): void;
    show(): void;
    hide(): void;
  };
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void;
    notificationOccurred(type: 'error' | 'success' | 'warning'): void;
    selectionChanged(): void;
  };
  CloudStorage: {
    setItem(key: string, value: string, callback?: (err: Error | null) => void): void;
    getItem(key: string, callback: (err: Error | null, value: string | null) => void): void;
    getItems(keys: string[], callback: (err: Error | null, values: Record<string, string>) => void): void;
    removeItem(key: string, callback?: (err: Error | null) => void): void;
    getKeys(callback: (err: Error | null, keys: string[]) => void): void;
  };
  ready(): void;
  expand(): void;
  close(): void;
  onViewportChanged(callback: () => void): void;
  offViewportChanged(callback: () => void): void;
  onThemeChanged(callback: () => void): void;
  offThemeChanged(callback: () => void): void;
  onMainButtonClicked(callback: () => void): void;
  offMainButtonClicked(callback: () => void): void;
  onBackButtonClicked(callback: () => void): void;
  offBackButtonClicked(callback: () => void): void;
  onSettingsButtonClicked(callback: () => void): void;
  offSettingsButtonClicked(callback: () => void): void;
  onWriteAccessRequested(callback: (status: 'granted' | 'cancelled') => void): void;
  onContactRequested(callback: (status: 'sent' | 'cancelled') => void): void;
  requestWriteAccess(callback?: (success: boolean) => void): void;
  requestContact(callback?: (success: boolean) => void): void;
  readTextFromClipboard(callback: (text: string | null) => void): void;
  openLink(url: string, options?: { try_instant_view?: boolean }): void;
  openTelegramLink(url: string): void;
  sendData(data: string): void;
  switchInlineQuery(query: string, options?: { chat_type?: 'users' | 'bots' | 'groups' | 'channels' }): void;
  requestPhoneNumber(callback?: (success: boolean) => void): void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

export {};
