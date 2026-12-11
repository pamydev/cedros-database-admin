import * as formatterHelper from "./formatter.helper";
import * as cursor from "../cursor";

const countHowManyTabsMustToAdd = ({
  codeEditorElement,
}: {
  codeEditorElement: HTMLElement;
}): number => {
  const beforeText = formatterHelper.getAllTextBeforeCursor({
    codeEditorElement,
  });
  const textLength = beforeText.length;
  let tabCounter = 0;
  for (let i = 0; i < textLength; i++) {
    const char = beforeText[i];
    if (formatterHelper.openBrackets.includes(char)) {
      tabCounter++;
    }
    if (formatterHelper.closeBrackets.includes(char)) {
      tabCounter--;
    }
  }
  return tabCounter;
};
// ==========================
export const addNewLineWithEnterInsideBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (event.key !== "Enter") return false;
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) return false;

  const countTabForEnter = countHowManyTabsMustToAdd({ codeEditorElement });
  const nextCharIsABracket = formatterHelper.nextCharIsABracket({
    codeEditorElement,
  });

  console.log({ nextCharIsABracket });

  let newChar = "\n" + "\t".repeat(countTabForEnter);
  if (nextCharIsABracket) {
    newChar =
      "\n" +
      "\t".repeat(countTabForEnter) +
      "\n" +
      "\t".repeat(countTabForEnter - 1);
  }
  cursor.insertCharacterAtCursorPoint({
    event,
    newCharacter: newChar,
    withoutPressedKey: true,
    customCaretPosition: countTabForEnter + 1,
  });
  return true;
};
