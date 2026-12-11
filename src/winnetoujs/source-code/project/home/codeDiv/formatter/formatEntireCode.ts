import * as cursor from "../cursor";
import * as prettier from "prettier";
import * as prettierPluginBabel from "prettier/plugins/babel";
import * as prettierPluginEstree from "prettier/plugins/estree";
import * as colorizer from "../colorizer/colorizer";

// ==========================
export const formatEntireCodeWithKeyPattern = async ({
  event,
  codeEditor,
}: {
  event: KeyboardEvent;
  codeEditor: string;
}) => {
  const formatShortcut =
    event.key.toLocaleLowerCase() === "f" &&
    (event.metaKey || event.ctrlKey) &&
    event.shiftKey;
  if (!formatShortcut) return false;
  let position = cursor.saveCursorPosition(document.getElementById(codeEditor));
  const innerText = document.getElementById(codeEditor).innerText;
  const formatterCode = await prettier.format(innerText, {
    parser: "babel",
    plugins: [prettierPluginBabel, prettierPluginEstree],
    useTabs: true,
  });
  document.getElementById(codeEditor).innerText = formatterCode;
  cursor.restoreCursorPosition(document.getElementById(codeEditor), position);
  colorizer.paintCode({ codeEditor });
  return true;
};
