import { $div } from "@common";
import { createIcon } from "@icons";
import { Box, CornerDownLeft } from "lucide";
import { fieldsSuggestionsModel } from "./fields.suggestions";
import { setCursorPositionInEndOfLine } from "../codeDiv/cursor";

// >> start of foreign functions
let collectionsList = new Map<string, string[]>();
const getCollectionsList = async (args0: {
  projectId: string;
  databaseId: string;
}): Promise<string[]> => {
  const identifier = `${args0.projectId}-${args0.databaseId}`;
  if (collectionsList.has(identifier)) return collectionsList.get(identifier);

  let res = (await window.database.mongify.sendQuery({
    command: "db.listCollections()",
    databaseId: args0.databaseId,
    projectId: args0.projectId,
  })) as string[];

  collectionsList.set(identifier, res);
  return res;
};

const getCursorPosition = () => {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0) {
    return { left: 0, bottom: 0 };
  }

  const originalRange = selection.getRangeAt(0).cloneRange();
  const measurementRange = originalRange.cloneRange();
  measurementRange.collapse(true);

  const marker = document.createElement("span");
  marker.textContent = "\u200b";
  marker.style.cssText = `
    visibility: hidden;
    pointer-events: none;
  `;

  measurementRange.insertNode(marker);

  const markerParent = marker.parentNode;
  const markerRect = marker.getBoundingClientRect();

  marker.remove();

  // Reúne os nós de texto que podem ter sido separados pelo insertNode.
  markerParent?.normalize();

  // Restaura o cursor original.
  selection.removeAllRanges();
  selection.addRange(originalRange);

  return {
    left: markerRect.left,
    bottom: markerRect.bottom + 4,
  };
};
// << end of foreign functions

let IsSuggestionsVisible: boolean = false;

const isUpOrDownPressed = (key: string) => {
  return key === "ArrowDown" || key === "ArrowUp";
};

const getExternalSuggestionsData = async (arg0: {
  databaseId: string;
  projectId: string;
}) => {
  return await getCollectionsList({
    databaseId: arg0.databaseId,
    projectId: arg0.projectId,
  });
};

const filterSuggestionsToTypedText = (
  externalDataToFilter: Array<string>,
  typedText: string,
): Array<string> => {
  return externalDataToFilter.filter((strInArray) => {
    return strInArray.startsWith(typedText) || typedText === "";
  });
};

const removeSuggestionsBox = () => {
  document.getElementById("div-win-suggestion-box")?.remove();
  IsSuggestionsVisible = false;
};

interface ICursorPosition {
  left: number;
  bottom: number;
}
const createSuggestionsBox = (arg0: {
  cursorPosition: ICursorPosition;
  output: string;
}): string => {
  const suggestionBoxId = new $div(
    {
      style: `top:${arg0.cursorPosition.bottom}px;left:${arg0.cursorPosition.left}px;`,
      class: `suggestion-box`,
    },
    { identifier: "suggestion-box" },
  ).create(arg0.output).ids.div;
  IsSuggestionsVisible = true;
  return suggestionBoxId;
};

let position = 0;
let selectedPosition = 0;
let totalItems = 0;
const addSuggestionItem = (args0: {
  method: string;
  output: string;
  type: "method" | "collection" | "function" | "field";
}) => {
  const item = new $div({
    class: `__suggestion-item ${selectedPosition === position ? "__selected__" : ""}`,
    data: `data-position="${position}" data-content="${args0.method}" data-type="${args0.type}"`,
  }).create(args0.output).ids.div;

  position++;

  const left = new $div({
    class: "__left",
  }).create(item).ids.div;

  const right = new $div({
    class: "__right",
  }).create(item).ids.div;

  new $div({
    content: createIcon(Box, { simple: true }),
    class: "__icon",
  }).create(left);

  new $div({
    content: args0.method,
    class: "__text",
  }).create(left);

  new $div({
    content: `(${args0.type})`,
    class: "__description",
  }).create(right);

  new $div({
    class: "__enterIcon",
    content: createIcon(CornerDownLeft, { simple: true }),
  }).create(right);
};

const removeSelectedFromAllItems = () => {
  document.querySelectorAll(".__suggestion-item").forEach((el) => {
    document.getElementById(el.id).classList.remove("__selected__");
  });
};

// =================
export async function showSuggestionBoxWhenTextMatch(arg0: {
  e: KeyboardEvent;
  codeEditor: string;
  output: string;
  databaseId: string;
  projectId: string;
}) {
  const key = arg0.e.key;
  if (isUpOrDownPressed(key)) return;
  const currentTextInEditor: string = document.getElementById(
    arg0.codeEditor,
  )?.innerText;
  if (!currentTextInEditor) return false;

  // to match collections
  const patternToTrigger = /db\.getCollection\(\"/;
  const patternToGetKeyText = /db\.getCollection\(\"([^.]+)/;
  const keyText = currentTextInEditor.match(patternToGetKeyText)?.[1] || "";

  const typeToShowInSuggestionBox = "collection";

  let suggestionsFiltered: Array<string> = [];

  if (currentTextInEditor.match(patternToTrigger)?.length > 0) {
    const externalSuggestionsData = await getExternalSuggestionsData({
      databaseId: arg0.databaseId,
      projectId: arg0.projectId,
    });
    suggestionsFiltered = filterSuggestionsToTypedText(
      externalSuggestionsData,
      keyText,
    );
  }

  if (suggestionsFiltered.length === 0) {
    removeSuggestionsBox();
    return false;
  }

  const cursorPosition = getCursorPosition();
  const suggestionBox = createSuggestionsBox({
    cursorPosition,
    output: arg0.output,
  });

  position = 0;
  selectedPosition = 0;
  suggestionsFiltered.forEach((method) =>
    addSuggestionItem({
      method,
      output: suggestionBox,
      type: typeToShowInSuggestionBox,
    }),
  );
}

export const suggestionNavigationWithUpAndDown = (arg0: {
  e: KeyboardEvent;
  codeEditor: string;
  output: string;
}): boolean => {
  let wasEnterPressed = false;
  if (!IsSuggestionsVisible) return wasEnterPressed;
  const key = arg0.e.key;
  if (key === "ArrowDown") {
    arg0.e.preventDefault();
    if (selectedPosition + 1 === totalItems) return wasEnterPressed;
    selectedPosition++;
    removeSelectedFromAllItems();
    const selectedEl = document
      .querySelector(`[data-position="${selectedPosition}"]`)
      .classList.add("__selected__");
  }

  if (key === "ArrowUp") {
    arg0.e.preventDefault();
    if (selectedPosition === 0) return;
    selectedPosition--;
    removeSelectedFromAllItems();
    const selectedEl = document
      .querySelector(`[data-position="${selectedPosition}"]`)
      .classList.add("__selected__");
  }

  if (key === "Enter") {
    wasEnterPressed = true;
    arg0.e.preventDefault();
    arg0.e.stopPropagation();
    const selectedEl = document.querySelector(
      `[data-position="${selectedPosition}"]`,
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
