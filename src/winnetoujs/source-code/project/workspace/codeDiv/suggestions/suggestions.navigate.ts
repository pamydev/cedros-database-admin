import { setCursorPositionInEndOfLine } from "../cursor";
import { fieldsSuggestionsModel } from "./fields.suggestions";
import { removeSuggestionsBox } from "./suggestions.remove";
import { state } from "./suggestions.state";
const removeSelectedFromAllItems = () => {
  document.querySelectorAll(".__suggestion-item").forEach((el) => {
    document.getElementById(el.id).classList.remove("__selected__");
  });
};

export const suggestionNavigationWithUpAndDown = (arg0: {
  e: KeyboardEvent;
  codeEditor: string;
  output: string;
}): boolean => {
  let wasEnterPressed = false;
  if (!state.isSuggestionsBoxVisible) return wasEnterPressed;
  const key = arg0.e.key;
  if (key === "ArrowDown") {
    arg0.e.preventDefault();
    if (state.selectedPosition + 1 === state.totalItems) return wasEnterPressed;
    state.selectedPosition++;
    removeSelectedFromAllItems();
    const selectedEl = document
      .querySelector(`[data-position="${state.selectedPosition}"]`)
      .classList.add("__selected__");
  }

  if (key === "ArrowUp") {
    arg0.e.preventDefault();
    if (state.selectedPosition === 0) return;
    state.selectedPosition--;
    removeSelectedFromAllItems();
    const selectedEl = document
      .querySelector(`[data-position="${state.selectedPosition}"]`)
      .classList.add("__selected__");
  }

  if (key === "Enter") {
    wasEnterPressed = true;
    arg0.e.preventDefault();
    arg0.e.stopPropagation();
    const selectedEl = document.querySelector(
      `[data-position="${state.selectedPosition}"]`,
    ) as HTMLElement;
    const content = selectedEl.dataset.content;
    const type: "method" | "collection" | "function" | "field" = selectedEl
      .dataset.type as "method" | "collection" | "function" | "field";

    const editor = document.getElementById(arg0.codeEditor) as HTMLElement;

    switch (true) {
      case type === "method":
        const text = editor.innerText;
        const regex = /(.*db\.)/s;
        text.replace(regex, (completeMatch, g1) => {
          console.log(
            JSON.stringify(
              { text, completeMatch, g1, content, return: `${g1}${content}("` },
              null,
              2,
            ),
          );
          editor.innerText = `${g1}${content}("`;
          return `${g1}${content}("`;
        });
        break;

      case type === "collection":
        (() => {
          const text = editor.innerText;
          const regex = /(db\.getCollection\(\")([^.]+)/;
          const match = text.match(regex);
          const toBeReplaced = match?.[1];
          if (toBeReplaced === "" || !toBeReplaced) {
            editor.innerText = `db.getCollection("${content}")`;
          } else {
            editor.innerText =
              text.replace(
                regex,
                (completeMatch, group1, group2) => `${group1}${content}`,
              ) + '")';
          }
        })();
        break;

      case type === "function":
        (() => {
          const text = editor.innerText;
          const functionRegex = /(db\.[^.]+\.)(.*)/;
          const match = text.match(functionRegex);
          const toBeReplaced = match?.[1] || "";
          if (toBeReplaced === "" || !toBeReplaced) {
            editor.innerText = text + content + "(";
          } else {
            editor.innerText = text.replace(
              functionRegex,
              (completeMatch, group1, group2) => `${group1}${content}(`,
            );
          }
        })();
        break;

      case type === "field":
        fieldsSuggestionsModel.selectSuggestion({
          content,
          editor,
        });
        break;
    }

    setCursorPositionInEndOfLine(editor);
    removeSuggestionsBox();
    return wasEnterPressed;
  }
};
