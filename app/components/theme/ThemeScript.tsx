import { STORAGE_KEY } from "./ThemeProvider";

/**
 * Runs before first paint so the correct theme is already on <html> and the
 * page never flashes the wrong background.
 */
const script = `
(function(){
  try {
    var t = localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) || "dark";
    var dark = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
