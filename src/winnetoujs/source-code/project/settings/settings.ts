import { createListItem } from "../../components/listItem/listItem.component";
import { Screen } from "@screens/screen";
import { createPanel } from "@components/panel/panel.component";
import { paintCode } from "@projectScreens/workspace/codeDiv/colorizer/colorizer";
import { getAllCodeEditorFromProject } from "@projectScreens/workspace/codeDiv/codeEditor";

const colorThemeNames = [
  {
    label: "Monokai",
    value: "monokai",
  },
  {
    label: "Nord",
    value: "nord",
  },
  {
    label: "Darcula",
    value: "darcula",
  },
  {
    label: "One Dark",
    value: "one-dark",
  },
  {
    label: "Github Dark",
    value: "github-dark",
  },
  {
    label: "Solarized Dark",
    value: "solarized-dark",
  },
  {
    label: "Tokyo Night",
    value: "tokyo-night",
  },
  {
    label: "Nord Light",
    value: "nord-light",
  },
  {
    label: "Github Light",
    value: "github-light",
  },
  {
    label: "One Light",
    value: "one-light",
  },
  {
    label: "Solarized Light",
    value: "solarized-light",
  },
];

class ProjectSettingsScreen extends Screen {
  private output: string;
  private projectId: string;

  public async render(projectId: string): Promise<void> {
    this.projectId = projectId;

    const content = this.buildScreen({
      output: "screen",
      title: "Settings",
      identifier: "project-settings",
    });
    if (content === "exists") return;

    this.output = createPanel({ output: content });
    this.createItems();
  }

  private createItems() {
    this.createColorThemeItem();
  }

  private async createColorThemeItem() {
    const projectId = this.projectId;

    const changeColorTheme = async () => {
      const value = (
        document.getElementById(listItem.rightItemId) as HTMLSelectElement
      ).value;
      await window.database.colorTheme.save({
        projectId,
        colorThemeName: value,
      });
      const ids = getAllCodeEditorFromProject({ projectId });
      ids.forEach((item) => {
        paintCode({ codeEditor: item.codeEditorContentId, projectId });
      });
    };

    const setStoredColorThemeInSelect = async (selectId: string) => {
      const theme = await window.database.colorTheme.get({ projectId });
      (document.getElementById(selectId) as HTMLSelectElement).value =
        theme ?? "monokai";
    };

    const listItem = createListItem({
      label: "Code Theme",
      output: this.output,
      chevronRight: false,
      select: {
        enabled: true,
        onchange: changeColorTheme,
        options: colorThemeNames,
      },
    });

    setStoredColorThemeInSelect(listItem.rightItemId);
  }
}

export const projectSettingsScreen = new ProjectSettingsScreen();
