import {
  $backgroundImage,
  $buttonPrimary,
  $buttonSecondary,
  $div,
  $image,
} from "@common";
import { Screen } from "../screen";
import { createIcon } from "@icons";
import { ChevronRight, Plus } from "lucide";
import { W } from "winnetoujs";
import { appRouter } from "../../router/router";
import { leftMenu, manualMenuEffect } from "../../left-menu/left-menu";
import { createListItem } from "../../components/listItem/listItem.component";
import { IProject } from "@projectTypes/contracts";
import { createPanel } from "@components/panel/panel.component";

class SelectProjectScreen extends Screen {
  private output: string;
  render(reload?: "reload") {
    const output = this.buildScreen({
      output: "screen",
      title: "Select Project",
      identifier: "select-project",
    });
    if (output === "exists") return;

    this.output = output;

    this.loadProjects(reload);
    // this.emptyProjects();
  }

  public async loadProjects(reload?: "reload") {
    if (reload === "reload") {
      const el = document.getElementById(this.output);
      if (el) {
        el.innerHTML = "";
      }
    }
    const projects = await window.database.loadProjects();

    console.log({ projects });

    if (projects.length === 0) {
      this.emptyProjects();
      return;
    }

    const output = createPanel({ output: this.output });
    console.log(`printed output in ${this.output}`);
    projects.forEach((project) => this.printProject(project, output));
  }

  private printProject(project: IProject, output: string) {
    // console.log("Project:", project);
    //      appRouter.methods.project_home.go(project._id);
    const uriProjectName = encodeURIComponent(project.name);
    const imgURL = project.image
      ? `images://${uriProjectName}/${project.image}`
      : null;

    createListItem({
      label: project.name,
      subLabel: project.description,
      chevronRight: true,
      imageURL: imgURL,
      onclick: W.fx(() => {
        appRouter.methods.workspace.go(project.projectId);
      }),
      output,
    });
  }

  private emptyProjects(): void {
    // Implementation for emptying projects
    const panel = new $div({
      class: "PANEL",
      content: "No projects available.",
    }).create(this.output).ids.div;

    new $buttonPrimary({
      content: createIcon(Plus) + " Create New Project",
      onclick: W.fx(() => {
        manualMenuEffect("add-project");
        appRouter.methods.addProject.go();
      }),
      style: " margin-top: 10px;",
    }).create(panel);
  }
}

export const selectProjectScreen = new SelectProjectScreen();
