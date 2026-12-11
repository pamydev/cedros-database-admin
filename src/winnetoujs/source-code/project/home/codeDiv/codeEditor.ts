import { $codeEditor } from "@common";
import * as formatter from "./formatter/formatter";
import * as colorizer from "./colorizer/colorizer";

const addListeners = ({
  codeEditorContentId,
}: {
  codeEditorContentId: string;
}) => {
  document
    .getElementById(codeEditorContentId)
    .addEventListener("keydown", async (e) => {
      if (e.repeat) return;
      formatter.addSecondBrackets({
        event: e,
        codeEditorElement: document.getElementById(codeEditorContentId),
      });
      formatter.addNewLineWithEnterInsideBrackets({
        event: e,
        codeEditorElement: document.getElementById(codeEditorContentId),
      });
      formatter.formatEntireCodeWithKeyPattern({
        event: e,
        codeEditor: codeEditorContentId,
      });
      colorizer.paintCode({
        codeEditor: codeEditorContentId,
      });
    });
};

export const createCodeEditor = ({ output }: { output: string }) => {
  const codeEditor = new $codeEditor().create(output);
  const codeEditorContentId = codeEditor.ids.contentEditable;
  addListeners({ codeEditorContentId });
  return codeEditorContentId;
};
