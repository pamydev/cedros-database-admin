import * as cursor from "../cursor";
export const bracketsPairs = {
  "[": "]",
  "(": ")",
  "{": "}",
  '"': '"',
};
export const openBrackets = ["{", "["];

export const closeBrackets = ["}", "]"];

export const nextCharIsABracket = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}) => {
  const nextCharacter = cursor.getNextCharacter(codeEditorElement);
  const result = /[()[\]{}]/.test(nextCharacter);
  return result;
};

export const nextCharIsABracketOrSpace = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}) => {
  const nextCharacter = cursor.getNextCharacter(codeEditorElement);
  const result = /[\s()[\]{}]/.test(nextCharacter);
  // because none is also a space
  if (!nextCharacter) return true;
  return result;
};

export const nextChatIsASameCloseBracket = ({
  codeEditorElement,
  pressedKey,
}: {
  codeEditorElement: HTMLElement;
  pressedKey: string;
}) => {
  const nextChar = cursor.getNextCharacter(codeEditorElement);
  const sameNextChar = bracketsPairs[pressedKey];
  return nextChar === sameNextChar;
};

function teste() {
  alert("a");
}

export const eraseCharAfterCursor = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}) => {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;

  const currentRange = selection.getRangeAt(0);
  if (
    codeEditorElement &&
    !codeEditorElement.contains(currentRange.endContainer)
  ) {
    return;
  }

  const range = currentRange.cloneRange();
  range.collapse(false);

  const root =
    codeEditorElement ??
    (range.startContainer.nodeType === Node.ELEMENT_NODE
      ? (range.startContainer as HTMLElement)
      : range.startContainer.parentElement) ??
    document.body;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode() as Text | null;

  while (node) {
    if (node.length > 0 && range.comparePoint(node, node.length) > 0) {
      const startOffset = range.startContainer === node ? range.startOffset : 0;
      const deleteRange = document.createRange();
      deleteRange.setStart(node, startOffset);
      deleteRange.setEnd(node, startOffset + 1);
      deleteRange.deleteContents();

      selection.removeAllRanges();
      selection.addRange(deleteRange);
      return;
    }

    node = walker.nextNode() as Text | null;
  }
};

export const getAllTextBeforeCursor = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}): string => {
  if (!codeEditorElement) return "";

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return "";

  const currentRange = selection.getRangeAt(0);
  if (!codeEditorElement.contains(currentRange.startContainer)) {
    return "";
  }

  const range = document.createRange();
  range.selectNodeContents(codeEditorElement);
  range.setEnd(currentRange.startContainer, currentRange.startOffset);
  return range.toString();
};

export const getAllTextAfterCursor = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}): string => {
  if (!codeEditorElement) return "";

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return "";

  const currentRange = selection.getRangeAt(0);
  if (!codeEditorElement.contains(currentRange.endContainer)) {
    return "";
  }

  const range = currentRange.cloneRange();
  range.collapse(false);
  range.setEnd(codeEditorElement, codeEditorElement.childNodes.length);
  return range.toString();
};
