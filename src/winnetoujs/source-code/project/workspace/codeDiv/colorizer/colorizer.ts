import Prism from "prismjs";
import * as cursor from "../cursor";
export const paintCode = ({ codeEditor }: { codeEditor: string }) => {
  const el = document.getElementById(codeEditor);
  el.classList.add("monokai");
  const cursorPosition = cursor.saveCursorPosition(el);
  const code = el.innerText;
  const colorizedCode = Prism.highlight(code, Prism.languages.js, "js");
  el.innerHTML = colorizedCode;
  cursor.restoreCursorPosition(el, cursorPosition);
  return true;
};
