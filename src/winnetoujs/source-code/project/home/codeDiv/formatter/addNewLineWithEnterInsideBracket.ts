import * as formatterHelper from "./formatter.helper";
import * as cursor from "../cursor";
let countTabForEnter = 0;
// ==========================
export const addNewLineWithEnterInsideBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (event.key !== "Enter") return false;
  if (!formatterHelper.nextCharIsABracket({ codeEditorElement })) return false;
  countTabForEnter++;
  const newChar =
    "\n" +
    "\t".repeat(countTabForEnter) +
    "\n" +
    "\t".repeat(countTabForEnter - 1);
  cursor.insertCharacterAtCursorPoint({
    event,
    newCharacter: newChar,
    withoutPressedKey: true,
    customCaretPosition: countTabForEnter + 1,
  });
  return true;
};
