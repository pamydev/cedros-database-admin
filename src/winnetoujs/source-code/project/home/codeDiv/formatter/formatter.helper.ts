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
  key,
}: {
  codeEditorElement: HTMLElement;
  key: string;
}) => {
  const nextChar = cursor.getNextCharacter(codeEditorElement);
  const sameNextChar = bracketsPairs[key];
  return nextChar === sameNextChar;
};
