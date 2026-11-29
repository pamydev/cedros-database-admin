import * as cursor from "./cursor";

const bracketsPairs = {
  "[": "]",
  "(": ")",
  "{": "}",
  '"': '"',
};

const nextCharIsABracket = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}) => {
  const nextCharacter = cursor.getNextCharacter(codeEditorElement);
  console.log({ nextCharacter });
  if (!nextCharacter || /[\s()[\]{}]/.test(nextCharacter)) return true;
  return false;
};

const mustAddCloseBracket = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (!bracketsPairs[event.key]) return false;
  if (!nextCharIsABracket({ codeEditorElement })) return false;
  return true;
};

export const addSecondBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  console.log("inside add second bracket");
  if (!mustAddCloseBracket({ codeEditorElement, event })) return false;
  console.log("yahoo");
  const pair = bracketsPairs[event.key];
  cursor.insertCharacterAtCursorPoint({
    event: event,
    newCharacter: pair,
  });
};

export const addNewLineWithEnterInsideBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (event.key !== "Enter") return false;
  if (!nextCharIsABracket({ codeEditorElement })) return false;
  cursor.insertCharacterAtCursorPoint({
    event,
    newCharacter: "\n\t\n",
    withoutPressedKey: true,
    customCaretPosition: 2,
  });
  return true;
};

export const formatEntireCodeWithKeyPattern = () => {};
