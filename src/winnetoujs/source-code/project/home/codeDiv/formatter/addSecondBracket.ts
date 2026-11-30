import * as formatterHelper from "./formatter.helper";
import * as cursor from "../cursor";

const mustAddCloseBracket = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  if (!formatterHelper.bracketsPairs[event.key]) return false;
  // because it must not add a pair bracket if next
  // chat is a letter or number, like
  // function(->{test)
  if (!formatterHelper.nextCharIsABracketOrSpace({ codeEditorElement }))
    return false;
  return true;
};
// ==================================
export const addSecondBrackets = ({
  event,
  codeEditorElement,
}: {
  event: KeyboardEvent;
  codeEditorElement: HTMLElement;
}) => {
  console.log("inside add second bracket");
  if (!mustAddCloseBracket({ codeEditorElement, event })) return false;
  const pair = formatterHelper.bracketsPairs[event.key];
  cursor.insertCharacterAtCursorPoint({
    event: event,
    newCharacter: pair,
  });
};
