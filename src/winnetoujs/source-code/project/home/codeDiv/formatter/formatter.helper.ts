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
  console.log({ nextCharacter });
  if (/[()[\]{}]/.test(nextCharacter)) return true;
  return false;
};
