import { $div } from "@common";
import { createIcon } from "@icons";
import { Box, CornerDownLeft } from "lucide";
import { state } from "./suggestions.state";
import { removeSuggestionsBox } from "./suggestions.remove";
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
  state.isSuggestionsBoxVisible = true;
  return suggestionBoxId;
};

const addSuggestionItem = (args0: {
  method: string;
  output: string;
  type: "method" | "collection" | "function" | "field";
}) => {
  const item = new $div({
    class: `__suggestion-item ${state.selectedPosition === state.position ? "__selected__" : ""}`,
    data: `data-position="${state.position}" data-content="${args0.method}" data-type="${args0.type}"`,
  }).create(args0.output).ids.div;

  state.position++;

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

  state.position = 0;
  state.selectedPosition = 0;
  suggestionsFiltered.forEach((method) =>
    addSuggestionItem({
      method,
      output: suggestionBox,
      type: typeToShowInSuggestionBox,
    }),
  );
}
