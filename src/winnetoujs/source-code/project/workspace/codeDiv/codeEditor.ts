import { $codeEditor } from "@common";
import * as formatter from "./formatter/formatter";
import * as colorizer from "./colorizer/colorizer";

const addListeners = ({
  codeEditorContentId,
  projectId,
}: {
  codeEditorContentId: string;
  projectId: string;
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
        projectId,
      });
    });
};

export const createCodeEditor = ({
  output,
  projectId,
}: {
  output: string;
  projectId: string;
}) => {
  const codeEditor = new $codeEditor({ class: projectId }).create(output);
  const codeEditorContentId = codeEditor.ids.contentEditable;
  addListeners({ codeEditorContentId, projectId });
  colorizer.paintCode({ codeEditor: codeEditorContentId, projectId });
  return codeEditorContentId;
};

export const getAllCodeEditorFromProject = ({
  projectId,
}: {
  projectId: string;
}): Array<{
  containerId: string;
  codeEditorContentId: string;
}> => {
  const codeDivsIdsList: Array<{
    containerId: string;
    codeEditorContentId: string;
  }> = Array.from(
    document.querySelectorAll(`.code-editor-container.${projectId}`),
  ).map((el) => {
    const id = el.id;
    const codeEditorContent = document.querySelector(`#${id} .code-editor`).id;
    return { containerId: id, codeEditorContentId: codeEditorContent };
  });
  return codeDivsIdsList;
};
