import { STORAGE_KEY } from "./ThemeProvider";

/**
 * Runs before first paint so the correct theme is already on <html> and the
 * page never flashes the wrong background. No stored pick = follow the OS.
 */
const script = `
(function(){
  try {
    var t = localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
    var dark = t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
