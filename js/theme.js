// 화면이 그려지기 전에 저장된 테마를 먼저 적용해 깜빡임을 막는다.
// 저장된 값이 없으면 운영체제 설정(prefers-color-scheme)을 따른다.
const THEME_KEY = "theme";

const readSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
};

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
document.documentElement.dataset.theme = readSavedTheme() || systemTheme;
