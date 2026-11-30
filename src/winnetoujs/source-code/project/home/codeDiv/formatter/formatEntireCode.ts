import * as formatterHelper from "./formatter.helper";

function getTextMetaData({ codeEditor }: { codeEditor: string }) {
  const el = document.getElementById(codeEditor);
  const text = el.innerText;
  const removeRegex = /\n|\t/gi;
  const normalizedText = text.replace(removeRegex, "");
  const textSize = normalizedText.length;
  return { normalizedText, textSize };
}

function digestOpenBracket({
  bracket,
  countTab,
}: {
  bracket: string;
  countTab: number;
}): string {
  return bracket + "\n" + "\t".repeat(countTab);
}

function digestCloseBracket({
  bracket,
  countTab,
}: {
  bracket: string;
  countTab: number;
}): string {
  return "\n" + "\t".repeat(countTab) + bracket;
}

function iterateTextToReplaceChars({
  textSize,
  normalizedText,
  codeEditor,
  countTab,
  finalResult,
}): boolean {
  const el = document.getElementById(codeEditor);
  for (let i = 0; i < textSize; i++) {
    const char = normalizedText[i];
    let charsToAddToFinalResult = char;
    if (formatterHelper.openBrackets.includes(char)) {
      countTab++;
      charsToAddToFinalResult = digestOpenBracket({ bracket: char, countTab });
    }
    if (formatterHelper.closeBrackets.includes(char)) {
      countTab--;
      charsToAddToFinalResult = digestCloseBracket({
        bracket: char,
        countTab,
      });
    }
    finalResult += charsToAddToFinalResult;
  }
  el.innerText = finalResult;
  return true;
}

function formatEntireCode({ codeEditor }: { codeEditor: string }) {
  const { normalizedText, textSize } = getTextMetaData({ codeEditor });
  let finalResult: string = "";
  let countTab: number = 0;
  iterateTextToReplaceChars({
    codeEditor,
    countTab,
    finalResult,
    normalizedText,
    textSize,
  });
  return true;
}

// ==========================
export const formatEntireCodeWithKeyPattern = ({
  event,
  codeEditor,
}: {
  event: KeyboardEvent;
  codeEditor: string;
}) => {
  const formatShortcut =
    event.key.toLocaleLowerCase() === "f" &&
    (event.metaKey || event.ctrlKey) &&
    event.shiftKey;
  if (!formatShortcut) return false;
  formatEntireCode({ codeEditor });
};
