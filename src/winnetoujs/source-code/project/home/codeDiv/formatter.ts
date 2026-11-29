import * as cursor from "./cursor";
const bracketsPairs = {
  "[": "]",
  "(": ")",
  "{": "}",
};
const IsKeyABracket = (key: string) => bracketsPairs[key];
export const addSecondBrackets = ({ event }: { event: KeyboardEvent }) => {
  if (!IsKeyABracket(event.key)) return;
  const pair = bracketsPairs[event.key];
  cursor.insertCharacterAtCursorPoint({
    event: event,
    newCharacter: pair,
  });
};
export const addNewLineWithEnterInsideBrackets = () => {};
export const formatEntireCodeWithKeyPattern = () => {};
