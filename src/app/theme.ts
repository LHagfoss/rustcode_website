export const themeKey = "rustcode-theme";
export const themeColors = { dark: "#0b0c0e", light: "#faf9f7" } as const;

export function applyTheme(value: string | null) {
  const theme = value === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColors[theme]);
}

// Runs in <head> before the first paint, so a saved light theme never flashes
// dark. Dark is the default.
export const themeScript = `try{if(localStorage.getItem("${themeKey}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
