/**
 * 테마는 서버가 알 수 없는 사용자 상태라 정적 HTML에 넣지 않는다.
 * <html data-theme> 속성이 유일한 상태이고, 쿠키는 다음 방문을 위한 저장소다.
 */
export type Theme = 'synthwave' | 'pastel';

export const DEFAULT_THEME: Theme = 'pastel';

const THEME_COOKIE = 'theme';
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export const parseTheme = (value: string | null | undefined): Theme => (value === 'synthwave' ? 'synthwave' : DEFAULT_THEME);

export const readStoredTheme = (): Theme => {
  const match = document.cookie.match(new RegExp(`(?:^|; )${THEME_COOKIE}=([^;]*)`));
  return parseTheme(match ? decodeURIComponent(match[1]) : null);
};

export const readAppliedTheme = (): Theme => parseTheme(document.documentElement.getAttribute('data-theme'));

export const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute('data-theme', theme);
};

export const saveTheme = (theme: Theme) => {
  applyTheme(theme);
  document.cookie = `${THEME_COOKIE}=${theme};path=/;max-age=${ONE_YEAR_IN_SECONDS}`;
};

export const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};

/** 첫 페인트 전에 저장된 테마를 적용해 깜빡임을 막는 <head> 인라인 스크립트 */
export const themeInitScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${THEME_COOKIE}=([^;]*)/);document.documentElement.setAttribute('data-theme',m&&m[1]==='synthwave'?'synthwave':'${DEFAULT_THEME}');}catch(e){}})();`;
