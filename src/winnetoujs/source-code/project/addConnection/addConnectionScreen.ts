import { $div } from "@common";
import { createListItem } from "../../components/listItem/listItem.component";
import { Screen } from "@screens/screen";
import { W } from "winnetoujs";
import { appRouter } from "../../router/router";

class AddConnectionScreen extends Screen {
  private output: string;
  public async render(projectId: string) {
    const project = await window.database.getProjectById(projectId);

    const content = this.buildScreen({
      output: "screen",
      title: "Add Connection",
      identifier: "add-connection",
      titleImg: project?.image
        ? `images://${encodeURIComponent(project.name)}/${project.image}`
        : null,
    });

    if (content === "exists") return;
    // this.output = content;

    this.output = new $div({
      class: "PANEL",
    }).create(content).ids.div;

    createListItem({
      label: "MongoDB",
      onclick: W.fx(() => {
        appRouter.methods.add_mongo_connection.go(projectId);
      }),
      output: this.output,
    });

    createListItem({
      label: "Redis",
      onclick: W.fx(() => {
        appRouter.methods.add_redis_connection.go(projectId);
      }),
      output: this.output,
    });

    createListItem({
      label: "Cedros Mongify",
      onclick: W.fx(() => {
        appRouter.methods.add_mongify_connection.go(projectId);
      }),
      output: this.output,
    });
  }
}

export const addConnectionScreen = new AddConnectionScreen();
