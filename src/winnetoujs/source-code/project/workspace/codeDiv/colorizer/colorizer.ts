import Prism from "prismjs";
import * as cursor from "../cursor";
let colorThemeStorage = new Map<string, string>();
const getColorTheme = async (projectId: string) => {
  let res = await window.database.colorTheme.get({ projectId });
  console.log("color theme", res);
  return res;
};
export const paintCode = async ({
  codeEditor,
  projectId,
}: {
  codeEditor: string;
  projectId;
}) => {
  const el = document.getElementById(codeEditor);
  const colorTheme = await getColorTheme(projectId);
  if (colorTheme !== colorThemeStorage.get(codeEditor)) {
    colorThemeStorage.get(codeEditor) !== "" &&
      el.classList.remove(colorThemeStorage.get(codeEditor));
    colorThemeStorage.set(codeEditor, colorTheme);
  }
  el.classList.add(colorTheme);
  const cursorPosition = cursor.saveCursorPosition(el);
  const code = el.innerText;
  const colorizedCode = Prism.highlight(code, Prism.languages.js, "js");
  el.innerHTML = colorizedCode;
  cursor.restoreCursorPosition(el, cursorPosition);
  return true;
};
