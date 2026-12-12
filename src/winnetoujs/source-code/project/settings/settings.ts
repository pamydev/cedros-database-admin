import { $div } from "@common";
import { createListItem } from "../../components/listItem/listItem.component";
import { Screen } from "@screens/screen";

class ProjectSettingsScreen extends Screen {
  private output: string;
  public render(projectId: string): Promise<void> {
    const content = this.buildScreen({
      output: "screen",
      title: "Settings",
      identifier: "project-settings",
    });
    if (content === "exists") return;
    this.output = new $div({
      class: "PANEL",
    }).create(content).ids.div;
    createListItem({
      label: "Code Themes",
      onclick: "",
      output: this.output,
    });

    return;
  }
}

export const projectSettingsScreen = new ProjectSettingsScreen();
