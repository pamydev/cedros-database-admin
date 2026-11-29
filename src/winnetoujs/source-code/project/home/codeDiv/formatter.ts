import * as cursor from "./cursor";
const bracketsPairs = {
  "[": "]",
  "(": ")",
  "{": "}",
  '"': '"',
};
export const addSecondBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (!bracketsPairs[event.key]) return;
  const pair = bracketsPairs[event.key];
  cursor.insertCharacterAtCursorPoint({
    event: event,
    newCharacter: pair,
    codeEditorElement,
  });
};
export const addNewLineWithEnterInsideBrackets = ({
  event,
}: {
  event: KeyboardEvent;
}) => {
  if (event.key !== "Enter") return;
};
export const formatEntireCodeWithKeyPattern = () => {};
