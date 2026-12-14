import { W } from "winnetoujs";

import { IDatabasesColl } from "@projectTypes/contracts";
import { createDefaultWindow } from "../defaultWindow/defaultWindow";
import { $buttonSecondary } from "@common";
import * as mongifyResult from "./mongify.result";
import { showSuggestionBoxWhenTextMatch } from "../codeDiv/suggestions/suggestions";
import { suggestionNavigationWithUpAndDown } from "../codeDiv/suggestions/suggestions.navigate";
import { wipeCollectionsList } from "../codeDiv/suggestions/suggestions.backup";
import { createIcon } from "@icons";
import { RefreshCcw } from "lucide";
import { updateMessageBoxWhenCursorEnterElement } from "@helpers/messageBox.helper";
import { createCodeEditor } from "../codeDiv/codeEditor";

const createMongifyCodeDiv = ({
  db,
  panelOutput,
}: {
  db: IDatabasesColl;
  panelOutput: string;
}): { codeEditorContentId: string; output: string } => {
  const codeDivResponse = createDefaultWindow({
    panelOutput: panelOutput,
    title: db.database_name,
    type: db.type,
  });

  const { output, right } = codeDivResponse;

  const refreshSuggestions = new $buttonSecondary({
    content: createIcon(RefreshCcw, { simple: true }),
    onclick: W.fx(() => {
      wipeCollectionsList({
        databaseId: db.databaseId,
        projectId: db.projectId,
      });
      console.log("ok");
    }),
  }).create(right).ids.buttonSecondary;

  updateMessageBoxWhenCursorEnterElement({
    elementId: refreshSuggestions,
    messageText: "Update suggestions",
  });

  const codeEditorContentId = createCodeEditor({
    output,
    projectId: db.projectId,
  });

  return { codeEditorContentId, output };
};

const createKeyUpMongifyListeners = ({
  codeEditorContentId,
  db,
  output,
}: {
  codeEditorContentId: string;
  db: IDatabasesColl;
  output: string;
}) => {
  document
    .getElementById(codeEditorContentId)
    .addEventListener("keyup", (e) => {
      showSuggestionBoxWhenTextMatch({
        e,
        codeEditor: codeEditorContentId,
        output,
        databaseId: db.databaseId,
        projectId: db.projectId,
      });
    });
};

const createKeyDownMongifyListeners = ({
  codeEditorContentId,
  panelOutput,
  db,
  output,
}: {
  codeEditorContentId: string;
  panelOutput: string;
  db: IDatabasesColl;
  output: string;
}) => {
  document
    .getElementById(codeEditorContentId)
    .addEventListener("keydown", async (e) => {
      if (e.repeat) return;
      const sendMongifyCommand = async () => {
        e.preventDefault();
        const command =
          document.getElementById(codeEditorContentId).textContent;
        const res = await window.database.mongify.sendQuery({
          projectId: db.projectId,
          databaseId: db.databaseId,
          command,
        });
        mongifyResult.printMongifyResult({
          panelOutput,
          result: res,
          command,
        });
      };
      const selectSuggestionInSuggestionsModal = () => {
        const wasEnterPressed = suggestionNavigationWithUpAndDown({
          e,
          codeEditor: codeEditorContentId,
          output,
        });

        // to not add tab when user clicks
        // enter to select a suggestion
        // if (enterWasPressed) return;
      };
      const sendShortcut = e.key === "Enter" && (e.metaKey || e.ctrlKey);
      if (sendShortcut) return sendMongifyCommand();
      return selectSuggestionInSuggestionsModal();
    });
};

export const renderMongifyCodeDiv = (arg0: {
  db: IDatabasesColl;
  panelOutput: string;
}) => {
  const { db, panelOutput } = arg0;

  const { codeEditorContentId, output } = createMongifyCodeDiv({
    db,
    panelOutput,
  });

  createKeyUpMongifyListeners({
    codeEditorContentId,
    db,
    output,
  });

  createKeyDownMongifyListeners({
    codeEditorContentId,
    db,
    output,
    panelOutput,
  });
};
