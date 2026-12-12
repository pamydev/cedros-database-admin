import { createListItem } from "../../components/listItem/listItem.component";
import { Screen } from "@screens/screen";
import { createPanel } from "@components/panel/panel.component";

class ProjectSettingsScreen extends Screen {
  private output: string;
  public render(projectId: string): Promise<void> {
    const content = this.buildScreen({
      output: "screen",
      title: "Settings",
      identifier: "project-settings",
    });
    if (content === "exists") return;
    this.output = createPanel({ output: content });
    createListItem({
      label: "Code Theme",
      output: this.output,
      chevronRight: false,
      select: {
        enabled: true,
        onchange: () => {
          alert("teste");
        },
        options: [
          {
            label: "Monokai",
            value: "monokai",
          },
          {
            label: "Nord",
            value: "nord",
          },
        ],
      },
    });

    return;
  }
}

export const projectSettingsScreen = new ProjectSettingsScreen();
